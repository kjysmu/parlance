import {activeWordIds} from "./catalog.mjs?v=25";
import {stages,stageFor,trainingParts,planSizes} from "./active.mjs?v=25";
import {stories,storyById,turns} from "./scenes.mjs?v=22";
import {attempts,findAttempt,getMastery,stageCounts,todaysTraining,dateKey} from "./study.mjs?v=25";
import {icon} from "./icons.mjs?v=15";

const categories = {social:["Friends & family","친구와 가족"],errands:["Out and about","외출과 일상"],work:["Work & study","직장과 학업"]};
const fmt = n => n.toLocaleString("en-US");
const completedPaths = (id,records) => new Set(records.filter(a => a.kind === "roleplay" && a.sourceId === id && a.finished).map(a => a.path));

export function trainingViews({t,esc,heading,picker}) {
  const title = (key,label,sub) => `<div class="training-head"><a class="text-button" href="#practice">${t("Practice studio","연습실")}</a>${heading(label,sub)}<nav aria-label="${t("Training","학습 메뉴")}">${[["training",t("Daily training","맞춤 일일 연습")],["roleplays",t("Roleplays","역할극")],["mastery",t("Word mastery","표현 숙련도")]].map(([id,text])=>`<a href="#${id}" ${id===key?'aria-current="page"':""}>${text}</a>`).join("")}</nav></div>`;
  const stageLabel = s => esc(t(...stages[s]));
  const badge = id => {
    const s = stageFor(getMastery(),id);
    return `<span class="mastery-badge stage-${s}">${stageLabel(s)}</span>`;
  };
  function shortcuts() {
    const a = findAttempt("training"), counts = stageCounts(), records = attempts();
    const paths = stories.reduce((n,s) => n+completedPaths(s.id,records).size,0);
    const links = [
      ["training","calendar",t("Daily training","맞춤 일일 연습"),a ? t(a.answers.length+" of "+a.deck.length+" done",a.deck.length+"개 중 "+a.answers.length+"개 완료") : t("A plan built from your history","학습 기록으로 만든 오늘의 세트")],
      ["roleplays","chat",t("Roleplays","실전 역할극"),t(paths+" of "+stories.length*2+" paths complete",stories.length*2+"개 대화 경로 중 "+paths+"개 완료")],
      ["mastery","progress",t("Word mastery","표현 숙련도"),t(fmt(counts.recalled+counts.mastered)+" recalled or mastered","직접 떠올리거나 활용한 항목 "+fmt(counts.recalled+counts.mastered)+"개")]
    ];
    return `<nav class="training-links" aria-label="${t("Personal practice","맞춤 연습")}">${links.map(([href,symbol,name,sub])=>`<a href="#${href}"><span class="train-symbol">${icon(symbol,21)}</span><span><strong>${name}</strong><small>${sub}</small></span></a>`).join("")}</nav>`;
  }
  function training(prefs) {
    const {attempt:a,deck} = todaysTraining();
    const done = a?.answers.length || 0;
    const parts = [...new Set(deck.map(q => q.part))];
    const older = attempts().filter(q => q.kind === "training" && !q.finished && q.id !== a?.id);
    return title("training",t("Daily training","맞춤 일일 연습"),t("A fresh set each day at midnight in Korea. Resume any set you’ve started.","한국 시간 기준으로 매일 새 세트가 열려요. 시작한 세트는 그대로 이어서 풀 수 있어요.")) +
    `<div class="training-layout"><section class="train-panel plan-main">
      <span class="eyebrow">${icon("sun",17)} ${dateKey()} · KST</span>
      <h2>${a?.finished?t("Today’s set is complete","오늘 세트를 마쳤어요"):t("Your practice plan","오늘의 연습 계획")}</h2>
      <div class="chips plan-sizes" role="group" aria-label="${t("Set length","세트 길이")}">${planSizes.map(n=>`<button class="choice-chip" data-act="training-length" data-value="${n}" aria-pressed="${prefs.trainingLength===n}">${n}${t(" items","개")}</button>`).join("")}</div>
      <div class="plan-progress"><progress value="${done}" max="${deck.length||1}" aria-label="${t("Completed","완료")}"></progress><b>${done} / ${deck.length}</b></div>
      <button class="button primary plan-start" data-act="start" data-kind="training" ${deck.length?"":"disabled"}>${icon(a?.finished?"book":"play",16)}${a?.finished?t("Review today's answers","오늘의 답변 보기"):a?t("Resume training","이어 연습하기"):t("Start training","오늘 연습 시작")}</button>
      <ol class="plan-parts">${parts.map((part,i)=>{
        const n = deck.filter(q=>q.part===part).length, count = deck.slice(0,done).filter(q=>q.part===part).length;
        return `<li><span class="part-index">${count===n?icon("check",16):i+1}</span><strong>${t(...trainingParts[part])}</strong><span>${count} / ${n}</span></li>`;
      }).join("")}</ol>
      <p class="train-note">${t("Due reviews and recent misses come first when choosing what to revisit. Spare slots go to other matching entries.","복습할 항목은 복습일이 된 것과 틀린 것부터 골라요. 남는 자리는 조건에 맞는 다른 항목으로 채워요.")}</p>
    </section><aside class="train-side"><section class="train-panel"><h2>${t("Choose your focus","학습 범위 설정")}</h2>
      ${picker("daily","levels")}${picker("daily","frequencies")}
      <p class="train-note">${t("Levels and frequency also apply to Daily mix. Changing the settings opens a separate set.","레벨과 사용 빈도는 오늘의 퀴즈와 함께 써요. 설정을 바꾸면 별도 세트가 열려요.")}</p>
    </section>${older.length?`<section class="train-panel"><h2>${t("Other paused sets","멈춰 둔 다른 세트")}</h2>${older.map(row=>`<a class="train-row" href="#study/${esc(row.id)}">${esc(row.day)} · ${row.answers.length} / ${row.deck.length} ${t("done","완료")}</a>`).join("")}</section>`:""}
    <a class="train-panel train-row" href="#phrasebook/active-words">${icon("book",19)}${t("Explore "+activeWordIds.size+" new words and expressions","새 단어와 표현 "+activeWordIds.size+"개 보기")}</a></aside></div>`;
  }
  function roleplays(filter="") {
    if (!Object.hasOwn(categories,filter)) filter="";
    const records=attempts(), total=stories.reduce((n,s)=>n+completedPaths(s.id,records).size,0);
    return title("roleplays",t("Everyday roleplays","실전 역할극"),t("Answer three times in your own words. After your first reply, choose how the scripted conversation continues.","내 말로 세 번 대답해 보세요. 첫 답변 뒤에 두 가지 경로 중 하나를 고르면 그에 맞는 대화가 이어져요."))+
      `<section class="role-library"><div class="role-tools"><div class="chips">${[["",["All","전체"]],...Object.entries(categories)].map(([id,label])=>`<a class="choice-chip" href="#roleplays${id?"/"+id:""}" ${filter===id?'aria-current="page"':""}>${t(...label)}</a>`).join("")}</div><strong>${total} / ${stories.length*2} ${t("paths complete","개 경로 완료")}</strong></div>
      <div class="role-grid">${stories.filter(s=>!filter||s.id.startsWith(filter+"-")).map(s=>{
        const done=completedPaths(s.id,records), paused=findAttempt("roleplay",s.id);
        return `<article class="train-panel role-card"><div class="role-meta"><span class="eyebrow">${icon("chat",16)} ${t(...categories[s.id.split("-")[0]])}</span><span>${done.size} / 2 ${t("paths","경로")}</span></div>
          <h2>${esc(t(...s.title))}</h2><p>${esc(t(...s.setup))}</p>
          <button class="button ${paused?"primary":"subtle"}" data-act="start" data-kind="roleplay" data-id="${s.id}">${paused?t("Resume turn "+(paused.index+1),(paused.index+1)+"번째 대답 이어 하기"):done.size?t("Play again","다시 대화하기"):t("Start conversation","대화 시작")}</button></article>`;
      }).join("")}</div></section>`;
  }
  function mastery() {
    const counts=stageCounts(), total=Object.values(counts).reduce((a,b)=>a+b,0);
    const notes = {
      new:t("No practice recorded yet.","아직 학습 기록이 없어요."),
      learning:t("You missed it or marked it for more practice. A new miss brings it back here.","틀렸거나 다시 연습하기로 했어요. 다시 틀리면 이 단계로 돌아와요."),
      recognized:t("You matched the meaning, knew the card or could answer with support.","뜻을 맞혔거나 카드를 알았거나 도움을 받아 대답했어요."),
      recalled:t("You typed the target without a spelling hint or reported using it independently.","철자 힌트 없이 입력했거나 스스로 목표 표현을 사용했다고 표시했어요."),
      mastered:t("You reported using the target without a hint in different situations on two different days.","서로 다른 날, 서로 다른 상황에서 힌트 없이 목표 표현을 직접 썼다고 두 번 이상 표시했어요.")
    };
    return title("mastery",t("Word mastery","표현 숙련도"),t("Based on your quizzes, cards and self-rated replies. Open a stage to study its entries or try speaking from memory.","퀴즈, 카드, 말하기 자기평가를 반영해요. 단계를 열어 항목을 살펴보거나 기억을 떠올려 말해 보세요."))+
      `<section class="train-panel mastery-panel"><span class="eyebrow">${t("Active vocabulary","활용 어휘")}</span><h2>${t(fmt(counts.recalled+counts.mastered)+" recalled or mastered","직접 떠올리거나 활용한 항목 "+fmt(counts.recalled+counts.mastered)+"개")}</h2>
      <p>${t(fmt(total-counts.new)+" of "+fmt(total)+" entries practiced",fmt(total)+"개 중 "+fmt(total-counts.new)+"개 학습")}</p>
      <div class="mastery-bar" aria-hidden="true">${Object.keys(stages).reverse().map(s=>`<span class="stage-${s}" style="width:${100*counts[s]/total}%"></span>`).join("")}</div>
      ${Object.keys(stages).map(s=>`<div class="mastery-row"><div><a class="stage-link stage-${s}" href="#phrasebook/stage-${s}">${stageLabel(s)} · ${fmt(counts[s])}</a><p>${notes[s]}</p></div>${counts[s]||findAttempt("stage-practice",s)?`<button class="button subtle small" data-act="start" data-kind="stage-practice" data-id="${s}">${findAttempt("stage-practice",s)?t("Resume","이어 하기"):t("Speak · ","말하기 · ")+Math.min(10,counts[s])}</button>`:""}</div>`).join("")}
      <p class="train-note">${t("Speaking is self-rated. Check whether you actually used the target before seeing it. A different natural answer is fine, too.","말하기는 자기평가예요. 예시를 보기 전에 목표 표현을 직접 사용했는지 확인해 주세요. 다른 자연스러운 대답도 괜찮아요.")}</p></section>`;
  }
  function context(a) {
    if (a.kind==="training") return `<p class="train-context">${t(...trainingParts[a.deck[a.index].part])}</p>`;
    if (a.kind!=="roleplay") return "";
    const s=storyById.get(a.sourceId);
    const prior=a.deck.slice(0,a.index).map((item,i)=>{
      const turn=turns.get(item.turn);
      return `<p lang="en">${esc(turn.partner[0])}</p><p class="prior-answer">${a.written[i]?t("You","나"):t("Example","예시")} · ${esc(a.written[i]||turn.reply[0])}</p>`;
    }).join("");
    return `<div class="train-context"><p>${esc(t(...s.setup))}</p>${prior?`<details><summary>${t("Earlier in this conversation","앞선 대화 보기")}</summary>${prior}</details>`:""}</div>`;
  }
  function branches(a) {
    if (a.kind!=="roleplay" || a.index!==0) return "";
    const story=storyById.get(a.sourceId), completed=completedPaths(a.sourceId,attempts());
    return `<fieldset class="path-picker"><legend>${t("Choose what happens next, then rate your reply.","다음 상황을 고른 뒤 내 답변을 평가하세요.")}</legend>${story.paths.map((p,i)=>`<button type="button" data-act="path" data-value="${i}" aria-pressed="${a.path===i}">${esc(t(...p.label))}${completed.has(i)?" · "+t("Completed","완료"):""}</button>`).join("")}</fieldset>`;
  }
  function summary(a) {
    if (!["roleplay","training","personal","stage-practice"].includes(a.kind)) return "";
    const spoken=a.deck.filter(item=>item.form==="sentence").length;
    const independently=Object.keys(a.independent||{}).length;
    return `<section class="train-panel train-finish">${spoken?`<p>${t("You marked "+independently+" of "+spoken+" replies as independent uses of the target.","말하기 "+spoken+"번 중 "+independently+"번은 목표 표현을 스스로 썼다고 표시했어요.")}</p>`:""}
      <div class="chips">${a.kind==="roleplay"?`<button class="button primary small" data-act="start" data-kind="roleplay" data-id="${esc(a.sourceId)}">${t("Play this conversation again","같은 대화 다시 연습")}</button><a class="button subtle small" href="#roleplays">${t("All roleplays","전체 역할극")}</a>`:`<a class="button subtle small" href="#training">${t("Daily training","맞춤 일일 연습")}</a>`}
      <a class="button subtle small" href="#mastery">${t("See word mastery","숙련도 보기")}</a></div></section>`;
  }
  return {shortcuts,training,roleplays,mastery,badge,context,branches,summary};
}
