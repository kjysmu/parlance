import {topics,realTalkIds,byId} from "./catalog.mjs?v=24";
import {attempts,flashSets,getMistakes,findAttempt} from "./study.mjs?v=24";
import {recordedIds,recordedAudio} from "./listening-lessons.mjs?v=24";
import {labels,areas,isoDay,monday,weeklyHistory,practiceReport,targetedItems} from "./lab.mjs?v=24";
import {trios,trioFor} from "./nuances.mjs?v=24";
import {icon} from "./icons.mjs?v=15";

const details={
  coach:["book","Polish a sentence and keep your corrections.","내 문장을 다듬고 교정 노트에 저장하세요."],
  chat:["chat","Choose a situation and keep the conversation going.","상황을 정하고 영어로 대화를 이어 가세요."],
  nuance:["list","Compare similar words and choose what fits the situation.","비슷한 표현을 비교하고 상황에 딱 맞는 말을 골라 보세요."],
  shadowing:["headphones","Listen, repeat and compare your voice with the speakers.","대화를 듣고 따라 말한 뒤 내 녹음과 비교하세요."],
  weaknesses:["target","Find patterns in your last 30 days and retry missed prompts.","최근 30일의 약점을 확인하고 놓친 문제를 다시 풀어 보세요."],
  weekly:["calendar","Take one 25-question test each week and compare five skills.","매주 25문제로 다섯 영역의 변화를 살펴보세요."],
  challenges:["award","Build a habit with small goals and collect badges.","작은 목표를 달성하며 학습 습관을 만들고 배지를 모으세요."]
};
export function labViews({t,esc,ko,heading,coach,recorderControls}) {
  const title=key=>t(...labels[key]);
  const start=(kind,id,text,primary=false)=>`<button class="button ${primary?"primary":"subtle"} small" type="button" data-act="start" data-kind="${kind}" data-id="${esc(id)}">${text}</button>`;
  const link=(key,text=title(key))=>`<a class="button subtle small" href="#${key}">${text}</a>`;
  const tag=text=>`<p class="lab-tag">${text}</p>`;
  const nav=active=>`<nav class="lab-nav" aria-label="${t("More ways to practice","다양한 연습")}">${Object.keys(labels).map(key=>`<a href="#${key}" ${key===active?'aria-current="page"':""}>${icon(details[key][0],17)}${title(key)}</a>`).join("")}</nav>`;
  const shortcuts=()=>`<section class="lab-links"><h2>${t("Practice lab","실전 연습실")}</h2>${nav()}</section>`;
  function comparison(id,examples=false) {
    return `<div class="lab-compare">${trioFor.get(id).map(row=>`<div><b lang="en">${esc(row.term)}</b><p>${esc(row.note)}${ko(row.why)}</p>${examples?`<small lang="en">${esc(byId[row.id].example)}${ko(byId[row.id].ko.example)}</small>`:""}</div>`).join("")}</div>`;
  }
  const setButtons=(kind,sizes)=>sizes.map((n,i)=>start(kind,String(n),findAttempt(kind,String(n))?t("Resume","이어 하기")+" · "+n:t(n+" prompts",n+"문항"),i===0)).join("");
  function nuance() {
    return `<section class="lab-card">${tag(t("Mixed practice","섞어서 연습"))}<h2>${t(trios.length+" comparisons · "+trios.length*3+" situations",trios.length+"개 묶음 · "+trios.length*3+"가지 상황")}</h2>
      <div class="lab-actions">${setButtons("nuance",[6,12,24])}</div></section>
      <section class="lab-card"><h2>${t("Compare three at a time","세 표현씩 비교하기")}</h2>
      ${trios.map(group=>`<details><summary lang="en">${group.map(r=>esc(r.term)).join(" · ")}</summary>${comparison(group[0].id,true)}${start("nuance",group[0].id,t("Quiz me on these three","이 세 표현 풀기"))}</details>`).join("")}</section>`;
  }
  function shadowHome() {
    const paused=attempts().filter(a=>!a.finished && ["shadowing","shadow-collection"].includes(a.kind));
    return `<section class="lab-card">${tag(t("Listen and repeat","듣고 따라 하기"))}<h2>${t(recordedIds.size.toLocaleString()+" recorded entries",recordedIds.size.toLocaleString()+"개 항목의 대화 음원")}</h2>
      <p>${t("Start slowly. Copy the rhythm of the reply, then try it at normal speed. Record yourself if you like. Your rating decides what to repeat.","천천히 듣고 대답의 리듬을 따라 해 보세요. 원래 속도로 다시 말하고 원하면 녹음해 보세요. 직접 어렵다고 표시한 문장은 복습할 수 있어요.")}</p>
      <div class="lab-actions">${setButtons("shadowing",[3,5,10,20])}</div></section>
      ${paused.length?`<section class="lab-card"><h2>${t("Continue","이어 하기")}</h2>${paused.map(a=>link("study/"+esc(a.id),esc(a.title)+" · "+(a.index+1)+"/"+a.deck.length)).join(" ")}</section>`:""}
      <section class="lab-card"><h2>${t("Choose your own material","연습할 대화 고르기")}</h2><p>${t("Filter the Phrasebook by topic or level, or open your bookmarks. Choose shadowing for a set or a single entry with audio.","표현집에서 주제·수준을 고르거나 북마크를 열어 보세요. 음원이 있는 항목을 한 개씩 또는 세트로 섀도잉할 수 있어요.")}</p>
      <div class="lab-actions">${link("phrasebook/real-life-talk",t("New conversations","새 대화")+" · "+realTalkIds.size)}${link("phrasebook/bookmarks",t("Bookmarks","북마크"))}${link("weaknesses")}</div></section>`;
  }
  function shadowPanel(a,q,item) {
    const src=recordedAudio({...item,form:"listen-line"}),d=q.dialogue;
    return `<section class="question-panel lab-shadow"><h2>${t("Match the rhythm","리듬을 따라 말해 보세요")}</h2>
      <p>${t("Listen to the exchange. Repeat the reply, then play both versions back.","대화를 듣고 대답을 따라 말해 보세요. 원본과 내 녹음을 번갈아 들어 보세요.")}</p>
      <audio id="shadow-model" controls preload="metadata" src="${esc(src)}" aria-label="${t("Model conversation","원본 대화")}"></audio>
      <div class="lab-actions"><label>${t("Speed","속도")} <select id="shadow-speed">${[0.65,0.8,1,1.15].map(v=>`<option ${v===1?"selected":""} value="${v}">${v}×</option>`).join("")}</select></label>
      <label><input id="shadow-loop" type="checkbox"> ${t("Repeat with a pause","간격을 두고 반복")}</label></div>
      <details><summary>${t("Read the transcript","대본 보기")}</summary>${d?`<p>A · ${esc(d.partner)}${ko(d.partnerKo)}</p><p>B · <b>${esc(d.reply)}</b>${ko(d.replyKo)}</p>`:`<p>${esc(q.model)}${ko(q.scene)}</p>`}</details>
      <div id="local-recording" tabindex="-1">${recorderControls()}</div>
      <p>${t("After listening, rate your timing and stress. This is a self-check.","들은 뒤 박자와 강세를 스스로 평가해 보세요.")}</p>
      <div class="lab-actions">${["again","ready"].map((v,i)=>`<button disabled type="button" class="button ${i?"primary":"subtle"}" data-act="sentence-rate" data-value="${v}">${i?t("Kept up","잘 따라 했어요"):t("Practice again","다시 연습할래요")}</button>`).join("")}</div><small role="status" id="shadow-status"></small></section>`;
  }
  function meter(label,n,total,info="") {
    return `<div class="lab-meter"><span>${label}</span><b>${info || n+" / "+total}</b><progress aria-label="${esc(label)}" value="${Math.min(n,total)}" max="${total}"></progress></div>`;
  }
  function reportRows(rows,group) {
    const entries=Object.entries(rows).sort((a,b)=>a[1].score-b[1].score || b[1].total-a[1].total);
    return entries.map(([key,{right,total,score}])=>{
      const filter=group+"-"+key, count=targetedItems(getMistakes(),filter).length;
      return `<div class="lab-row"><div>${meter(group==="topic"?t(...topics[key].slice(0,2)):t(...areas[key]),right,total,Math.round(score/10)+"% · "+right+"/"+total)}<small>${score} / 1,000 · ${total<5?t("Very few answers","표본이 아주 적어요"):total<20?t("Early estimate","초기 추정치"):t("20+ distinct entries","서로 다른 항목 20개 이상")}</small></div>
        ${findAttempt("weaknesses",filter)?start("weaknesses",filter,t("Resume","이어 하기")):count?start("weaknesses",filter,t("Retry","복습")+" · "+Math.min(count,20)):""}</div>`;
    }).join("") || `<p>${t("Finish a few questions to see results here.","문제를 풀면 이곳에 결과가 쌓여요.")}</p>`;
  }
  function weaknesses() {
    const report=practiceReport(attempts(),flashSets()), pending=targetedItems(getMistakes(),"all").length;
    return `<section class="lab-card">${tag(t("Next practice","다음 연습"))}<h2>${t(pending+" prompts to revisit","복습할 문제 "+pending+"개")}</h2><p>${t("Retry up to 20 outstanding prompts from your notebook, including older mistakes. Each keeps its original exercise style.","오답노트에서 아직 해결하지 못한 문제를 이전 기록까지 포함해 원래 유형으로 최대 20개씩 다시 풉니다.")}</p>
      <div class="lab-actions">${pending || findAttempt("weaknesses","all")?start("weaknesses","all",t("Practice weak spots","약점 집중 복습"),true):link("practice",t("Practice","연습 시작"))}${link("phrasebook/mistakes",t("Mistake notebook","오답노트"))}${link("coach",t("Correction notebook","교정 노트"))}</div></section>
      ${report.recurring.length?`<section class="lab-card"><h2>${t("Missed more than once · 30 days","최근 30일에 두 번 이상 놓친 항목")}</h2><p>${t("Includes prompts you’ve since corrected. Revisit up to ten frequent misses.","이미 다시 맞힌 항목도 포함해 자주 놓친 순서로 최대 10개를 보여 줘요.")}</p>${report.recurring.slice(0,10).map(([id,n])=>`<div class="lab-row"><a href="#phrasebook/entry/${esc(id)}"><b>${esc(byId[id].term)}</b> · ${n}×</a>${start("mistake",id,t("Retry","다시 풀기"))}</div>`).join("")}</section>`:""}
      <p class="lab-fine">${t("Lowest accuracy first. Each entry counts once per skill using its latest answer in 30 days. Transcript-assisted listening is excluded. Speaking and shadowing are self-rated and excluded from topics.","최근 30일간 각 영역에서 항목별 마지막 답을 기준으로 정답률이 낮은 순서예요. 대본을 본 듣기는 제외하고, 자기 평가인 말하기와 섀도잉은 주제 통계에서 제외해요.")}</p>
      <div class="lab-grid"><section class="lab-card"><h2>${t("By skill","영역별")}</h2>${reportRows(report.skills,"skill")}</section><section class="lab-card"><h2>${t("By topic","주제별")}</h2>${reportRows(report.topics,"topic")}</section></div>`;
  }
  function scores(row,prior) {
    const overall=row.scores.overall;
    return `<section class="lab-card">${tag(t("Weekly fluency score · ","주간 유창성 연습 점수 · ")+row.date)}<h2>${overall.score} / 1,000 · ${overall.right}/${overall.total}</h2>
      <p class="lab-fine">${t("Small sample of five answers per skill. Nuance measures recognition of natural choices. Spoken fluency and pronunciation are not assessed.","영역별 5문항으로 표본이 적어요. 뉘앙스는 자연스러운 말을 고르는 능력을 봅니다. 실제 발음과 말하기 유창성은 채점하지 않아요.")}</p>
      ${prior?`<p>${t("Compared with the previous test on ","이전 시험 대비 · ")+prior.date}</p>`:""}
      ${Object.entries(row.scores).map(([key,s])=>{
        const delta=s.score-(prior?.scores[key]?.score ?? 0);
        return meter(key==="overall"?t("Overall","종합"):t(...areas[key]),s.score,1000,s.score+" · "+s.right+"/"+s.total+(prior?` (${delta>0?"+":""}${delta})`:""));
      }).join("")}</section>`;
  }
  function scoreGoal(rows,goal) {
    const current=rows[0]?.scores.overall.score;
    return `<section class="lab-card"><h2>${t("My score goal","내 목표 점수")}</h2>
      <label>${t("Weekly practice score","주간 연습 점수")} <select id="weekly-score-goal"><option value="">${t("Choose a goal","목표 선택")}</option>${Array.from({length:25},(_,i)=>(i+1)*40).map(n=>`<option ${goal===n?"selected":""} value="${n}">${n} / 1,000</option>`).join("")}</select></label>
      ${goal && current!==undefined?meter(current>=goal?t("Goal reached","목표 달성"):t((goal-current)/40+" more correct answers to reach your goal","목표까지 정답 "+(goal-current)/40+"개"),current,goal):""}
      ${rows.length?`<h3>${t("Recent scores","최근 점수 변화")}</h3><div class="score-trend">${rows.slice(0,8).reverse().map(r=>`<a href="#results/${r.id}" aria-label="${r.date} · ${r.scores.overall.score} / 1000"><b>${r.scores.overall.score}</b><i style="height:${r.scores.overall.score/10}%"></i><small>${r.date.slice(5).replace("-","/")}</small></a>`).join("")}</div>`:""}</section>`;
  }
  function weekly(goal) {
    const current=findAttempt("weekly"), rows=weeklyHistory(attempts()), older=attempts().filter(a=>a.kind==="weekly" && !a.finished && a.id!==current?.id);
    return `<section class="lab-card">${tag(isoDay(monday())+" – "+isoDay(monday()+6)+" · KST")}<h2>${t("A new test every Monday","매주 월요일 새 시험")}</h2>
      <p>${t("Five questions each on vocabulary, expressions, nuance, listening and typed recall. Use headphones. Answers appear at the end. Each correct answer earns 40 points. This is a practice score and can vary with question difficulty.","단어, 숙어, 뉘앙스, 듣기, 직접 입력 각 5문항입니다. 이어폰을 준비하세요. 해설은 마지막에 나오고 한 문제당 40점입니다. 연습용 점수이며 문항 난이도에 따라 달라질 수 있어요.")}</p>
      <div class="lab-actions">${start("weekly","",current?.finished?t("See this week’s result","이번 주 결과 보기"):current?t("Resume test","시험 이어 하기"):t("Start weekly test","주간 시험 시작"),true)}${link("weaknesses")}</div>
      ${older.map(a=>link("study/"+a.id,t("Resume","이어 하기")+" · "+a.id.slice(7))).join(" ")}</section>
      ${scoreGoal(rows,goal)}
      ${rows.length?scores(rows[0],rows[1])+`<section class="lab-card"><h2>${t("Personal best","최고 점수")} · ${Math.max(...rows.map(r=>r.scores.overall.score))}</h2>${rows.map(r=>`<a class="lab-row" href="#results/${r.id}">${r.date}<b>${r.scores.overall.score} / 1,000 →</b></a>`).join("")}</section>`:""}`;
  }
  function missions(target) {
    const r=practiceReport(attempts(),flashSets());
    const badges=[[r.terms,1,"First step","첫걸음"],[r.terms,100,"100 different entries","서로 다른 100개"],[r.terms,500,"500 different entries","서로 다른 500개"],[r.comparisons,24,"24 nuance answers","뉘앙스 24문제"],[r.echoes,20,"20 shadowing rounds","섀도잉 20회"],[r.tests,4,"Four weekly tests","주간 시험 4회"]];
    const mission=(key,en,kr,n,total)=>`<a class="lab-mission" href="#${key}">${meter(t(en,kr),n,total,(n>=total?"✓ ":"")+Math.min(n,total)+" / "+total)}${icon("arrow",18)}</a>`;
    return `<div class="lab-grid"><section class="lab-card">${tag(t("Today · Korea time","오늘 · 한국 시간"))}<h2>${t("Daily missions","오늘의 미션")}</h2>
      ${mission("practice","Different entries","서로 다른 항목",r.daily,5)}${mission("nuance","Nuance situations","뉘앙스 상황",r.nuance,3)}${mission("shadowing","Shadowed entries","따라 말한 항목",r.shadow,2)}</section>
      <section class="lab-card">${tag(isoDay(monday())+" – "+isoDay(monday()+6))}<h2>${t("This week","이번 주")}</h2>
      ${mission("goals","Study days · edit goal","학습 일수 · 목표 변경",r.days,target)}${mission("weekly","Weekly test","주간 시험",Number(Boolean(findAttempt("weekly")?.finished)),1)}
      <p>${t("Best weekly score","주간 최고 점수")} · ${r.best??"—"} / 1,000</p></section></div>
      <section class="lab-card"><h2>${t("Lifetime badges","누적 배지")} · ${badges.filter(([n,total])=>n>=total).length}/${badges.length}</h2>
      <div class="lab-badges">${badges.map(([n,total,en,kr])=>`<div class="${n>=total?"earned":""}">${icon("award",24)}<b>${t(en,kr)}</b><small>${n>=total?t("✓ Earned","✓ 획득"):n+" / "+total}</small></div>`).join("")}</div></section>`;
  }
  function result(a) {
    if(a.kind==="weekly"){
      const rows=weeklyHistory(attempts()),i=rows.findIndex(r=>r.id===a.id);
      return scores(rows[i],rows[i+1])+link("weekly")+link("challenges");
    }
    const key=a.kind==="shadow-collection"?"shadowing":a.kind;
    return Object.hasOwn(labels,key)?`<div class="lab-actions">${link(key)}${link("challenges")}</div>`:"";
  }
  function page(key,prefs) {
    const body={nuance,shadowing:shadowHome,weaknesses,weekly:()=>weekly(prefs.targets.weeklyScore),challenges:()=>missions(prefs.targets.weeklyDays),chat:()=>coach.page(key),coach:()=>coach.page(key)}[key]();
    return `<div class="lab">${heading(title(key),t(...details[key].slice(1)))}${nav(key)}<div class="lab-stack">${body}</div></div>`;
  }
  return {page,title,shortcuts,comparison,result,shadowPanel};
}

// The browser owns playback. Cancel delayed repeats on navigation, recording and manual replay.
export function shadowPlayback(root) {
  let timer, model, heard;
  const cancel=()=>clearTimeout(timer);
  function stop(){cancel();model?.pause();}
  function bind(){
    stop();
    model=root.querySelector("#shadow-model");
    if (!model) {heard=null;return;}
    const shell=model.closest("[data-session]"),key=shell.dataset.session+"/"+shell.dataset.index;
    const enable=()=>shell.querySelectorAll('[data-act="sentence-rate"]').forEach(b=>b.disabled=heard!==key);
    enable();
    const status=shell.querySelector("#shadow-status"),loop=shell.querySelector("#shadow-loop");
    shell.querySelector("#shadow-speed").onchange=e=>{model.playbackRate=Number(e.target.value);};
    loop.onchange=()=>{if(!loop.checked){cancel();status.textContent="";}};
    model.onplay=()=>{cancel();status.textContent="";shell.querySelector("#local-recording audio")?.pause();};
    model.onplaying=()=>{heard=key;enable();};
    model.onerror=()=>{status.textContent=document.documentElement.lang==="ko"?"음원을 불러오지 못했어요. 연결을 확인하세요.":"Audio unavailable. Check your connection.";};
    model.onended=()=>{
      if(!loop.checked)return;
      status.textContent=document.documentElement.lang==="ko"?"3초 후 다시 재생해요.":"Repeating in 3 seconds.";
      timer=setTimeout(()=>{if(shell.isConnected && loop.checked) void model.play().catch(()=>{});},3000);
    };
  }
  root.addEventListener("play",e=>{if(e.target.closest("#local-recording"))stop();},true);
  return {bind,stop};
}
