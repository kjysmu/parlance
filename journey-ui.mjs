import { entryTypes, levels, modes, skillKorean, topics } from "./catalog.mjs?v=25";
import { questionFor } from "./exercises.mjs?v=25";
import {needsContext} from "./word-senses.mjs?v=25";
import { dailyGoal, examFocus, examResult, testedLevel } from "./journey.mjs?v=25";
import { icon } from "./icons.mjs?v=15";

function journeyViews({t,esc,date}) {
  const fmt = n => n.toLocaleString("en-US");
  const bandName = result => result.band ? t(...levels[result.band]) : t("Building foundations","기초 다지는 중");
  const levelName = j => t("Level " + j.level,"레벨 " + j.level);
  function levelPanel(j) {
    const goal = Math.min(j.today,dailyGoal);
    return `<section class="level-panel" aria-label="${t("Practice level","학습 레벨")}">
      <span class="level-seal" aria-hidden="true">${icon("award",32)}</span><div class="level-body">
      <div class="level-line"><span class="minor-heading">${t("Practice level","학습 레벨")}</span><strong>${fmt(j.xp)} XP</strong></div>
      <div class="level-name"><h2>${levelName(j)}</h2><span>${t(fmt(j.remaining) + " XP to Level " + (j.level + 1), "다음 레벨까지 " + fmt(j.remaining) + " XP")}</span></div>
      <progress class="xp-track" max="${j.next - j.floor}" value="${j.xp - j.floor}" aria-label="${t("Progress toward next level","다음 레벨 달성률")}"></progress>
      <div class="goal-line"><span>${goal === dailyGoal ? icon("check",15) : icon("target",15)} ${t("Daily goal","오늘의 목표")}</span><b>${goal} / ${dailyGoal}</b><span>${t("items","개")} · ${goal === dailyGoal ? t("20 XP earned","20 XP 획득") : t("20 XP bonus","보너스 20 XP")}</span></div>
      </div></section>`;
  }
  function journeyStrip(j,history) {
    const latest = history.find(a => a.kind === "exam"), result = examResult(latest);
    return `<div class="journey-strip">${levelPanel(j)}<a class="exam-link" href="#exam"><span class="exam-symbol">${icon("list",24)}</span>
      <div><span class="minor-heading">${t("Proficiency exam","영어 실력 시험")}</span><h2>${t("English skill check","영어 실력 점검")}</h2><p>${result ? t("Latest score " + result.percent + "% · " + bandName(result),"최근 점수 " + result.percent + "% · " + bandName(result)) : t("24 questions across four levels","초급부터 고급까지 24문제")}</p></div>${icon("arrow",20)}</a></div>`;
  }
  function examDetails(result,id) {
    const focus = examFocus(result);
    const skill = t(modes[focus.skill].title,skillKorean[focus.skill]), band = t(...levels[focus.level]);
    return `<section class="exam-breakdown"><header><h2>${t("Your skill profile","영역별 실력")}</h2><span class="band-stamp">${bandName(result)}</span></header>
      <div class="exam-skill-list">${Object.entries(modes).map(([id,mode]) => `<div><span>${t(mode.title,skillKorean[id])}</span><progress class="xp-track" aria-label="${t(mode.title,skillKorean[id])}" value="${result.bySkill[id]}" max="8"></progress><b>${result.bySkill[id]} / 8</b></div>`).join("")}</div>
      <div class="band-marks">${Object.entries(levels).map(([id,names]) => `<span>${t(...names)} <b>${result.byLevel[id]}/6</b></span>`).join("")}</div>
      <p>${t("Your band is the highest level where you scored at least 4 of 6 at that level and every level below it.","각 단계에서 6문제 중 4문제 이상 연속으로 맞힌 가장 높은 단계가 내 학습 등급이에요.")}</p>
      <div class="exam-followup"><div><strong>${t("Practice next","이어서 연습하기")}</strong><small>${esc(band)} · ${esc(skill)} · ${t("12 questions","12문제")}</small></div>
      <button class="button subtle small" type="button" data-act="exam-practice" data-id="${esc(id)}">${t("Practice this skill","이 영역 연습")}${icon("arrow",15)}</button></div></section>`;
  }
  function examPage(history,paused) {
    const exams = history.filter(a => a.kind === "exam" && examResult(a));
    const latest = examResult(exams[0]);
    return `<div class="journey-page"><a class="journey-back" href="#progress">${icon("back",15)}${t("Progress","학습 기록")}</a>
      <header class="journey-heading"><span class="eyebrow">${icon("list",16)}${t("Proficiency exam","영어 실력 시험")}</span>
      <h1>${t("English skill check","영어 실력 점검")}</h1><p>${t("Find your practice band with questions about everyday words, expressions, and conversations.","일상 단어와 표현, 대화를 이해하는 문제를 풀고 내게 맞는 학습 단계를 찾아보세요.")}</p></header>
      <section class="exam-start"><div><h2>${paused ? t("Continue your exam","시험 이어 풀기") : t("Take a skill check","실력 점검 시작하기")}</h2>
      <p>${paused ? t(paused.answers.length + " of 24 answers saved. Pick up where you left off.", "24문제 중 " + paused.answers.length + "문제를 풀었어요. 이어서 시작하세요.") : t("24 questions · 8 per skill · No time limit","24문제 · 영역별 8문제 · 시간 제한 없음")}</p></div>
      <button class="button primary" type="button" data-act="start" data-kind="exam">${t(paused ? "Resume exam" : "Start exam",paused ? "시험 이어 풀기" : "시험 시작")}${icon("arrow",17)}</button></section>
      <p class="exam-note">${t("Your answers are scored when you finish. The result measures written understanding from beginner to advanced. You can pause at any time.","완료하면 점수와 해설을 볼 수 있어요. 초급부터 고급까지 글로 읽은 영어를 이해하는 능력을 점검하며, 언제든 잠시 멈출 수 있어요.")}</p>
      ${latest ? `${examDetails(latest,exams[0].id)}<section class="exam-history"><h2>${t("Exam history","시험 기록")}</h2><div class="exam-totals"><span>${t("Latest","최근")} <b>${latest.percent}%</b></span><span>${t("Personal best","최고 점수")} <b>${Math.max(...exams.map(a => examResult(a).percent))}%</b></span></div><div class="history-list">${exams.map(a => {
        const result = examResult(a);
        return `<a class="history-row" href="#results/${esc(a.id)}"><span class="history-mark">${icon("list",20)}</span><span><strong>${date(a.finished)}</strong><small>${bandName(result)} · ${result.correct}/24</small></span><b>${result.percent}%</b></a>`;
      }).join("")}</div></section>` : `<section class="first-exam"><span>${icon("progress",23)}</span><div><h2>${t("Your first score","나의 첫 시험 점수")}</h2><p>${t("Finish a skill check to see your score, practice band, and accuracy in each skill. Future attempts will appear here together.","시험을 마치면 점수, 학습 등급, 영역별 정답률이 표시돼요. 다음 시험 결과와도 비교할 수 있어요.")}</p></div></section>`}</div>`;
  }
  function examQuestion(a,title,audio = "") {
    const item = a.deck[a.index], q = questionFor(item), typed = item.form === "recall", length = a.deck.length;
    const focused = a.kind === "checkpoint", last = a.index + 1 === length;
    const scene = item.form === "meaning" ? `${esc(q.before)}<mark>${esc(q.surface)}</mark>${esc(q.after)}` : esc(q.scene);
    const prompt = audio || `<div class="situation"><span class="eyebrow">${item.form==="nuance"?t("Meaning and tone","의미와 말투"):t(...levels[testedLevel(a,a.index)])+" · "+t(...topics[q.topic].slice(0,2))}</span>
      <p class="scene" lang="${item.form === "ko-en" ? "ko" : "en"}">${scene}</p>${["definition","en-ko"].includes(item.form) && needsContext(q)?`<p class="word-context" lang="en">${esc(q.example)}</p>`:""}${typed ? `<p class="meaning-cue">${esc(q.meaning)}<span class="ko-text" lang="ko">${esc(q.ko.term)}</span></p>` : ""}</div>`;
    const options = typed ? `<label for="written-answer" class="writing-label">${t("Your English answer","내 영어 답")}</label><input id="written-answer" class="written-answer" type="text" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="300" value="${esc(a.draft)}">` :
      `<div class="options">${item.order.map((choice,i) => `<label class="option"><input type="radio" name="choice" value="${choice}" ${a.selected === choice ? "checked" : ""}><span class="option-letter">${"ABCD"[i]}</span><span class="option-text" lang="${item.form === "en-ko" || audio ? "ko" : "en"}">${esc(q.options[choice])}</span></label>`).join("")}</div>`;
    return `<div class="study-shell" data-session="${esc(a.id)}" data-index="${a.index}">
      <div class="study-top"><span class="eyebrow">${icon("list",17)}${a.kind==="weekly" ? t("Weekly test","주간 실력 테스트") : focused ? t("Skill check","영역 점검") : t("Proficiency exam","영어 실력 시험")}</span><a class="pause-link" href="${a.kind==="weekly" ? "#weekly" : focused ? "#goals/"+esc(a.sourceId) : "#exam"}">${icon("pause",15)}${t("Pause check","점검 잠시 멈추기")}</a></div>
      <h1 class="study-title">${esc(title)}</h1><div class="question-position"><span>${t("Question","문제")} <b>${a.index+1}</b> / ${length}</span>${item.form==="nuance"?"":`<span class="type-label ${q.mode}"><span></span>${t(...entryTypes[q.type].badge)}</span>`}</div>
      <progress class="long-progress" value="${a.index}" max="${length}" aria-label="${t("Assessment progress","점검 진행률")}"></progress>
      <section class="question-panel">${prompt}<fieldset class="answer-set" ${audio && !a.listenVia?.[a.index] ? "disabled" : ""}><legend>${esc(t(q.ask,q.ko.ask))}</legend>${options}</fieldset>
      <div class="quiz-actions">${typed ? `<button type="button" class="text-button" data-act="checkpoint-skip">${t("I don’t know","잘 모르겠어요")}</button>` : `<span class="keyboard-note">${t("Answers and explanations appear at the end.","정답과 해설은 점검을 마치면 볼 수 있어요.")}</span>`}
      <button class="button primary" id="quiz-action" type="button" data-act="exam-answer" ${(typed ? !a.draft?.trim() : a.selected == null) ? "disabled" : ""}>${last ? t("Finish check","점검 마치기") : t("Next question","다음 문제")}${icon("arrow",16)}</button></div></section></div>`;
  }
  const statusText = {
    idle:["Ready on this device","이 기기에서 학습할 수 있어요"],ready:["Ready to sign in","로그인할 수 있어요"],loading:["Connecting to Puter…","Puter에 연결 중…"],
    signing:["Complete sign-in in the Puter window.","Puter 창에서 로그인을 마쳐 주세요."],syncing:["Syncing progress…","학습 기록 동기화 중…"],
    saved:["Progress synced","학습 기록 동기화 완료"],pending:["Changes waiting to sync","동기화를 기다리는 변경 사항이 있어요"],
    offline:["Offline · Progress stays on this device until you reconnect.","오프라인이에요. 다시 연결하면 이 기기의 기록을 동기화해요."],
    reauth:["Sign in again to sync this profile.","이 계정의 기록을 동기화하려면 다시 로그인하세요."],
    failed:["Sync paused. Your practice is on this device. Try again.","동기화가 멈췄어요. 이 기기에 보관된 기록을 다시 동기화해 보세요."],
    unavailable:["Couldn’t reach Puter. Check your connection and retry.","Puter에 연결할 수 없어요. 인터넷 연결을 확인하고 다시 시도하세요."],
    "signin-failed":["Sign-in didn’t finish. Allow the Puter pop-up and try again.","로그인을 마치지 못했어요. Puter 팝업을 허용한 뒤 다시 시도하세요."]
  };
  function accountPage(state,journey) {
    const {user,ready,status,signing,canImport} = state;
    const unavailable = status === "unavailable", reauth = status === "reauth" || status === "signin-failed";
    const signButton = `<button class="button primary" type="button" data-act="${unavailable ? "provider-retry" : "sign-in"}" ${!unavailable && (!ready || signing) ? "disabled" : ""}>${icon(unavailable ? "retry" : "user",17)}${unavailable ? t("Retry connection","연결 다시 시도") : user ? t("Sign in again","다시 로그인") : t("Sign in / Sign up with Puter","Puter로 로그인 / 가입")}</button>`;
    const statusLabel = status === "saved" && state.dirty ? "pending" : status;
    return `<div class="journey-page account-page"><a class="journey-back" href="#progress">${icon("back",15)}${t("Progress","학습 기록")}</a>
      <header class="journey-heading"><h1>${t("Your account","내 계정")}</h1><p>${t("Keep your place when you move between devices.","다른 기기에서도 내 학습 기록을 이어 가세요.")}</p></header>
      <section class="account-card"><span class="account-seal">${icon(user ? "user" : "cloud",31)}</span><div class="account-body">
      <h2>${user ? esc(user.username) : t("Save your progress","학습 기록 저장하기")}</h2>
      <p>${user ? t("Your study list, practice history, and goals sync with this Puter account.","학습 목록, 연습 기록, 학습 목표를 이 Puter 계정에 동기화해요.") : t("Sync your study list and practice history across devices. In the Puter window, create a free account or choose Log In.","학습 목록과 연습 기록을 다른 기기에서 이어서 볼 수 있어요. Puter 창에서 무료로 가입하거나 Log In을 선택하세요.")}</p>
      <div class="account-status" role="status">${icon(status === "saved" ? "check" : "cloud",16)}${t(...(statusText[statusLabel] || statusText.idle))}</div>
      ${user && state.lastSync ? `<small>${t("Last synced","최근 동기화")} · ${esc(new Date(state.lastSync).toLocaleString(t("en-US","ko-KR"),{dateStyle:"medium",timeStyle:"short"}))}</small>` : ""}
      <div class="account-actions">${user ? `${reauth || unavailable ? signButton : `<button class="button primary" type="button" data-act="sync" ${["loading","syncing","signing"].includes(status) ? "disabled" : ""}>${icon("retry",16)}${t("Sync now","지금 동기화")}</button>`}<button class="button subtle" data-act="sign-out" type="button">${t("Sign out","로그아웃")}</button>` : signButton}</div>${user && state.localSignout ? `<p class="signout-pending">${t("You have unsynced changes. You can sync again, or keep them here until your next sign-in on this device.","동기화 전인 기록이 있어요. 다시 동기화하거나 이 기기에 보관하고 나중에 같은 계정으로 로그인하세요.")}</p><button type="button" class="text-button" data-act="sign-out-local">${t("Keep changes here and sign out","기기에 기록을 남기고 로그아웃")}</button>` : ""}</div></section>
      ${user && (canImport || state.imported || state.hasGuest) ? `<section class="account-import"><h2>${t("Guest practice on this device","이 기기의 게스트 기록")}</h2><p>${state.imported ? t("Guest practice has been added to this account.","이 기기의 게스트 기록을 계정에 추가했어요.") : t("Add the study list, quiz history, and settings you saved as a guest to this account.","게스트로 만든 학습 목록과 퀴즈 기록, 설정을 이 계정으로 가져올 수 있어요.")}</p>${state.imported ? `<a class="button subtle small" href="#phrasebook/study-list">${t("Open study list","학습 목록 열기")}</a>` : `<button class="button subtle small" type="button" data-act="import-guest" ${canImport ? "" : "disabled"}>${t("Import guest practice","게스트 기록 가져오기")}</button>`}</section>` : ""}
      <h2 class="account-level-title">${user ? t("Your practice","내 학습") : t("Guest practice on this device","이 기기의 게스트 학습")}</h2>${levelPanel(journey)}
      <a class="journey-back account-progress" href="#progress">${t("View learning history","학습 기록 보기")}${icon("arrow",16)}</a></div>`;
  }
  return {journeyStrip,levelPanel,examPage,examQuestion,examDetails,accountPage,bandName};
}

export { journeyViews };
