import {byId,levels} from "./catalog.mjs?v=15";
import {dailyGoal} from "./journey.mjs?v=15";
import {bestBand,hitsForTarget,nextTarget,personalBest,practiceTrack,skillTracks,targetStatus,trackIds,trainingFocus,validTrack} from "./skill-goals.mjs?v=15";
import {icon} from "./icons.mjs?v=15";

const subjectCopy = {
  overall:["Take the 24-question exam across vocabulary, expressions, and conversation.","어휘·표현·대화 이해를 아우르는 24문제 시험이에요."],
  vocabulary:["Match words to meanings in Korean and English.","영어 단어와 뜻을 한국어와 영어로 맞춰 보세요."],
  expressions:["Recognize expressions in context and choose wording that fits.","문맥 속 표현을 이해하고 빈칸에 맞는 말을 골라 보세요."],
  conversation:["Work out what someone means and how a reply fits the exchange.","상대의 의도와 대화 흐름에 맞는 답을 골라 보세요."],
  listening:["Listen to both speakers and choose the Korean meaning of the reply. You can replay the audio.","두 사람의 대화를 듣고 마지막 대답에 맞는 한국어 뜻을 고르세요. 다시 듣기도 가능해요."],
  recall:["Type the missing English wording using the sentence and its meaning as clues.","예문과 뜻을 단서로 빈칸에 들어갈 영어 표현을 직접 입력하세요."]
};

export function goalViews({t,esc,date,datetime = date}) {
  const name = key => t(...skillTracks[key].label);
  const bandName = key => key ? t(...levels[key]) : t("Building foundations","기초 다지는 중");
  function checkButton(track,paused) {
    const full = track === "overall", count = full ? 24 : 12;
    const label = paused ? t("Resume check","점검 이어 풀기") : full ? t("Take the full exam","종합 시험 시작") : t("Take skill check","영역 점검 시작");
    return `<button class="button primary small" type="button" data-act="start" data-kind="${full ? "exam" : "checkpoint"}" data-id="${full ? "" : track}">${icon("play",14)}${label} <span>${paused ? paused.answers.length + "/" + count : t(count + " questions",count + "문제")}</span></button>`;
  }
  function summary(history,targets) {
    const key = nextTarget(history,targets), s = targetStatus(history,targets,key), current = history[key][0];
    const goal = s.goal ? t(name(key) + " target " + s.goal + "/100",name(key) + " 목표 " + s.goal + "점") :
      s.band ? t("Target level · " + bandName(s.band),"목표 등급 · " + bandName(s.band)) :
      history[key].length ? t("Practice next · " + name(key),"다음 연습 · " + name(key)) : t("Get a starting score · " + name(key),"첫 점수 확인 · " + name(key));
    return `<a class="goal-entry" href="#goals/${key}"><span class="goal-icon">${icon("target",24)}</span><span><strong>${t("Skill goals","영어 실력 목표")}</strong>
      <small>${esc(goal)}${current ? " · " + t("Latest " + current.percent + "/100","최근 " + current.percent + "점") : ""}</small></span>${icon("chevron",16)}</a>`;
  }
  function trackTile(track,active,history,targets) {
    const latest = history[track][0], st = targetStatus(history,targets,track);
    const target = st.goal ? t("Target " + st.goal,"목표 " + st.goal + "점") + (st.band ? " · " + bandName(st.band) : "") :
      st.band ? t("Target · " + bandName(st.band),"목표 · " + bandName(st.band)) : "";
    const finished = Boolean(target) && (!st.goal || st.scoreMet) && (!st.band || st.bandMet);
    return `<a class="skill-tile ${track === active ? "selected" : ""}" href="#goals/${track}" ${track === active ? 'aria-current="true"' : ""}>
      <span class="skill-label">${icon(skillTracks[track].icon,18)}${esc(name(track))}</span>
      <strong>${latest ? latest.percent + '<small> / 100</small>' : t("Unassessed","점검 전")}</strong>
      ${target ? `<span class="skill-target ${finished ? "earned" : ""}">${icon(finished ? "check" : "target",13)}${esc(target)}${finished ? `<span class="sr">${t("Target earned","목표 달성")}</span>` : ""}</span>` : ""}</a>`;
  }
  function targetForm(track,history,targets) {
    const s = targetStatus(history,targets,track);
    const advice = !s.goal ? "" : s.scoreMet ? t("Score target earned","점수 목표 달성") :
      s.points === null ? t("Finish a check for your starting score.","점검을 마치면 첫 점수가 생겨요.") :
      t((s.goal-s.points) + " points above your personal best","목표까지 개인 최고 기록에서 " + (s.goal-s.points) + "점 남았어요.");
    const length = track === "overall" ? 24 : 12;
    const needed = s.goal && hitsForTarget(s.goal,length);
    const levelLabel = s.band && (s.bandMet ? t("Level target earned","등급 목표 달성") : t("Best band so far · ","현재 최고 등급 · ") + (history.overall.length ? bandName(bestBand(history.overall)) : t("Unassessed","점검 전")));
    return `<form class="goal-form" data-target="${track}"><h3>${t("My target","내 목표")}</h3>
      <label for="score-target">${t("Target score out of 100","목표 점수 (100점 만점)")}</label>
      <input type="number" inputmode="numeric" min="1" max="100" step="1" name="points" id="score-target" placeholder="${t("e.g. 85","예: 85")}" value="${s.goal ?? ""}">
      ${track === "overall" ? `<label for="band-target">${t("Target exam level","시험 목표 등급")}</label><select id="band-target" name="band"><option value="">${t("Choose a level","등급 선택")}</option>${Object.keys(levels).map(id=>`<option value="${id}" ${s.band===id ? "selected" : ""}>${bandName(id)}</option>`).join("")}</select>` : ""}
      <div class="goal-form-actions"><button class="button subtle small" type="submit">${t("Save target","목표 저장")}</button>
      ${s.goal || s.band ? `<button class="text-button" data-act="clear-goal" data-id="${track}" type="button">${t("Clear target","목표 해제")}</button>` : ""}</div>
      ${needed ? `<small class="focus-note">${t("Aim for " + needed + " of " + length + " correct on your next check.","다음 점검에서 " + length + "문제 중 " + needed + "개 이상 맞히면 목표 점수예요.")}</small>` : ""}
      ${advice || levelLabel ? `<div class="target-status">${advice ? `<span>${s.scoreMet ? icon("award",16) : ""}${esc(advice)}</span>` : ""}${levelLabel ? `<span>${s.bandMet ? icon("award",16) : ""}${esc(levelLabel)}</span>` : ""}</div>` : ""}</form>`;
  }
  function chart(records) {
    if (records.length < 2) return "";
    const sample = records.slice(0,8).reverse();
    return `<figure class="score-figure"><div class="skill-chart" role="list" aria-label="${t("Recent scores, oldest first","최근 점수, 오래된 순")}">${sample.map(row=>`<div role="listitem" title="${esc(date(row.time))} · ${row.correct}/${row.total}">
      <span class="sr">${esc(date(row.time))}</span><b>${row.percent}</b><div class="score-column"><i style="height:${row.percent}%"></i></div></div>`).join("")}</div><figcaption><span>${esc(date(sample[0].time))}</span><span>${esc(date(sample.at(-1).time))}</span></figcaption></figure>`;
  }
  function detail(track,history,targets,paused,focusLevel,practice) {
    const records = history[track], current = records[0], prior = records[1], best = personalBest(records);
    const change = prior ? current.percent - prior.percent : null;
    const pausedItem = paused.practice?.deck[0];
    const focus = pausedItem ? {skill:practiceTrack(pausedItem),level:byId[pausedItem.id].level} : trainingFocus(track,history,focusLevel);
    const note = track === "overall" ? t("Your exam level is the highest consecutive band with at least 4 of 6 correct in each.","낮은 단계부터 연속으로 6문제 중 4문제 이상 맞힌 가장 높은 단계가 시험 등급이에요.") :
      t("Each focused check has three questions per level. Results use a 100-point scale.","영역 점검은 레벨마다 3문제씩 출제되며, 결과는 100점 만점으로 표시해요.");
    return `<section class="skill-detail" aria-labelledby="skill-detail-title"><div class="score-detail"><h2 id="skill-detail-title" tabindex="-1">${esc(name(track))}</h2>
      <p>${t(...subjectCopy[track])}</p>
      ${current ? `<div class="score-numbers"><div><small>${t("Latest score","최근 점수")}</small><strong>${current.percent}<small>/100</small></strong></div>
        <div><small>${t("Personal best","개인 최고")}</small><b>${best.percent}</b></div>${change === null ? "" : `<div><small>${t("Since last check","지난 점검 대비")}</small><b>${change>0 ? "+" : ""}${change}</b></div>`}
        ${track==="overall" ? `<div><small>${t("Latest level","최근 등급")}</small><b>${bandName(current.band)}</b></div>` : ""}</div>${chart(records)}` :
        `<p class="score-empty">${t("Complete a check to record your first score.","점검을 마치면 여기에 첫 점수가 기록돼요.")}</p>`}
      <div class="skill-actions">${checkButton(track,paused.check)}<button type="button" class="button subtle small" data-act="start" data-kind="skill-practice" data-id="${track}">${paused.practice ? t("Resume practice","목표 연습 이어 하기") : t("Practice 6 questions","6문제 연습")}</button></div>
      <small class="focus-note">${t("Practice focus","연습 범위")} · ${esc(name(focus.skill))} · ${bandName(focus.level)}</small>
      ${practice.total ? `<p class="practice-signal"><b>${t("Recent practice","최근 연습")} · ${practice.right}/${practice.total} (${Math.round(practice.right/practice.total*100)}%)</b><small>${t("Latest answer for up to 20 different items","서로 다른 최근 항목 최대 20개의 마지막 답 기준")}</small></p>` : ""}
      <p class="score-rule">${note}</p>
      ${records.length ? `<details class="score-history"><summary>${t("Score history","점수 기록")} (${records.length})</summary><ol>${records.map(row=>`<li><a href="#results/${esc(row.id)}"><span>${esc(datetime(row.time))}<small>${row.kind === "exam" ? t("Full exam","종합 시험") : t("Skill check","영역 점검")} · ${row.correct}/${row.total}</small></span><b>${row.percent}/100</b></a></li>`).join("")}</ol></details>` : ""}</div>${targetForm(track,history,targets)}</section>`;
  }
  function quest(j,targets,today) {
    const completed = j.week.filter(d=>d.items>=dailyGoal && d.day<=today).length;
    const extra = completed - targets.weeklyDays;
    const days = t("Mon Tue Wed Thu Fri Sat Sun","월 화 수 목 금 토 일").split(" ");
    return `<section class="week-quest"><div class="quest-heading"><div><h2>${t("Weekly practice quest","이번 주 학습 퀘스트")}</h2>
      <p>${t("Study five different items on a day to light it up.","하루에 서로 다른 항목 5개를 연습하면 그날의 칸이 채워져요.")}</p></div>
      <label>${t("Weekly target","주간 목표")} <select id="weekly-target">${Array.from({length:7},(_,i)=>`<option value="${i+1}" ${i+1===targets.weeklyDays?"selected":""}>${t((i+1)+(i?" days":" day"),(i+1)+"일")}</option>`).join("")}</select></label></div>
      <div class="quest-days">${j.week.map((day,i)=>`<div class="${day.items>=dailyGoal ? "done" : ""} ${day.day===today ? "today" : ""}" title="${day.day} · ${day.items}"><span>${days[i]}</span><b>${day.items>=dailyGoal ? icon("check",16) : Math.min(day.items,dailyGoal)+"/"+dailyGoal}</b></div>`).join("")}</div>
      <strong>${completed >= targets.weeklyDays ? icon("award",17)+" "+t("Weekly quest complete","주간 퀘스트 달성") : t("Qualifying days","달성한 날")} · ${Math.min(completed,targets.weeklyDays)} / ${targets.weeklyDays}${extra>0 ? " · " + t(extra+(extra===1?" extra day":" extra days"),extra+"일 더 학습") : ""}</strong></section>`;
  }
  function stampRows(history) {
    const skills = trackIds.filter(key=>key!=="overall");
    const assessed = skills.filter(key=>history[key].length).length;
    const strong = skills.filter(key=>(personalBest(history[key])?.percent ?? 0) >= 80).length;
    const first = trackIds.some(key=>history[key].length) ? 1 : 0;
    return [[t("First score","첫 점수"),t("Finish one assessment","첫 점검 마치기"),first,1],[t("Five skills tested","다섯 영역 점검"),t("Record a score in every skill","모든 영역에서 점수 받기"),assessed,5],[t("80 in every skill","전 영역 80점"),t("Earn a personal best of 80 in all five","다섯 영역 모두 최고 80점 이상"),strong,5]];
  }
  function milestones(history) {
    const rows = stampRows(history);
    return `<section class="skill-milestones"><h2>${t("Milestones","도전 배지")}</h2><div>${rows.map(([label,note,value,max])=>`<article class="${value===max?"earned":""}"><span class="stamp">${icon(value===max?"award":"target",22)}</span><div><h3>${label}</h3><small>${note}</small></div><b>${value}/${max}</b></article>`).join("")}</div></section>`;
  }
  function page(track,history,targets,journey,today,paused,focusLevel,practice) {
    return `<div class="skill-page"><a class="journey-back" href="#progress">${icon("back",15)}${t("Progress","학습 기록")}</a>
      <header class="journey-heading"><h1>${t("Skill goals","영어 실력 목표")}</h1><p>${t("Track your Parlance assessment scores, set a target, and practice the skills you want to improve.","Parlance 점검 점수의 변화를 확인하고, 목표를 정해 향상하고 싶은 영역을 연습하세요.")}</p></header>
      <nav class="skill-board" aria-label="${t("Choose a skill","점검 영역 선택")}">${trackIds.map(id=>trackTile(id,track,history,targets)).join("")}</nav>
      ${detail(track,history,targets,paused,focusLevel,practice)}${quest(journey,targets,today)}${milestones(history)}
      <p class="skill-footnote">${t("Completed assessments update these scores. Quizzes, flashcards, and speaking practice earn XP. An earned target uses your personal best.","점검을 마칠 때마다 영역 점수가 갱신돼요. 퀴즈·플래시카드·말하기 연습으로는 XP를 모아요. 목표 달성 여부는 개인 최고 기록을 기준으로 해요.")}</p></div>`;
  }
  function weekLine(j,targets,today) {
    const days = j.week.filter(day=>day.items>=dailyGoal && day.day<=today).length;
    const count = days >= targets.weeklyDays ? t("Quest met · "+days+(days===1?" study day":" study days"),"목표 달성 · "+days+"일 학습") : t(days+" of "+targets.weeklyDays+" days",targets.weeklyDays+"일 중 "+days+"일 달성");
    return `<a class="quest-result" href="#goals">${icon(days>=targets.weeklyDays ? "award" : "calendar",17)} ${t("This week’s quest","이번 주 퀘스트")} · ${count}</a>`;
  }
  function earnedStamps(a,history) {
    const before = {}, after = {};
    for (const id of trackIds) {
      before[id] = history[id].filter(row=>row.time<a.finished || (row.time===a.finished && row.id.localeCompare(a.id)>0));
      after[id] = [...before[id],...history[id].filter(row=>row.id===a.id)];
    }
    const prior = stampRows(before);
    return stampRows(after).filter(([, ,n,max],i)=>n===max && prior[i][2]<max).map(([label])=>label);
  }
  function result(a,history,targets) {
    const track = a.kind === "exam" ? "overall" : a.sourceId;
    if (!validTrack(track)) return "";
    if (a.kind === "skill-practice") return `<section class="result-goal"><div><h2>${t("Ready to check your score?","점수를 점검해 볼까요?")}</h2><p>${t("Practice counts toward your daily XP. Finish a skill check to update your score.","연습한 항목은 오늘의 XP에 반영돼요. 영역 점검을 마치면 점수가 갱신돼요.")}</p></div><a class="button subtle small" href="#goals/${track}">${t("Go to my skill","내 영역 보기")}</a></section>`;
    if (a.kind !== "exam" && a.kind !== "checkpoint") return "";
    const rows = history[track], index = rows.findIndex(row=>row.id===a.id), row = rows[index];
    if (!row) return "";
    const prior = rows.slice(index + 1), previous = prior[0], oldBest = personalBest(prior);
    const freshBest = !oldBest || row.percent > oldBest.percent;
    const st = targetStatus(history,targets,track);
    const scoreReached = st.goal && row.percent >= st.goal;
    const bandReached = st.band && Object.keys(levels).indexOf(row.band) >= Object.keys(levels).indexOf(st.band);
    const label = scoreReached || bandReached ? t("Target reached","목표 달성") : freshBest ? t("Personal best","개인 최고 기록") : t("Score recorded","점수 기록 완료");
    const delta = previous ? row.percent-previous.percent : 0;
    const stamps = earnedStamps(a,history);
    return `<section class="result-goal"><div><span class="minor-heading">${icon("award",17)} ${label}</span><h2>${esc(name(track))} · ${row.percent}/100</h2>
      <p>${previous ? t((delta>0?"+":"")+delta+" points since your previous check","지난 점검 대비 "+(delta>0?"+":"")+delta+"점") : t("Your first score in this skill.","이 영역의 첫 점수예요.")}</p>${stamps.length ? `<p class="stamp-earned">${icon("award",16)} ${t("Badge earned","배지 획득")} · ${stamps.map(esc).join(" · ")}</p>` : ""}</div><a class="button subtle small" href="#goals/${track}">${t("View skill goals","실력 목표 보기")}</a></section>`;
  }
  return {page,summary,result,weekLine};
}
