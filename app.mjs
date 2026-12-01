import { byId, formats, isTranslation, levels, modes, normalize, questions, skillKorean, topics, wordFormats } from "./catalog.mjs?v=4";
import { inContext, questionFor } from "./exercises.mjs?v=4";
import {
  advance, checkAnswer, currentStreak, dailyExpression, dailyTheme, dateKey, findAttempt,
  attempts, drillLengths, getAttempt, getSaved, history, isSaved, newAttempt, practicePool, preferences,
  score, selectAnswer, setPreference, storageAvailable, toggleSaved, typeAnswer
} from "./study.mjs?v=4";
import { icon } from "./icons.mjs";

const main = document.querySelector("#main");
const nav = document.querySelector("#nav");
const notice = document.querySelector("#notice");
const library = { tab: "all", search: "", mode: "all", level:"all", topic:"all", limit: 12 };
let prefs = preferences();
const letters = ["A", "B", "C", "D"];
const dateFormat = new Intl.DateTimeFormat("en-US", { timeZone:"Asia/Seoul", weekday: "long", month: "long", day: "numeric" });
const shortDate = new Intl.DateTimeFormat("en-US", { timeZone:"Asia/Seoul", month: "short", day: "numeric" });
const number = new Intl.NumberFormat("en-US");
const sections = [["practice", "Practice", "practice"], ["phrasebook", "Phrasebook", "book"], ["progress", "Progress", "progress"]];
const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
let activeSpeech = null;
let noticeTimer;
let lastDay = dateKey();

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function korean(value) {
  return prefs.korean && value ? `<span class="ko-text" lang="ko">${esc(value)}</span>` : "";
}
function choices(table, selected, allLabel) {
  const entries = allLabel ? [["all",[allLabel]],...Object.entries(table)] : Object.entries(table);
  return entries.map(([id, labels]) => `<option value="${esc(id)}" ${selected === id ? "selected" : ""}>${esc(labels[0])}${prefs.korean && labels[1] ? " · " + esc(labels[1]) : ""}</option>`).join("");
}
function picker(id, label, body, setting = "") {
  return `<label class="picker" for="${id}"><span>${label}</span><span class="select-wrap"><select id="${id}" ${setting ? `data-pref="${setting}"` : ""}>${body}</select>${icon("chevron",15)}</span></label>`;
}
function wordFormatPicker(id, label) {
  return `<label class="daily-level word-format"><span class="sr">${label}</span><select id="${id}" data-pref="wordFormat">${choices(wordFormats,prefs.wordFormat)}</select>${icon("chevron",13)}</label>`;
}
function libraryKey() { return JSON.stringify([library.tab,normalize(library.search),library.mode,library.level,library.topic]); }

function go(hash) {
  if (location.hash === hash) render(true);
  else location.hash = hash;
}

function announce(message) {
  clearTimeout(noticeTimer);
  notice.textContent = message;
  notice.classList.add("visible");
  noticeTimer = setTimeout(() => notice.classList.remove("visible"), 2700);
}

function meta(count, minutes) {
  return `<span class="meta"><span>${icon("list", 16)} ${count} questions</span><i aria-hidden="true"></i><span>${icon("clock", 16)} ${minutes} min</span></span>`;
}

function saveControl(q, compact = false) {
  const saved = isSaved(q.id);
  return `<button type="button" class="${compact ? "round-button" : "button subtle small"} save-control ${saved ? "is-saved" : ""}" data-act="save" data-id="${q.id}" aria-label="${esc((saved ? "Remove " : "Save ") + q.term + (saved ? " from your phrasebook" : " to your phrasebook"))}" aria-pressed="${saved}" title="${saved ? "Remove from saved" : "Save to phrasebook"}">${icon(saved ? "bookmarked" : "bookmark", 17)}${compact ? "" : saved ? "Saved" : "Save phrase"}</button>`;
}

function listenControl(q, sample = 0) {
  if (!canSpeak) return "";
  return `<button class="round-button listen" type="button" data-act="listen" data-id="${q.id}" data-sample="${sample}" aria-label="${esc((sample ? "Listen to the alternate example for " : "Listen to the example for ") + q.term)}" title="Listen to example">${icon("audio",18)}</button>`;
}

function pageHeading(title, subtitle, side = "") {
  return `<div class="page-heading"><div><h1>${title}</h1><p>${subtitle}</p></div>${side}</div>`;
}

function styledTitle(title) {
  const words = title.split(" ");
  const end = words.pop();
  return `${esc(words.join(" "))} <em>${esc(end)}</em>`;
}

const dailyNotes = {
  friends:"Pick up the thread with an old friend and find the right follow-up.", dining:"Work through the words and exchanges you hear across a café table.",
  transport:"Find the right words for routes, connections, and the journey home.", home:"Talk through the little things that make sharing a home work.",
  work:"Choose your words for a conversation with the people you work with.", outdoors:"Talk about the conditions, the trail, and a day spent outside.",
  shopping:"Find the right words to compare a purchase or sort out a return.", family:"Practice the language of family routines and relationships.",
  digital:"Make sense of the language people use in messages and online.", food:"Talk your way through the grocery aisle and into the kitchen.",
  study:"Ask questions, talk about learning, and make yourself understood in class.", travel:"Use everyday English on the road and where you’re staying.",
  money:"Talk about spending, sharing costs, and what fits your budget.", culture:"Find the words for your reaction to a book, film, or performance.",
  neighborhood:"Practice the language of crossing paths and sharing a neighborhood.", services:"Explain what needs doing and arrange the details.",
  plans:"Make an invitation, settle a time, and handle a change of plans.", wellbeing:"Talk about everyday routines, movement, and how you’re feeling.",
  stories:"Tell someone what happened, react to the surprising part, and ask a follow-up.",
  games:"Join a game, follow a close match, and talk through a disputed call.",
  pets:"Get to know a neighbor’s pet or work out the details with a sitter."
};

function practicePage() {
  const theme = dailyTheme();
  const daily = findAttempt("daily");
  const featured = dailyExpression();
  const dailyCta = daily ? daily.finished ? "Review daily mix" : "Resume daily mix" : "Start daily mix";
  const date = `<div class="today-date">${icon("calendar",17)}<time datetime="${dateKey()}">${dateFormat.format(new Date())} · KST</time></div>`;
  const size = kind => Math.min(prefs.length, practicePool(kind).length);
  const cards = Object.entries(modes).map(([key, mode]) => {
    const draft = findAttempt(key);
    const details = draft ? `Resume · ${draft.answers.length} of ${draft.deck.length} answered` : `${size(key)} questions`;
    return `<button type="button" class="skill-card ${key}" data-act="start" data-kind="${key}" aria-label="${draft ? "Resume" : "Start"} ${mode.title.toLowerCase()} practice">
      <span class="skill-icon">${icon(mode.icon,30)}</span><span class="skill-name">${mode.title}</span>
      <span class="skill-description">${mode.description}</span><span class="skill-bottom"><span>${icon("list",15)}${details}</span><span class="skill-play" aria-hidden="true">${icon("play",13)}</span></span></button>`;
  }).join("");
  const lengths = Object.fromEntries(drillLengths.map(n => [n,[String(n) + " questions",n + "문항"]]));
  const mixed = findAttempt("mix");
  const setLabel = Object.hasOwn(wordFormats,prefs.format) ? "word quiz" : "practice set";
  const drafts = attempts().filter(a => !a.finished).sort((a,b)=>b.started-a.started);
  return `${pageHeading("Practice studio",number.format(questions.length) + " words and expressions across " + Object.keys(topics).length + " everyday topics.",date)}
    <section class="daily-card" aria-labelledby="daily-title">
      <div class="daily-art"><img src="./assets/cafe-conversation.jpg" alt="Two friends talking over coffee under a striped café awning" width="1350" height="900" fetchpriority="high"></div>
      <div class="daily-copy">
        <div class="daily-tags"><span class="daily-label">${icon("sun",17)} Daily mix</span><label class="daily-level"><span class="sr">Daily mix level</span><select id="daily-level" data-pref="dailyLevel">${choices(levels,prefs.dailyLevel)}</select>${icon("chevron",13)}</label>${wordFormatPicker("daily-format","Daily quiz direction")}</div>
        <h2 id="daily-title">${styledTitle(theme.title)}</h2><p>${esc(dailyNotes[theme.topic])}</p>
        <div class="daily-actions"><button class="button primary" type="button" data-act="start" data-kind="daily">${icon(daily?.finished ? "book" : "play",15)}${dailyCta}</button>${meta(5,4)}</div>
        <span class="daily-reset">New words at midnight in Korea</span>
      </div></section>
    <section class="skill-section" aria-labelledby="skills-title"><h2 class="section-title" id="skills-title">Build a practice set</h2>
      <div class="builder"><div class="builder-fields">
        ${picker("practice-level","Practice level",choices(levels,prefs.level),"level")}
        ${picker("practice-topic","Topic",choices(topics,prefs.topic,"All topics"),"topic")}
        ${picker("practice-format","Question style",choices(formats,prefs.format),"format")}
        ${picker("practice-length","Set length",choices(lengths,String(prefs.length)),"length")}
      </div><div class="builder-footer"><span>${number.format(practicePool("mix").length)} entries match your settings</span>
        <button type="button" class="button primary small" data-act="start" data-kind="mix">${icon("play",13)}${mixed ? "Resume" : "Start"} ${setLabel} · ${mixed?.deck.length || size("mix")}</button></div></div>
      <h3 class="skills-subtitle">Focus on one skill</h3><div class="skill-grid">${cards}</div></section>
    ${drafts.length ? `<details class="draft-list"><summary>Paused practice (${drafts.length}) ${icon("chevron",16)}</summary>${drafts.map(a => `<a href="#study/${esc(a.id)}"><span>${esc(a.title)} · ${esc(levels[a.level]?.[0] || "Practice")}</span><small>${a.answers.length} / ${a.deck.length} answered</small></a>`).join("")}</details>` : ""}
    <section class="spotlight" aria-labelledby="expression-title">
      <div class="quote-stamp" aria-hidden="true">“</div>
      <div class="spotlight-copy"><p class="eyebrow">Expression of the day</p><h2 id="expression-title">${esc(featured.term)}</h2><p>${esc(featured.meaning)}${korean(featured.ko.meaning)}</p><p class="example">“${esc(featured.example)}”${korean(featured.ko.example)}</p></div>
      <div class="spotlight-tools">${listenControl(featured)}${saveControl(featured)}</div></section>`;
}

function phrasebookPage() {
  const savedCount = getSaved().length;
  const draft = findAttempt("saved");
  const action = savedCount || draft ? `<button class="button primary" type="button" data-act="start" data-kind="saved">${icon("play",15)}${draft ? "Resume saved practice" : "Practice saved phrases"}</button>` : "";
  const skills = Object.fromEntries(Object.entries(modes).map(([id,mode]) => [id,[mode.title,skillKorean[id]]]));
  return `${pageHeading("Phrasebook","Find words and expressions by level, topic, or Korean meaning.",action)}
    <div class="library-tabs" aria-label="Phrase collections">
      <button type="button" data-act="library-tab" data-tab="all" aria-pressed="${library.tab === "all"}">All entries <span>${number.format(questions.length)}</span></button>
      <button type="button" data-act="library-tab" data-tab="saved" aria-pressed="${library.tab === "saved"}">${icon("bookmark",16)}Saved <span>${savedCount}</span></button>
    </div>
    <div class="library-tools"><label class="search-field">${icon("search",19)}<input id="phrase-search" type="search" autocomplete="off" value="${esc(library.search)}" placeholder="Search English or 한국어" aria-label="Search English or Korean"></label>
      <div class="library-filters">
        ${picker("library-level","Level",choices(levels,library.level,"All levels"))}
        ${picker("library-topic","Topic",choices(topics,library.topic,"All topics"))}
        ${picker("skill-filter","Skill",choices(skills,library.mode,"All skills"))}
      </div></div><div id="library-content"></div>`;
}
const searchIndex = new Map(questions.map(q => {
  const term = normalize(q.term);
  const headword = term.replace(/^(?:a|an|the) /,"");
  const termKo = normalize(q.ko.term);
  const definition = normalize([q.meaning,q.ko.meaning,termKo].join(" "));
  const text = normalize([term,definition,q.example,q.ko.example,q.samples?.[1]?.example,
    q.samples?.[1]?.translation,q.usage,q.ko.usage,...topics[q.topic].slice(0,2)].join(" "));
  return [q.id,{term,headword,termKo,definition,text}];
}));
const alphabetical = new Intl.Collator("en");
const sortedEntries = [...questions].sort((a,b) => alphabetical.compare(searchIndex.get(a.id).headword,searchIndex.get(b.id).headword));
function libraryMatches() {
  const query = normalize(library.search);
  const saved = library.tab === "saved" ? new Set(getSaved().map(q=>q.id)) : null;
  const matches = sortedEntries.filter(q => (!saved || saved.has(q.id)) && (library.mode === "all" || q.mode === library.mode) &&
    (library.level === "all" || q.level === library.level) && (library.topic === "all" || q.topic === library.topic) &&
    (!query || searchIndex.get(q.id).text.includes(query)));
  if (!query) return matches;
  function rank(q) {
    const {term,headword,termKo,definition} = searchIndex.get(q.id);
    if (term === query || headword === query || termKo === query) return 0;
    if (term.startsWith(query) || headword.startsWith(query) || termKo.startsWith(query)) return 1;
    if (term.includes(query) || definition.includes(query)) return 2;
    return 3;
  }
  return matches.sort((a,b) => rank(a) - rank(b));
}
function libraryContent() {
  const target = document.querySelector("#library-content");
  if (!target) return;
  const matches = libraryMatches();
  if (!matches.length) {
    const emptySaved = library.tab === "saved" && !getSaved().length;
    target.innerHTML = `<div class="empty"><span class="empty-icon">${icon(emptySaved ? "bookmark" : "search",26)}</span><h2>${emptySaved ? "Your saved phrases go here" : "No matching entries"}</h2><p>${emptySaved ? "Use the bookmark beside an entry to keep its meaning and example together." : "Try another word or change the filters."}</p>
      <button class="button subtle" type="button" data-act="${emptySaved ? "browse" : "clear-search"}">${emptySaved ? "Browse entries" : "Clear filters"}</button></div>`;
    return;
  }
  const visible = matches.slice(0,library.limit);
  const draft = findAttempt("collection",libraryKey());
  target.innerHTML = `<div class="library-bar"><p class="library-count" role="status">${number.format(matches.length)} ${matches.length === 1 ? "entry" : "entries"}</p><div class="library-quiz-actions">${wordFormatPicker("library-format","Phrasebook quiz direction")}<button type="button" class="button subtle small" data-act="start" data-kind="collection">${icon("play",12)}${draft ? "Resume this quiz" : "Quiz these entries"} · ${draft?.deck.length || Math.min(matches.length,prefs.length)}</button></div></div>
    <div class="phrase-grid">${visible.map(q => `<article class="phrase-card ${q.mode}">
      <div class="phrase-top"><span class="type-label"><span></span>${modes[q.mode].title}</span>${saveControl(q,true)}</div>
      <h2>${esc(q.term)}${korean(q.ko.term)}</h2><div class="entry-meta">${esc(levels[q.level][0])} <i>·</i> ${esc(topics[q.topic][0])}</div>
      <p>${esc(q.meaning)}${q.ko.meaning !== q.ko.term ? korean(q.ko.meaning) : ""}</p><div class="phrase-example"><p class="example">“${esc(q.example)}”${korean(q.ko.example)}</p>${listenControl(q)}</div>
      ${q.samples?.[1] ? `<details class="usage-details"><summary>Another example${q.usage ? " & usage note" : ""}</summary><div class="phrase-example"><p class="example">“${esc(q.samples[1].example)}”${korean(q.samples[1].translation)}</p>${listenControl(q,1)}</div>${q.usage ? `<p class="usage-note">${esc(q.usage)}${korean(q.ko.usage)}</p>` : ""}</details>` : ""}
    </article>`).join("")}</div>${matches.length > visible.length ? `<div class="more"><button class="button subtle" type="button" data-act="more">Show more entries</button></div>` : ""}`;
}

function dayOffset(offset) { return new Date(Date.parse(dateKey() + "T12:00:00+09:00") + offset * 86400000); }

function kindLabel(kind) {
  return ({daily:"Daily mix", mix:"Mixed practice", collection:"Phrasebook practice", review:"Mistake review", saved:"Saved phrases"})[kind] || modes[kind]?.title || "Practice";
}

function progressPage() {
  const records = history();
  const total = records.reduce((n, a) => n + a.answers.length, 0);
  const correct = records.reduce((n, a) => n + score(a), 0);
  const streak = currentStreak(records);
  const week = Array.from({length:7}, (_, i) => {
    const date = dayOffset(i - 6);
    const key = dateKey(date);
    const count = records.filter(a => a.completedDay === key).reduce((n, a) => n + a.answers.length, 0);
    return {date, key, count};
  });
  const max = Math.max(6, ...week.map(d => d.count));
  const skillRows = Object.entries(modes).map(([key, mode]) => {
    let n = 0, right = 0;
    for (const a of records) a.deck.forEach((item, i) => { if (byId[item.id].mode === key) { n++; if (a.answers[i] === 0) right++; } });
    const pct = n ? Math.round(right / n * 100) : 0;
    return `<div class="skill-stat ${key}"><div><span>${mode.title}</span><span>${n ? pct + "%" : "No answers yet"}</span></div><div class="track"><i style="width:${pct}%"></i></div></div>`;
  }).join("");
  const sessions = records.map(a => {
    const label = kindLabel(a.kind);
    return `<a href="#results/${esc(a.id)}" class="history-row"><span class="history-mark">${icon(modes[a.kind]?.icon || (a.kind === "daily" ? "sun" : "book"),22)}</span><span><strong>${esc(a.title)}</strong><small>${shortDate.format(new Date(a.finished))} · ${label === a.title ? "Skill practice" : label}</small></span><b>${score(a)} / ${a.deck.length}</b></a>`;
  }).join("");
  return `${pageHeading("Your progress", storageAvailable() ? "Your completed practice, saved in this browser." : "Your completed practice for this visit. Browser storage is unavailable.")}
    <div class="stats-grid">
      <div class="stat"><span>${icon("list",19)}Sessions completed</span><strong>${records.length}</strong></div>
      <div class="stat"><span>${icon("check",19)}Answer accuracy</span><strong>${total ? Math.round(correct / total * 100) + "%" : "—"}</strong><small>${correct} of ${total} correct</small></div>
      <div class="stat"><span>${icon("flame",19)}Current streak</span><strong>${streak} <small>${streak === 1 ? "day" : "days"}</small></strong></div>
    </div>
    <div class="progress-grid">
      <section class="panel"><h2>Last 7 days</h2><p class="panel-caption">Questions answered in completed sessions</p>
        <div class="week-chart">${week.map((d,i) => `<div class="day-bar ${i === 6 ? "is-today" : ""}" aria-label="${dateFormat.format(d.date)}: ${d.count} questions"><span>${d.count}</span><div class="bar-space"><i style="height:${Math.max(2, d.count / max * 100)}%;opacity:${d.count ? "1" : ".22"}"></i></div><small>${d.date.toLocaleDateString("en-US",{weekday:"short",timeZone:"Asia/Seoul"})}</small></div>`).join("")}</div>
      </section>
      <section class="panel"><h2>Accuracy by skill</h2><p class="panel-caption">Includes daily mixes and review sessions</p>${skillRows}</section>
    </div>
    <section class="recent"><h2 class="section-title">Session history</h2>${records.length ? `<div class="history-list">${sessions}</div>` : `<div class="empty compact"><h3>Your first session starts here</h3><p>Finish a quiz to see your score and review your answers.</p><button type="button" class="button primary" data-act="start" data-kind="daily">${icon("play",15)}Start daily mix</button></div>`}</section>`;
}

function markedLine(q) {
  return `${esc(q.before)}<mark>${esc(q.surface)}</mark>${esc(q.after)}`;
}
function sceneText(q,item) {
  if (Object.hasOwn(wordFormats,item.form)) return `<p class="quiz-term" lang="${item.form === "ko-en" ? "ko" : "en"}">${esc(q.scene)}</p>`;
  if (item.form === "contrast") {
    const other = inContext(byId[item.peers[0]],item.peerSamples?.[0]);
    return [q,other].map((entry,i) => `<p class="scene-line"><span class="line-no">${i+1}</span><span>${markedLine(entry)}${korean(entry.ko.example)}</span></p>`).join("");
  }
  const text = item.form === "meaning" ? markedLine(q) : item.form === "gap" || item.form === "recall"
    ? `${esc(q.before)}<span class="gap-space" aria-label="blank">____</span>${esc(q.after)}` : esc(q.scene);
  return `<p>${text}${korean(q.ko.scene)}</p>`;
}
function reasoning(q,item,answer) {
  const translatedNote = isTranslation(item.form) && q.ko.note === q.ko.term ? "" : korean(q.ko.note);
  let html = item.form === "definition" && !q.usage ? "" : `<p>${esc(q.note)}${translatedNote}</p>`;
  if (item.form === "contrast" && q.usage) html += `<p class="comparison">${esc(q.usage)}${korean(q.ko.usage)}</p>`;
  if (answer > 0 && (Object.hasOwn(wordFormats,item.form) || ["meaning","gap","use"].includes(item.form))) {
    const other = byId[item.peers[answer-1]];
    html += `<p class="comparison"><strong>${esc(other.term)}</strong> · ${esc(other.meaning)}${korean(other.ko.meaning)}</p>`;
  }
  return html;
}
function modelAnswer(q) {
  if (isTranslation(q.form)) {
    return `<p class="answer-detail"><span>Matching pair</span><strong lang="en">${esc(q.term)}</strong><strong lang="ko">${esc(q.ko.term)}</strong></p>`;
  }
  return `<p class="answer-detail"><span>${q.form === "recall" ? "Target wording" : "Best answer"}</span><strong>${esc(q.options[0])}</strong>${korean(q.ko.options[0])}</p>`;
}
function exampleTools(q,item) {
  return `<p class="example">“${esc(q.example)}”${korean(q.ko.example)}</p><div class="entry-tools">${listenControl(q,item.sample)}${saveControl(q)}</div>`;
}

function quizPage(a) {
  const current = a.deck[a.index];
  const q = questionFor(current);
  const answered = a.answers[a.index] !== undefined;
  const selection = answered ? a.answers[a.index] : a.selected;
  const correct = selection === 0;
  const typed = q.form === "recall";
  const pauseTarget = a.kind === "review" && a.sourceId ? "#results/" + esc(a.sourceId) : ["saved","collection"].includes(a.kind) ? "#phrasebook" : "#practice";
  const options = typed ? "" : current.order.map((choice,displayIndex) => {
    const right = answered && choice === 0;
    const wrong = answered && choice === selection && !right;
    return `<label class="option ${right ? "right" : wrong ? "wrong" : ""}"><input type="radio" name="choice" value="${choice}" ${selection === choice ? "checked" : ""} ${answered ? "disabled" : ""}>
      <span class="option-letter">${letters[displayIndex]}</span><span class="option-text" lang="${q.form === "en-ko" ? "ko" : "en"}">${esc(q.options[choice])}${korean(q.ko.options[choice])}</span>
      ${right || wrong ? `<span class="option-result">${icon(right ? "check" : "cross",17)}<span class="sr">${right ? "Correct answer" : "Your answer, incorrect"}</span></span>` : ""}</label>`;
  }).join("");
  const targetWords = typed ? q.surface.trim().split(/\s+/) : [];
  const wordPattern = targetWords.map(w => w.replace(/[A-Za-zÀ-ž]+/g, word => word[0] + "•".repeat(Math.max(0,word.length - 1)))).join(" ");
  const written = typed ? `<label class="writing-label" for="written-answer">Your English answer · ${targetWords.length} ${targetWords.length === 1 ? "word" : "words"}</label><input type="text" class="written-answer" id="written-answer" placeholder="Type the missing words" maxlength="300" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(answered ? a.written?.[a.index] : a.draft)}" ${answered ? "disabled" : ""}>
    ${answered ? "" : `<details class="word-hint"><summary>Show word pattern</summary><p>${esc(wordPattern)}</p></details>`}` : "";
  const feedback = answered ? `<div class="feedback ${correct ? "positive" : "negative"}" tabindex="-1" id="feedback">
    <h3>${icon(correct ? "check" : "book",19)}${correct ? "That’s right." : typed ? "Compare your wording" : "A closer look"}</h3>
    ${!correct || typed || Object.hasOwn(wordFormats,q.form) ? modelAnswer(q) : ""}${reasoning(q,current,selection)}
    <div class="feedback-example">${exampleTools(q,current)}</div></div>` : "";
  return `<div class="study-shell" data-session="${esc(a.id)}" data-index="${a.index}">
    <div class="study-top"><span class="eyebrow">${icon(a.kind === "daily" ? "sun" : "book",17)}${kindLabel(a.kind)}</span><a class="pause-link" href="${pauseTarget}">${icon("pause",15)}Pause session</a></div>
    <h1 class="study-title">${esc(a.title)}</h1><p class="study-meta">${esc(levels[q.level][0])} · ${esc(topics[q.topic][0])}</p>
    <div class="question-position"><span>Question <b>${a.index + 1}</b> of ${a.deck.length}</span><span class="type-label ${q.mode}"><span></span>${modes[q.mode].title}</span></div>
    <div class="segments" aria-hidden="true">${a.deck.map((_,i) => `<i class="${i < a.index || (i === a.index && answered) ? "done" : i === a.index ? "current" : ""}"></i>`).join("")}</div>
    <section class="question-panel"><div class="situation"><span class="eyebrow">${Object.hasOwn(wordFormats,q.form) ? (q.form === "ko-en" ? "한국어" : "English") : formats[q.form]?.[0] || "The situation"}</span>${sceneText(q,current)}
      ${q.hint ? `<div class="meaning-cue"><strong>Meaning</strong> ${esc(q.hint)}${korean(q.ko.hint)}</div>` : ""}</div>
      <fieldset class="answer-set"><legend>${esc(q.ask)}${korean(q.ko.ask)}</legend>${typed ? written : `<div class="options">${options}</div>`}</fieldset>
      ${feedback}<div class="quiz-actions">${typed && !answered ? `<button type="button" class="text-button" data-act="skip">Show target answer</button>` : `<span class="keyboard-note">${answered ? "" : "Use A–D to choose an answer."}</span>`}
        <button class="button primary" id="quiz-action" type="button" data-act="${answered ? "next" : "check"}" ${!answered && (typed ? !(a.draft || "").trim() : selection === null) ? "disabled" : ""}>${answered ? a.index + 1 === a.deck.length ? "See results" : "Next question" : "Check answer"}</button></div>
    </section></div>`;
}

function resultsPage(a) {
  const correct = score(a);
  const missed = a.deck.length - correct;
  const review = a.deck.map((item,i) => {
    const q = questionFor(item);
    const answer = a.answers[i];
    const userAnswer = item.form === "recall" ? a.written?.[i] || "Skipped" : q.options[answer];
    return `<details class="review-row" ${answer !== 0 ? "open" : ""}><summary><span class="outcome ${answer === 0 ? "positive" : "negative"}">${icon(answer === 0 ? "check" : "retry",16)}</span><span>${esc(q.term)}</span><span class="sr">${answer === 0 ? "Correct" : "Missed"}</span>${icon("chevron",17)}</summary>
      <div class="review-body"><div class="review-scene">${sceneText(q,item)}</div>${q.hint ? `<p>${esc(q.hint)}${korean(q.ko.hint)}</p>` : ""}<p><strong>${esc(q.ask)}</strong>${korean(q.ko.ask)}</p>
      ${answer !== 0 ? `<p class="answer-detail"><span>Your answer</span>${esc(userAnswer)}${item.form === "recall" ? "" : korean(q.ko.options[answer])}</p>` : ""}${modelAnswer(q)}${reasoning(q,item,answer)}${exampleTools(q,item)}</div></details>`;
  }).join("");
  return `<div class="study-shell" data-result="${esc(a.id)}"><span class="eyebrow">${icon("check",17)} Session complete</span><h1 class="study-title">${esc(a.title)}</h1>
    <section class="result-card"><div class="score-ring" style="--percent:${correct / a.deck.length * 100}%"><span><b>${correct}</b> / ${a.deck.length}</span></div>
    <div><h2>${correct === a.deck.length ? "A perfect round." : correct === 0 ? "Time for a second look." : "Practice complete."}</h2><p>${missed ? `Review the reasoning behind ${missed === 1 ? "the question" : "the " + missed + " questions"} you missed.` : "Revisit the explanations below and save the phrases you’d like to use."}</p></div></section>
    <div class="result-actions">${missed ? `<button type="button" class="button primary" data-act="retry" data-id="${esc(a.id)}">${icon("retry",16)}${findAttempt("review",a.id) ? "Resume review" : "Retry missed (" + missed + ")"} </button>` : ""}<a href="#practice" class="button ${missed ? "subtle" : "primary"}">Back to practice</a></div>
    <section><h2 class="section-title">Answer review</h2><div class="review-list">${review}</div></section></div>`;
}

function render(focus = false) {
  prefs = preferences();
  const translation = document.querySelector("#korean-toggle");
  translation.setAttribute("aria-pressed",String(prefs.korean));
  translation.setAttribute("aria-label",prefs.korean ? "한국어 번역 숨기기" : "한국어 번역 보기");
  translation.title = prefs.korean ? "한국어 번역 숨기기 · Hide Korean" : "한국어 번역 보기 · Show Korean";
  const [route = "practice", id] = location.hash.slice(1).split("/");
  let section = sections.some(([key]) => key === route) ? route : "practice";
  let html, title;
  if (route === "study" || route === "results") {
    const a = getAttempt(id);
    if (a) {
      const actual = a.finished ? "results" : "study";
      if (actual !== route) window.history.replaceState(null, "", "#" + actual + "/" + a.id);
      html = a.finished ? resultsPage(a) : quizPage(a);
      title = a.title;
    }
  }
  if (!html) {
    if (section === "phrasebook") { html = phrasebookPage(); title = "Phrasebook"; }
    else if (section === "progress") { html = progressPage(); title = "Your progress"; }
    else { section = "practice"; html = practicePage(); title = "Practice studio"; }
  }
  document.title = "Parlance · " + title;
  nav.innerHTML = sections.map(([key, label, symbol]) => `<a href="#${key}" ${section === key ? 'aria-current="page"' : ""}>${icon(symbol,17)}<span>${label}</span></a>`).join("");
  const streak = currentStreak();
  const streakLink = document.querySelector("#streak");
  streakLink.innerHTML = `${icon("flame",18)}<span>${streak}<span class="streak-suffix"> day streak</span></span>`;
  streakLink.setAttribute("aria-label", `${streak} day streak. View progress.`);
  main.innerHTML = html;
  if (section === "phrasebook") libraryContent();
  if (focus) {
    main.focus({preventScroll:true});
    window.scrollTo(0, 0);
  }
}

function start(kind) {
  const key = kind === "collection" ? libraryKey() : undefined;
  const a = findAttempt(kind,key) || newAttempt(kind,key,kind === "collection" ? libraryMatches() : undefined);
  if (a) go(`#${a.finished ? "results" : "study"}/${a.id}`);
}

function storeSelection(input) {
  const shell = input.closest("[data-session]");
  if (!shell) return;
  const a = selectAnswer(shell.dataset.session, Number(shell.dataset.index), Number(input.value));
  if (!a || a.finished || a.index !== Number(shell.dataset.index) || a.answers[a.index] !== undefined) { render(); return; }
  document.querySelector("#quiz-action").disabled = false;
}

function refreshSaved(id) {
  const q = byId[id];
  const saved = toggleSaved(id);
  const focused = document.activeElement;
  const compact = focused?.classList.contains("round-button");
  if (document.querySelector("#library-content")) {
    render();
    const keepFocus = main.querySelector(`.save-control[data-id="${id}"]`) || main.querySelector('[data-tab="saved"]');
    keepFocus?.focus({preventScroll:true});
  } else {
    main.querySelectorAll(`.save-control[data-id="${id}"]`).forEach(b => { b.outerHTML = saveControl(q, b.classList.contains("round-button")); });
    main.querySelector(`.save-control${compact ? ".round-button" : ""}[data-id="${id}"]`)?.focus({preventScroll:true});
  }
  announce(saved ? "Saved to your phrasebook" : "Removed from saved phrases");
}

function speak(id,sample) {
  if (!canSpeak || !byId[id]) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(inContext(byId[id],sample).example);
  const voice = speechSynthesis.getVoices().find(v => /^en[-_]US/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^en/i.test(v.lang));
  utterance.lang = voice?.lang || "en-US";
  if (voice) utterance.voice = voice;
  utterance.rate = 0.92;
  activeSpeech = utterance;
  const button = main.querySelector(`.listen[data-id="${id}"][data-sample="${sample}"]`);
  utterance.onstart = () => button?.classList.add("speaking");
  const stop = () => { button?.classList.remove("speaking"); if (activeSpeech === utterance) activeSpeech = null; };
  utterance.onend = stop;
  utterance.onerror = e => { stop(); if (e.error !== "interrupted" && e.error !== "canceled") announce("Example audio is unavailable in this browser."); };
  speechSynthesis.speak(utterance);
}

document.addEventListener("click", event => {
  if (event.target.closest(".skip-link")) { event.preventDefault(); main.focus(); return; }
  const button = event.target.closest("[data-act]");
  if (!button || button.disabled) return;
  const {act, id, kind, tab} = button.dataset;
  if (act === "korean") {
    const opened = [...main.querySelectorAll("details")].map((d,i)=>d.open ? i : -1).filter(i=>i>=0);
    setPreference("korean",!prefs.korean); render();
    const details = main.querySelectorAll("details");
    opened.forEach(i=>{ if (details[i]) details[i].open = true; });
    button.focus({preventScroll:true});
  }
  if (act === "start") start(kind);
  if (act === "save") refreshSaved(id);
  if (act === "listen") speak(id,Number(button.dataset.sample) || 0);
  if (act === "library-tab" || act === "browse") {
    library.tab = tab || "all"; library.limit = 12;
    if (act === "browse") { library.search = ""; library.mode = library.level = library.topic = "all"; }
    render(); main.querySelector(`[data-tab="${library.tab}"]`)?.focus({preventScroll:true});
  }
  if (act === "clear-search") {
    library.search = ""; library.mode = library.level = library.topic = "all"; library.limit = 12; render(); main.querySelector("#phrase-search")?.focus();
  }
  if (act === "more") {
    const previous = library.limit;
    library.limit += 12; libraryContent();
    main.querySelectorAll(".phrase-card .save-control")[previous]?.focus({preventScroll:true});
  }
  if (act === "retry") {
    const completed = getAttempt(id);
    if (!completed?.finished) return;
    const a = findAttempt("review", id) || newAttempt("review", id);
    if (a) go("#study/" + a.id);
  }
  if (act === "check" || act === "skip" || act === "next") {
    const shell = button.closest("[data-session]");
    const index = Number(shell.dataset.index);
    const a = act === "next" ? advance(shell.dataset.session,index) : checkAnswer(shell.dataset.session,index,act === "skip");
    if (!a) { go("#practice"); return; }
    if (a.finished) { go("#results/" + a.id); return; }
    render(act === "next");
    if (act !== "next") main.querySelector("#feedback")?.focus({preventScroll:false});
  }
});

document.addEventListener("input", event => {
  if (event.target.id === "phrase-search") { library.search = event.target.value; library.limit = 12; libraryContent(); }
  if (event.target.id === "written-answer") {
    const shell = event.target.closest("[data-session]");
    const a = typeAnswer(shell.dataset.session,Number(shell.dataset.index),event.target.value);
    if (!a || a.finished || a.index !== Number(shell.dataset.index) || a.answers[a.index] !== undefined) { render(); return; }
    main.querySelector("#quiz-action").disabled = !a.draft.trim();
  }
});
document.addEventListener("change", event => {
  if (event.target.matches('input[name="choice"]')) storeSelection(event.target);
  const setting = event.target.dataset.pref;
  if (setting) {
    const id = event.target.id;
    setPreference(setting,setting === "length" ? Number(event.target.value) : event.target.value); render();
    document.getElementById(id)?.focus({preventScroll:true});
  }
  const filter = {"skill-filter":"mode","library-level":"level","library-topic":"topic"}[event.target.id];
  if (filter) { library[filter] = event.target.value; library.limit = 12; libraryContent(); }
});
document.addEventListener("keydown", event => {
  if (event.target.id === "written-answer" && event.key === "Enter" && !event.isComposing && !event.repeat) {
    event.preventDefault(); main.querySelector("#quiz-action:not(:disabled)")?.click(); return;
  }
  if (event.target.matches("input:not([type=radio]),select,textarea") || event.isComposing) return;
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || !/^[a-d]$/i.test(event.key)) return;
  const options = main.querySelectorAll('.answer-set input[type="radio"]:not(:disabled)');
  const selected = options[letters.indexOf(event.key.toUpperCase())];
  if (selected) { event.preventDefault(); selected.click(); selected.focus(); }
});
window.addEventListener("hashchange", () => {
  if (activeSpeech) speechSynthesis.cancel();
  render(true);
});
window.addEventListener("storage", e => { if (e.key?.startsWith("parlance.v1.") || e.key === null) render(); });
let rolloverTimer;
function checkDay() {
  clearTimeout(rolloverTimer);
  const today = dateKey();
  if (today !== lastDay) { lastDay = today; render(); }
  const nextMidnight = Date.parse(today + "T00:00:00+09:00") + 86400000;
  rolloverTimer = setTimeout(checkDay, Math.max(50,nextMidnight - Date.now() + 30));
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkDay(); });
window.addEventListener("focus",checkDay);
render();
checkDay();
