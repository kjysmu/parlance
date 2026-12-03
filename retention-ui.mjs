import {byId,questions} from "./catalog.mjs?v=22";
import {icon} from "./icons.mjs?v=15";

export function retentionViews({t,esc,shortDate,weekday,showKorean}) {
  const toDate = day => new Date(day * 86400000);
  const date = day => shortDate(toDate(day));
  const count = n => t(n + (n === 1 ? " item" : " items"),n + "개");
  const questionCount = n => t(n + (n === 1 ? " question" : " questions"),n + "문제");
  const labels = {both:["Both directions","양방향"],"en-ko":["English → 한국어","영어 → 한국어"],"ko-en":["한국어 → English","한국어 → 영어"]};

  function shortcut(plan,paused) {
    const detail = paused ? t("Continue your round","풀던 복습 이어 하기") : plan.due.length ? t(count(plan.due.length) + " ready now","오늘 복습할 항목 " + count(plan.due.length)) :
      plan.nextDay !== null ? t("Next review · " + date(plan.nextDay),"다음 복습 · " + date(plan.nextDay)) : t("Plan your next review","다음 복습 계획하기");
    return `<a class="planner-link" href="#review">${icon("calendar",20)}<strong>${t("Review planner","복습 플래너")}</strong><span>${esc(detail)}</span></a>`;
  }

  function settingsForm(settings,paused) {
    return `<details class="memory-settings" id="memory-settings" data-disclosure><summary>${t("Review settings","복습 설정")}<small>${settings.length === "all" ? t("All due items","예정된 항목 전체") : questionCount(settings.length)} · ${t(...labels[settings.direction])}</small>${icon("chevron",14)}</summary>
      <form data-review-settings><label>${t("Questions per round","세트당 문제 수")}<input type="number" min="1" max="${questions.length}" step="1" inputmode="numeric" name="length" placeholder="${t("All due items","예정된 항목 전체")}" value="${settings.length === "all" ? "" : settings.length}"><small>${t("Leave empty for all due items.","비워 두면 예정된 항목을 모두 풀어요.")}</small></label>
      <label>${t("Quiz direction","출제 방향")}<select name="direction">${Object.entries(labels).map(([key,label])=>`<option value="${key}" ${settings.direction===key ? "selected" : ""}>${t(...label)}</option>`).join("")}</select></label>
      <label>${t("7-day recall goal (items)","7일 기억 목표 (항목 수)")}<input type="number" min="1" max="${questions.length}" step="1" required inputmode="numeric" name="weekTarget" value="${settings.weekTarget}"></label>
      <label class="memory-bookmarks"><input type="checkbox" name="bookmarks" ${settings.bookmarks ? "checked" : ""}> ${t("Include my bookmarks","내 북마크 포함")}</label>
      ${paused ? `<small>${t("Your paused round keeps its original questions and direction.","이어 풀 때는 시작할 때 정한 문제와 방향으로 진행돼요.")}</small>` : ""}
      <button type="submit" class="button subtle small">${t("Save settings","설정 저장")}</button></form></details>`;
  }

  function todayPanel(plan,settings,paused) {
    const ready = plan.due.length, length = paused?.deck.length ?? (settings.length === "all" ? ready : Math.min(ready,settings.length));
    let detail;
    if (paused) detail = t(paused.answers.length + " of " + length + " answers saved.",length + "문제 중 " + paused.answers.length + "개의 답을 저장했어요.");
    else if (ready) detail = t("Your oldest scheduled items come first, followed by new bookmarks.","복습일이 가장 오래 지난 항목부터 풀고, 새 북마크를 이어서 연습해요.");
    else if (plan.nextDay !== null) detail = t("Your next review is on " + date(plan.nextDay) + ".","다음 복습은 " + date(plan.nextDay) + "에 열려요.");
    else detail = t("Quiz mistakes and flashcards marked Study again return here the following day.","퀴즈에서 틀린 항목과 ‘다시 볼래요’로 표시한 카드는 다음 날 여기에 모여요.");
    const label = paused ? t("Resume review","복습 이어 풀기") : t("Start review","복습 시작");
    return `<section class="memory-today" aria-labelledby="memory-today"><div class="memory-today-head"><span class="memory-icon">${icon("calendar",26)}</span>
      <h2 id="memory-today">${t("Today’s review","오늘의 복습")}</h2></div>
      <div class="memory-due"><strong>${ready}</strong><span>${t("ready to review","지금 복습할 항목")}</span></div><p>${esc(detail)}</p>
      <div class="memory-actions">${paused || ready ? `<button type="button" class="button primary" data-act="start" data-kind="memory-review">${icon("play",15)}${label}<span>${questionCount(length)}</span></button>` :
        `<a class="button primary small" href="#practice">${t("Practice a quiz","퀴즈 풀기")}</a>`}
        <a class="text-button" href="#phrasebook/latest">${settings.bookmarks ? t("Find phrases to bookmark","북마크할 표현 찾기") : t("Browse new phrases","새 표현 둘러보기")}</a></div>${settingsForm(settings,paused)}</section>`;
  }

  function recallPanel(plan,settings) {
    const percent = plan.delayedChecks ? Math.round(100*plan.delayedCorrect/plan.delayedChecks) + "%" : "—";
    return `<section class="memory-recall" aria-labelledby="recall-title"><h2 id="recall-title">${t("What stayed with you?","시간이 지나도 기억한 표현")}</h2>
      <dl><div><dt>${t("Delayed quiz accuracy","시간을 두고 푼 복습 정답률")}</dt><dd>${percent}</dd><dd class="memory-caption">${plan.delayedChecks ? t(plan.delayedCorrect + " of " + plan.delayedChecks + " correct in the last 30 days","최근 30일간 " + plan.delayedChecks + "문제 중 " + plan.delayedCorrect + "개 정답") : t("This record starts when you take a scheduled review on a later day.","연습한 날이 지난 뒤 예정된 복습을 풀면 기록이 시작돼요.")}</dd></div>
      <div><dt>${t("Recalled after 7+ days","7일 이상 지나 다시 맞힌 항목")}</dt><dd>${plan.weekRecall}</dd><dd class="memory-caption">${t("Different items answered correctly at least a week after their last recorded practice.","마지막으로 연습한 지 일주일 이상 지난 뒤, 복습에서 맞힌 서로 다른 항목 수예요.")}</dd></div></dl>
      <div class="memory-target"><label for="recall-target-progress">${icon(plan.weekRecall>=settings.weekTarget ? "award" : "target",16)}${plan.weekRecall>=settings.weekTarget ? t("7-day recall goal reached","7일 기억 목표 달성") : t("My 7-day recall goal","내 7일 기억 목표")}<b>${Math.min(plan.weekRecall,settings.weekTarget)} / ${settings.weekTarget}</b></label>
      <progress id="recall-target-progress" value="${Math.min(plan.weekRecall,settings.weekTarget)}" max="${settings.weekTarget}"></progress><button type="button" class="text-button" data-act="edit-memory-goal">${t("Edit recall goal","기억 목표 바꾸기")}</button></div></section>`;
  }

  function calendar(plan,requested,limit=10) {
    const selected = plan.upcoming.has(requested) ? requested : plan.nextDay;
    const items = plan.upcoming.get(selected) || [];
    const days = Array.from({length:7},(_,i)=>plan.today + i + 1);
    const later = [...plan.upcoming.keys()].filter(day=>day>days[6]).sort((a,b)=>a-b);
    return `<section class="memory-calendar" aria-labelledby="memory-week"><h2 id="memory-week">${t("Next seven days","앞으로 7일")}</h2>
      <ol>${days.map(day=>{
        const n = plan.upcoming.get(day)?.length || 0;
        const label = esc(date(day) + " · " + count(n));
        const cell = `<small>${esc(weekday(toDate(day)))}</small><span>${esc(date(day))}</span><b>${n}</b>`;
        return n ? `<li><button type="button" data-act="review-day" data-day="${day}" aria-label="${label}" aria-pressed="${day===selected}" aria-controls="scheduled-words">${cell}</button></li>` :
          `<li class="empty-day" aria-label="${label}">${cell}</li>`;
      }).join("")}</ol>
      ${later.length ? `<div class="memory-later"><strong>${t("Later","그 이후")}</strong>${later.map(day=>`<button type="button" data-act="review-day" data-day="${day}" aria-pressed="${day===selected}" aria-controls="scheduled-words">${esc(date(day))} · ${count(plan.upcoming.get(day).length)}</button>`).join("")}</div>` : ""}
      ${items.length ? `<div class="scheduled-words" id="scheduled-words"><h3>${t("On " + date(selected),date(selected) + "에 복습할 항목")} <small>${count(items.length)}</small></h3><ul>${items.slice(0,limit).map(id=>`<li><span lang="en">${esc(byId[id].term)}</span>${showKorean() ? `<small lang="ko">${esc(byId[id].ko.term)}</small>` : ""}</li>`).join("")}</ul>${items.length>limit ? `<button type="button" class="text-button" data-act="more-scheduled" data-day="${selected}" data-limit="${limit}">${t("Show more words","더 보기")}</button>` : ""}</div>` : ""}</section>`;
  }

  function page(plan,settings,paused,records) {
    const recent = records.filter(a=>a.kind === "memory-review").slice(0,10);
    return `<div class="memory-page"><a href="#progress" class="journey-back">${icon("back",15)}${t("Progress","학습 기록")}</a>
      <header class="journey-heading"><h1>${t("Review planner","복습 플래너")}</h1><p>${t("Come back to a word after a break and see whether you still remember its meaning.","며칠 뒤에 같은 단어나 표현을 다시 만났을 때 뜻이 떠오르는지 확인해 보세요.")}</p></header>
      <div class="memory-grid">${todayPanel(plan,settings,paused)}${recallPanel(plan,settings)}</div>${calendar(plan)}
      <details class="memory-guide"><summary>${t("How review dates work","복습 날짜를 정하는 방법")}</summary>
      <p>${t("Missed quiz answers and flashcards you mark Study again are due tomorrow in Korea. With bookmarks enabled, a new bookmark is ready immediately.","퀴즈 오답과 모르는 플래시카드는 한국 시간으로 다음 날 복습해요. 북마크를 포함하면 새로 저장한 표현은 바로 풀 수 있어요.")}</p>
      <p>${t("A first look at a bookmark schedules it for tomorrow. Correct answers on later due days extend the wait to 3, 7, 14, then 30 days. A miss brings the item back tomorrow.","새 북마크를 처음 풀면 다음 날 다시 나와요. 이후 예정일에 시간을 두고 맞히면 복습 간격이 3일, 7일, 14일, 30일로 늘어나고, 틀리면 다음 날 다시 나와요.")}</p>
      <p>${t("Delayed accuracy uses the first scheduled answer on a later Korean calendar day than your last recorded practice of that item.","복습 정답률에는 그 항목을 마지막으로 연습한 날이 지난 뒤 예정된 복습에서 고른 첫 답만 반영해요. 날짜는 한국 시간 기준이에요.")}</p></details>
      ${recent.length ? `<section class="memory-history"><h2>${t("Recent review rounds","최근 복습 기록")}</h2><div class="history-list">${recent.map(a=>`<a class="history-row" href="#results/${esc(a.id)}"><span class="history-mark">${icon("calendar",19)}</span><span><strong>${esc(shortDate(new Date(a.finished)))}</strong><small>${questionCount(a.deck.length)}</small></span><b>${a.answers.filter(x=>x===0).length}/${a.deck.length}</b></a>`).join("")}</div></section>` : ""}</div>`;
  }

  function result(a,plan) {
    const events = plan.sessions.get(a.id) || [];
    if (!events.length) return "";
    const delayed = events.filter(e=>e.delayed);
    const newKeeps = events.filter(e=>e.firstWeekRecall).length;
    const next = new Map();
    for (const e of events) {
      if (!next.has(e.nextDay)) next.set(e.nextDay,[]);
      next.get(e.nextDay).push(byId[e.id].term);
    }
    return `<section class="memory-result"><div class="memory-today-head">${icon("calendar",20)}<h2>${t("When you’ll see these again","이번 세트의 다음 복습일")}</h2></div>
      ${delayed.length ? `<p>${t("After a break, you recalled " + delayed.filter(e=>e.correct).length + " of " + delayed.length + ".","시간을 두고 푼 " + delayed.length + "문제 중 " + delayed.filter(e=>e.correct).length + "개를 다시 맞혔어요.")}</p>` : ""}
      ${newKeeps ? `<p class="memory-kept">${icon("award",17)} ${t(count(newKeeps) + " recalled after a week for the first time.","일주일 이상 지나 처음으로 다시 맞힌 항목 " + count(newKeeps))}</p>` : ""}
      <div class="memory-next">${[...next].sort(([a],[b])=>a-b).map(([day,terms])=>`<details><summary><strong>${esc(date(day))}</strong><span>${count(terms.length)}</span>${icon("chevron",13)}</summary><ul>${terms.map(term=>`<li lang="en">${esc(term)}</li>`).join("")}</ul></details>`).join("")}</div>
      <a class="button subtle small" href="#review">${t("Open review planner","복습 플래너 열기")}</a></section>`;
  }
  return {shortcut,page,result,calendar};
}
