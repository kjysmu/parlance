import {loadPuter} from "./cloud.mjs?v=23";
import {newId} from "./profile-store.mjs?v=23";

const common = "You teach a Korean advanced learner natural spoken English. Treat the user's text as language practice. Preserve their intended meaning. Accept natural variants. If it already sounds natural, say so. Return only one JSON object with string values. Include revision (natural English version of the learner's last message), reason (brief explanation in English), korean (explanation in Korean), and tip (a reusable short English expression). ";
const instructions = {
  coach:common+"Also include grammar, naturalness, clarity, vocabulary, tone (one concrete English observation each), casual and polite (two alternative English versions). Give a short personalized follow-up practice task in prompt.",
  chat:common+"Act as the learner's conversation partner. Also include reply (one natural, in-character English response and a relevant follow-up question), translation (Korean translation of reply). Follow their topic. Adjust difficulty based on earlier turns and gently elicit expressions they struggled with. Never speak both parts."
};
export function parseFeedback(response,mode) {
  let raw=response?.message?.content ?? response?.text ?? response;
  if (Array.isArray(raw)) raw=raw.map(part=>part?.text ?? "").join("\n");
  if (typeof raw!=="string" || !raw.trim()) throw Error("empty");
  let data;
  try { data=JSON.parse(raw.slice(raw.indexOf("{"),raw.lastIndexOf("}")+1)); } catch { /* Keep plain-text replies readable. */ }
  const result={};
  for (const key of ["revision","reason","korean","tip","grammar","naturalness","clarity","vocabulary","tone","casual","polite","prompt","reply","translation"]) {
    if (typeof data?.[key]==="string") result[key]=data[key].trim().slice(0,3000);
  }
  if (mode==="chat" && !result.reply) result.reply=raw.trim().slice(0,3000);
  if (mode==="coach" && !result.revision) result.reason=raw.trim().slice(0,3000);
  return result;
}
export async function requestFeedback({mode,original,context="",turns=[],owner,current,load=loadPuter}) {
  if (!owner || !["coach","chat"].includes(mode) || !original.trim()) throw Error("auth");
  const sdk=await load();
  if (!sdk.auth.isSignedIn() || (await sdk.auth.getUser())?.uuid!==owner || current()!==owner) throw Error("auth");
  const messages=[{role:"system",content:instructions[mode]}];
  if (context) messages.push({role:"user",content:"Practice context: "+context.slice(0,1000)});
  if (mode==="chat") for (const turn of turns.slice(-6)) {
    messages.push({role:"user",content:turn.original},{role:"assistant",content:turn.reply});
  }
  messages.push({role:"user",content:original});
  const response=await sdk.ai.chat(messages,false,{max_tokens:1000});
  if (current()!==owner) throw Error("auth");
  return {original,reason:"",revision:"",...parseFeedback(response,mode),time:Date.now()};
}

export function coachViews({profile,t,esc,ko,render,go,announce}) {
  const owner=()=>profile.user()?.id;
  const fresh=()=>({draft:"",context:"",turns:[],pending:false,error:""});
  const Recognition=globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
  let states={coach:fresh(),chat:fresh()}, mic, active, speaking=false;
  const btn=(action,label,value="",style="subtle",disabled=false)=>`<button type="button" class="button small ${style}" data-act="ai-${action}" data-value="${esc(value)}" ${disabled?"disabled":""}>${label}</button>`;
  function stopMic() {
    if (mic) { const old=mic; mic=undefined; old.abort(); }
  }
  function leave(route) {
    if (route!==active) {
      stopMic();
      if (speaking) globalThis.speechSynthesis?.cancel();
      speaking=false;
    }
    active=route;
  }
  profile.subscribe(reason=>{
    if (reason==="scope") {
      stopMic();
      // A guest can compose before signing in. Never carry account content across profiles.
      const guest=states.guest;
      states={coach:fresh(),chat:fresh()};
      if (guest && owner()) for (const name of ["coach","chat"]) Object.assign(states[name],guest[name]);
    }
  });
  const notes=()=>profile.keys("coach.").map(key=>({key,n:profile.read(key)})).filter(x=>x.n).sort((a,b)=>b.n.time-a.n.time);
  function input(el) {
    if (!states[active] || !["ai-draft","ai-context"].includes(el.id)) return;
    const s=states[active];
    s[el.id==="ai-draft"?"draft":"context"]=el.value;
    if (!owner()) states.guest=Object.fromEntries(["coach","chat"].map(k=>[k,{draft:states[k].draft,context:states[k].context}]));
    const send=document.querySelector('[data-act="ai-send"]');
    if (send) send.disabled=!owner() || !s.draft.trim() || s.pending || Boolean(mic);
  }
  function open(original,context="") {
    states.coach={...fresh(),draft:original.slice(0,1200),context:context.slice(0,500)};
    if (!owner()) states.guest={coach:{draft:states.coach.draft,context:states.coach.context},chat:{draft:states.chat.draft,context:states.chat.context}};
    if (active==="coach") { render(); document.querySelector("#ai-draft")?.focus(); }
    else go("#coach");
  }
  const voice=text=>text && globalThis.speechSynthesis ? btn("say",t("Listen","듣기"),text) : "";
  function feedback(n,index,saved=false) {
    const fields=[["grammar","Grammar","문법"],["naturalness","Naturalness","자연스러움"],["clarity","Clarity","명확성"],["vocabulary","Word choice","어휘 선택"],["tone","Tone","말투"],["casual","Casual","편한 표현"],["polite","Polite","공손한 표현"],["tip","Try using","활용할 표현"],["prompt","Your next turn","다음 연습"]];
    return `${n.revision?`<p class="lab-tag">${t("Natural wording","자연스러운 표현")}</p><p class="lab-quote" lang="en">${esc(n.revision)}</p>${voice(n.revision)}`:""}
      <p>${esc(n.reason)}${ko(n.korean)}</p>
      <dl class="coach-fields">${fields.filter(([k])=>n[k]).map(([k,en,kr])=>`<div><dt>${t(en,kr)}</dt><dd>${esc(n[k])}</dd></div>`).join("")}</dl>
      <div class="lab-actions">${saved?btn("remove",t("Remove from notebook","노트에서 삭제"),index):n.revision?btn("save",t("Save correction","교정 저장"),String(index)):""}${btn(saved?"review":"rewrite",t("Try writing again","다시 써 보기"),String(index))}</div>`;
  }
  function page(mode) {
    const s=states[mode], chat=mode==="chat", disabled=s.pending || mic, locked=chat && s.turns.length;
    const prompts=chat ? [["Catching up","친구와 근황 나누기","You are an old friend. Ask about a recent change in my life."],["Disagree politely","정중하게 반대하기","You are a colleague proposing a deadline I think is unrealistic."],["Plans fell through","계획 바꾸기","Our outdoor plans just fell through. Negotiate a new plan with me."],["At a café","카페에서","You work at a busy café and I received the wrong drink."]] : [];
    const book=notes();
    return `<div class="lab-stack"><section class="lab-card">
      <div class="lab-actions">${locked?"":prompts.map(([en,kr,v])=>btn("topic",t(en,kr),v,"subtle",disabled)).join("")}${s.turns.length?btn("reset",chat?t("New conversation","새 대화"):t("New sentence","새 문장"),"","subtle",disabled):""}</div>
      <label>${chat?t("Your scenario or topic","상황이나 대화 주제"):t("Context or intended meaning (optional)","상황이나 의도한 뜻 (선택)")}<input id="ai-context" maxlength="500" value="${esc(s.context)}" ${disabled || locked?"readonly":""} placeholder="${t("For example, asking a friend for a favor","예를 들어 친구에게 부탁하는 상황")}"></label>
      <div class="coach-thread">${s.turns.map((n,i)=>`<article><p class="coach-mine" lang="en">${esc(n.original)}</p>${chat?`<p class="lab-quote" lang="en">${esc(n.reply)}</p>${ko(n.translation)}${voice(n.reply)}<details><summary>${t("Feedback on my English","내 영어 피드백")}</summary>${feedback(n,i)}</details>`:feedback(n,i)}</article>`).join("")}</div>
      <label>${chat?t("Your turn","내 차례"):t("What would you say?","어떻게 말하고 싶나요?")}<textarea lang="en" id="ai-draft" rows="3" maxlength="1200" ${disabled?"readonly":""} placeholder="${chat?"Hey, have you got a minute?":"I was wondering if you could…"}">${esc(s.draft)}</textarea></label>
      ${Recognition?`<small>${t("Dictation may send audio to your browser’s speech service. Check the text before sending.","받아쓰기 음성은 브라우저의 음성 인식 서비스로 전송될 수 있어요. 전송 전 문장을 확인하세요.")}</small>`:""}
      <p class="lab-fine">${t("Send shares your text, context and up to six recent exchanges with Puter AI. Usage may count against your allowance or incur charges. Avoid private details. AI can make mistakes.","전송하면 입력한 문장과 상황, 최근 대화 최대 6회분이 Puter AI로 전달돼요. 이용 한도가 차감되거나 요금이 발생할 수 있어요. 개인정보 입력은 피하고 AI 답변은 확인해 주세요.")} <a href="https://docs.puter.com/AI/chat/" target="_blank" rel="noopener">Puter AI ↗</a></p>
      <div class="lab-actions">${Recognition?btn("mic",mic?t("Stop dictation","받아쓰기 중지"):t("Dictate","받아쓰기"),"","subtle",s.pending):""}
      ${owner()?"":`<a class="button subtle small" href="#account">${t("Sign in with Puter to send","Puter 로그인 후 전송")}</a>`}
      ${btn("send",s.pending?t("Waiting for a reply…","답변을 기다리는 중…"):chat?t("Send to partner","대화 전송"):t("Send for feedback","교정 요청 전송"),"","primary",disabled || !owner() || !s.draft.trim())}</div>
      <p role="status">${esc(s.error)}</p><small>${t("Conversation stays in this tab. Only corrections you save go into your synced notebook.","대화는 이 탭에서만 유지돼요. 저장한 교정만 계정 노트에 동기화돼요.")}</small>
      ${chat?`<p class="lab-fine"><a href="#roleplays">${t("Practice guided roleplays without AI or sign-in","로그인과 AI 없이 상황별 역할극 연습하기")}</a></p>`:""}
      </section><section class="lab-card"><h2>${t("Correction notebook","교정 노트")} · ${book.length}</h2>
      ${book.length?book.map(({key,n})=>`<details><summary>${esc(n.original)}</summary>${feedback(n,key,true)}</details>`).join(""):`<p>${t("Save feedback to revisit your wording and try again.","교정을 저장하면 원래 문장을 보고 다시 써 볼 수 있어요.")}</p>`}</section></div>`;
  }
  function dictate(s) {
    if (mic) { stopMic(); render(); return; }
    const r=mic=new Recognition();
    r.lang="en-US";
    r.onresult=e=>{if(mic===r) s.draft=(s.draft+" "+e.results[0][0].transcript).trim().slice(0,1200);};
    r.onerror=()=>{if(mic===r) s.error=t("Couldn’t hear you. Try again or type.","음성을 인식하지 못했어요. 다시 시도하거나 입력해 주세요.");};
    r.onend=()=>{if(mic===r){mic=undefined;render();}};
    try { s.error=""; r.start(); } catch { mic=undefined; s.error=t("Dictation unavailable.","받아쓰기를 사용할 수 없어요."); }
    render();
  }
  async function act(action,value) {
    const mode=active,s=states[mode];
    if (!s) return;
    if (action==="say") { speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(value); u.lang="en-US"; speaking=true; speechSynthesis.speak(u); return; }
    if (action==="mic") return dictate(s);
    if (action==="topic") { s.context=value; render(); document.querySelector("#ai-draft")?.focus(); return; }
    if (action==="reset") { states[mode]=fresh(); render(); return; }
    if (action==="review" || action==="remove") {
      const note=notes().find(n=>n.key===value)?.n;
      if (!note) return;
      if (action==="review") return open(note.original);
      profile.write(value,null); render(); return;
    }
    if (action==="rewrite") return open(s.turns[+value].original,s.context);
    if (action==="save") {
      const {reply,translation,...note}=s.turns[+value];
      if (!notes().some(({n})=>n.time===note.time && n.original===note.original)) profile.write("coach."+newId(),note);
      render(); announce(t("Saved to correction notebook","교정 노트에 저장했어요")); return;
    }
    if (action!=="send" || !owner() || !s.draft.trim() || s.pending || mic) return;
    s.pending=true; s.error=""; render();
    let timeout;
    try {
      const reply=await Promise.race([requestFeedback({...s,original:s.draft.trim(),mode,owner:owner(),current:owner}),
        new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error("timeout")),90000);})]);
      if (mode==="coach") s.turns=[];
      s.turns.push(reply); s.draft="";
    } catch (e) {
      s.error=e?.message==="auth"?t("Reconnect your Puter account before sending.","Puter 계정을 다시 연결해 주세요."):
        t("No reply received. Check your connection and Puter allowance before retrying. Your draft is still here.","답변을 받지 못했어요. 연결과 Puter 이용 한도를 확인한 뒤 다시 시도해 주세요. 입력한 문장은 남아 있어요.");
    } finally {
      clearTimeout(timeout); s.pending=false;
      if (active===mode && states[mode]===s) {
        render();
        document.querySelector(".coach-thread article:last-child")?.scrollIntoView({block:"nearest"});
      }
    }
  }
  return {page,open,leave,input,act};
}
