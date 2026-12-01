import { byId, formats, frequencies, isTranslation, levels, modes, normalize, questions, skillKorean, topics, wordFormats } from "./catalog.mjs?v=5";
import { inContext, questionFor } from "./exercises.mjs?v=5";
import {
  advance, checkAnswer, currentStreak, dailyExpression, dailyTheme, dateKey, findAttempt,
  attempts, dailySelection, dayNumber, flashActivity, flashCounts, flipCard, getAttempt, getCardRatings, getFlashSet, getMistakes, getSaved,
  history, isSaved, lengthPresets, matchingEntries, pausedCards, rateCard, startCards,
  newAttempt, optionsFor, practicePool, preferences, setOptions, setSize,
  score, selectAnswer, setPreference, storageAvailable, toggleSaved, typeAnswer
} from "./study.mjs?v=5";
import { icon } from "./icons.mjs";

const main = document.querySelector("#main");
const nav = document.querySelector("#nav");
const notice = document.querySelector("#notice");
const library = {search:"",limit:12};
const dialog = document.querySelector("#option-dialog");
let editing = null;
let reviewView = {id:null,limit:24};
let prefs = preferences();
const letters = ["A", "B", "C", "D"];
const dateFormat = new Intl.DateTimeFormat("en-US", { timeZone:"Asia/Seoul", weekday: "long", month: "long", day: "numeric" });
const shortDate = new Intl.DateTimeFormat("en-US", { timeZone:"Asia/Seoul", month: "short", day: "numeric" });
const number = new Intl.NumberFormat("en-US");
const sections = [["practice", "Practice", "practice"], ["phrasebook", "Phrasebook", "book"], ["cards","Flashcards","cards"], ["progress", "Progress", "progress"]];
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
const filterTables = {
  levels, topics, frequencies, forms:formats, fronts:wordFormats,
  skills:Object.fromEntries(Object.entries(modes).map(([id,m]) => [id,[m.title,skillKorean[id]]])),
  sources:{bookmarks:["Bookmarks","북마크"],mistakes:["Mistakes","오답노트"],learning:["Study again","다시 볼 단어"],due:["Due now","오늘 복습"],known:["Known","아는 단어"]},
  status:{pending:["To review","복습할 항목"],reviewed:["Answered correctly since","다시 맞힌 항목"]}
};
const filterNames = {
  skills:["Skills","유형","All skills"], levels:["Levels","레벨","All levels"], topics:["Topics","주제","All topics"],
  forms:["Question styles","문제 유형","All styles"], sources:["Study from","출제 범위","All entries"],
  status:["Review status","복습 상태","All mistakes"], length:["Set length","문제 수"],
  frequencies:["Usage frequency","사용 빈도","All frequencies"], fronts:["Card front","카드 앞면","Both directions"]
};
function bilingual(en,ko) { return prefs.korean && ko ? ko : en; }
const allKo = {levels:"모든 레벨",topics:"모든 주제",skills:"모든 유형",forms:"모든 문제 유형",sources:"전체 항목",status:"전체 오답",frequencies:"모든 빈도",fronts:"양방향"};
function allLabel(field) { return bilingual(filterNames[field][2],allKo[field]); }
function matchingCount(count) { return bilingual(number.format(count) + " matching " + (count === 1 ? "entry" : "entries"),"조건에 맞는 항목 " + number.format(count) + "개"); }
function filterTitle(area,field) {
  if (area === "daily" && field !== "frequencies") return field === "levels" ? bilingual("Daily mix levels","오늘의 레벨") : bilingual("Daily quiz directions","출제 방향");
  if (area === "library" && field === "length") return bilingual("Quiz length","퀴즈 문제 수");
  return bilingual(...filterNames[field].slice(0,2));
}
function selectedLabel(area,field) {
  const value = prefs[area][field];
  if (field === "length") return value === "all" ? bilingual("All matching entries","조건에 맞는 전체 항목") : bilingual(number.format(value) + (value === 1 ? " question" : " questions"),number.format(value) + (area === "cards" ? "장" : "문제"));
  if (!value.length) return allLabel(field);
  if (field === "forms" && value.join("+") === "en-ko+ko-en") return bilingual("Both directions","양방향");
  if (value.length <= 2) return value.map(id => bilingual(...filterTables[field][id].slice(0,2))).join(" + ");
  return bilingual(value.length + " selected",value.length + "개 선택");
}
function configPicker(area,field,compact = false) {
  const title = filterTitle(area,field), value = selectedLabel(area,field);
  const id = area + "-" + field;
  const full = field === "length" ? value : prefs[area][field].map(key => bilingual(...filterTables[field][key].slice(0,2))).join(", ") || value;
  return `<div class="config-field ${compact ? "compact-field" : ""}">
    <span class="field-title" id="${id}-label">${esc(title)}</span><button type="button" class="config-picker" id="${id}" title="${esc(full)}" aria-haspopup="dialog" aria-labelledby="${id}-label ${id}-value" data-act="edit-options" data-area="${area}" data-field="${field}"><span id="${id}-value">${esc(value)}</span>${icon("chevron",14)}</button></div>`;
}
function toggled(area,field,values,id) {
  if (!id) return [];
  const next = new Set(values);
  if (next.has(id)) next.delete(id); else next.add(id);
  return optionsFor(area,field).filter(key => next.has(key));
}
function chips(area,field,counts) {
  const value = prefs[area][field], table = filterTables[field];
  const all = field === "sources" ? bilingual("All entries","전체") : bilingual("All skills","모든 유형");
  return ["",...Object.keys(table)].map(id => {
    const active = id ? value.includes(id) : !value.length;
    const label = id ? bilingual(...table[id]) : all;
    const symbol = modes[id]?.icon || ({bookmarks:"bookmark",mistakes:"retry",learning:"cards",due:"clock",known:"check"})[id];
    return `<button type="button" class="choice-chip ${esc(id)}" id="${area}-${field}-${id || "all"}" data-act="chip" data-area="${area}" data-field="${field}" data-value="${id}" aria-pressed="${active}">${symbol ? icon(symbol,17) : ""}${esc(label)}${counts ? `<small>${number.format(counts[id])}</small>` : ""}</button>`;
  }).join("");
}
function libraryKey() { return JSON.stringify(normalize(library.search)); }
function frequencyTag(q) {
  const source = q.frequencyRank === undefined ? "Estimated use of this whole phrase" : q.frequencyRank ? "English subtitle word rank " + number.format(q.frequencyRank) : "Outside the first 50,000 English subtitle words";
  return q.frequency ? `<span class="frequency ${q.frequency}" title="${esc(source)}">${esc(bilingual(...frequencies[q.frequency]))}</span>` : "";
}
function cardStatus(rating) {
  if (!rating) return "";
  const state = rating.state === "learning" ? bilingual("Study again","다시 볼 단어") : bilingual("Known","아는 단어");
  const due = rating.due <= dayNumber(dateKey()) ? bilingual("Due now","오늘 복습")
    : bilingual("Next review","다음 복습") + " " + shortDate.format(new Date(rating.due * 86400000));
  return state + " · " + due;
}
function frequencyHelp() {
  return `<details class="frequency-help"><summary>${bilingual("How frequency is estimated","빈도 분류 기준")}</summary>
    <p>${bilingual("Single words use English subtitle ranks. Very common covers the first 2,000 word forms, Common the next 6,000, and Situational the rest.","단일 어휘는 영어 자막의 단어 형태별 순위를 기준으로 상위 2,000개, 다음 6,000개, 그 밖의 단어로 나눴어요.")}</p>
    <p>${bilingual("For expressions and conversation lines, an editorial estimate describes how widely the whole phrase or pattern is used.","표현과 대화문은 표현 전체나 대화 패턴이 얼마나 널리 쓰이는지 따로 판단했어요.")}</p>
    <p>Subtitle ranks adapted from <a href="https://github.com/hermitdave/FrequencyWords/tree/525f9b560de45753a5ea01069454e72e9aa541c6/content/2018/en" target="_blank" rel="noopener">Hermit Dave’s FrequencyWords (OpenSubtitles 2018)</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</p></details>`;
}
function reviewLinks() {
  const saved = getSaved().length, mistakes = getMistakes();
  const pending = [...mistakes.values()].filter(record => record.status === "pending").length;
  return `<div class="review-links">
    <a href="#phrasebook/bookmarks">${icon("bookmark",19)}<strong>${bilingual("Bookmarks","북마크")}</strong><span>${number.format(saved)} saved</span>${icon("chevron",15)}</a>
    <a href="#phrasebook/mistakes">${icon("retry",19)}<strong>${bilingual("Mistake notebook","오답노트")}</strong><span>${number.format(pending)} to review</span>${icon("chevron",15)}</a>
  </div>`;
}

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

function saveControl(q, compact = false, concealed = false) {
  const saved = isSaved(q.id);
  const label = concealed ? (saved ? "Remove this question from bookmarks" : "Bookmark this question") : (saved ? "Remove " + q.term + " from bookmarks" : "Bookmark " + q.term);
  return `<button type="button" class="${compact ? "round-button" : "button subtle small"} save-control ${saved ? "is-saved" : ""}" data-act="save" data-id="${q.id}" data-concealed="${concealed}" aria-label="${esc(label)}" aria-pressed="${saved}" title="${saved ? "Remove bookmark" : "Bookmark for later"}">${icon(saved ? "bookmarked" : "bookmark", 17)}${compact ? "" : saved ? "Bookmarked" : "Bookmark"}</button>`;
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
  pets:"Get to know a neighbor’s pet or work out the details with a sitter.",
  smalltalk:"Introduce yourself and find an easy way into a conversation.",
  opinions:"Weigh up an idea and say where you see things differently.",
  clothes:"Talk about how something fits, feels, and looks on you.",
  hosting:"Welcome someone in and make them feel at home.",
  driving:"Talk to a passenger or find a place to park.",
  deliveries:"Send a parcel, check a delivery, or sort out a mix-up."
};

function practicePage() {
  const theme = dailyTheme();
  const daily = findAttempt("daily");
  const featured = dailyExpression();
  const dailyCta = daily ? daily.finished ? bilingual("Review daily mix","오늘의 정답 보기") : bilingual("Resume daily mix","오늘의 퀴즈 이어 풀기") : bilingual("Start daily mix","오늘의 퀴즈 시작");
  const date = `<div class="today-date">${icon("calendar",17)}<time datetime="${dateKey()}">${dateFormat.format(new Date())} · KST</time></div>`;
  const pool = practicePool("mix"), size = setSize(prefs.practice.length,pool.length);
  const dailyOptions = dailySelection(prefs);
  const dailyCount = dailyOptions.bands.length * 5;
  const mixed = findAttempt("mix");
  const drafts = attempts().filter(a => !a.finished).sort((a,b)=>b.started-a.started);
  return `${pageHeading(bilingual("Practice studio","연습실"),bilingual(number.format(questions.length) + " words and expressions across " + Object.keys(topics).length + " everyday topics.",Object.keys(topics).length + "개 일상 주제에서 단어와 표현 " + number.format(questions.length) + "개를 연습하세요."),date)}
    <section class="daily-card" aria-labelledby="daily-title">
      <div class="daily-art"><img src="./assets/cafe-conversation.jpg" alt="Two friends talking over coffee under a striped café awning" width="1350" height="900" fetchpriority="high"></div>
      <div class="daily-copy">
        <div class="daily-tags"><span class="daily-label">${icon("sun",17)} Daily mix</span>${configPicker("daily","levels",true)}${configPicker("daily","forms",true)}${configPicker("daily","frequencies",true)}</div>
        <h2 id="daily-title">${styledTitle(dailyOptions.frequencies.length ? "Daily frequency mix" : theme.title)}</h2><p>${dailyOptions.frequencies.length ? bilingual("Today’s words come from the usage bands you selected.","선택한 사용 빈도에 맞춰 오늘의 단어와 표현을 골랐어요.") : esc(dailyNotes[theme.topic])}</p>
        <div class="daily-actions"><button class="button primary" type="button" data-act="start" data-kind="daily">${icon(daily?.finished ? "book" : "play",15)}${dailyCta}</button>${meta(dailyCount,Math.round(dailyCount*.8))}</div>
        <span class="daily-reset">New words at midnight in Korea</span>
      </div></section>
    <section class="skill-section" aria-labelledby="skills-title"><h2 class="section-title" id="skills-title">${bilingual("Build a practice set","연습 세트 만들기")}</h2>
      <div class="builder">
        <fieldset class="skill-select"><legend>${bilingual("Skills","유형")}</legend><div class="chips">${chips("practice","skills")}</div></fieldset>
        <div class="builder-fields">${["levels","topics","frequencies","forms","sources"].map(key => configPicker("practice",key)).join("")}
        ${prefs.practice.sources.includes("mistakes") ? configPicker("practice","status") : ""}</div>
        <div class="builder-footer"><div class="set-size">${configPicker("practice","length")}<span class="match-count">${matchingCount(pool.length)}</span></div>
        <div class="set-actions"><button type="button" class="button subtle" data-act="start-cards" data-area="practice" ${!matchingEntries(prefs.practice,questions,false).length ? "disabled" : ""}>${icon("cards",16)}${bilingual("Flashcards","플래시카드")}</button><button type="button" class="button primary" data-act="start" data-kind="mix" ${!size && !mixed ? "disabled" : ""}>${icon("play",15)}${mixed ? bilingual("Resume set","이어 풀기") : bilingual("Start practice set","퀴즈 시작")} · ${number.format(mixed?.deck.length || size)}</button></div></div>
      </div></section>
    ${reviewLinks()}
    ${drafts.length ? `<details class="draft-list"><summary>Paused practice (${drafts.length}) ${icon("chevron",16)}</summary>${drafts.map(a => `<a href="#study/${esc(a.id)}"><span>${esc(a.title)} · ${esc(levels[a.level]?.[0] || "Practice")}</span><small>${a.answers.length} / ${a.deck.length} answered</small></a>`).join("")}</details>` : ""}
    <section class="spotlight" aria-labelledby="expression-title">
      <div class="quote-stamp" aria-hidden="true">“</div>
      <div class="spotlight-copy"><p class="eyebrow">Expression of the day</p><h2 id="expression-title">${esc(featured.term)}</h2><p>${esc(featured.meaning)}${korean(featured.ko.meaning)}</p><p class="example">“${esc(featured.example)}”${korean(featured.ko.example)}</p></div>
      <div class="spotlight-tools">${listenControl(featured)}${saveControl(featured)}</div></section>`;
}

function phrasebookPage() {
  const counts = {"":questions.length,bookmarks:getSaved().length,mistakes:getMistakes().size,...flashCounts()};
  return `${pageHeading(bilingual("Phrasebook","표현집"),bilingual("Browse the library, revisit mistakes, or quiz yourself on your bookmarks.","단어를 찾고, 오답이나 북마크한 표현으로 퀴즈를 풀어 보세요."))}
    <div class="collection-chips chips" role="group" aria-label="Phrase collections">${chips("library","sources",counts)}</div>
    <div class="library-tools"><label class="search-field">${icon("search",19)}<input id="phrase-search" type="search" autocomplete="off" value="${esc(library.search)}" placeholder="${bilingual("Search English or 한국어","영어 또는 한국어로 검색")}" aria-label="${bilingual("Search English or Korean","영어 또는 한국어로 검색")}"></label>
      <div class="library-filters">${["levels","topics","skills","frequencies"].map(key => configPicker("library",key)).join("")}</div></div>
    ${prefs.library.sources.includes("mistakes") ? `<div class="notebook-filter">${configPicker("library","status")}<span>${bilingual("A later correct answer moves an entry to reviewed.","다시 맞힌 항목도 기록에 남아요.")}</span></div>` : ""}
    <div id="library-content"></div>`;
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
  const matches = matchingEntries(prefs.library,sortedEntries,false).filter(q => !query || searchIndex.get(q.id).text.includes(query));
  if (!query) {
    if (prefs.library.sources.join() === "mistakes") {
      const records = getMistakes();
      matches.sort((a,b) => {
        const left = records.get(a.id), right = records.get(b.id);
        return Number(right.status === "pending") - Number(left.status === "pending") || right.time - left.time;
      });
    }
    return matches;
  }
  function rank(q) {
    const {term,headword,termKo,definition} = searchIndex.get(q.id);
    if (term === query || headword === query || termKo === query) return 0;
    if (term.startsWith(query) || headword.startsWith(query) || termKo.startsWith(query)) return 1;
    if (term.includes(query) || definition.includes(query)) return 2;
    return 3;
  }
  return matches.sort((a,b) => rank(a) - rank(b));
}
function mistakeDetails(q) {
  if (!prefs.library.sources.includes("mistakes")) return "";
  const record = getMistakes().get(q.id);
  if (!record) return "";
  const last = questionFor(record.item);
  const typed = record.item.form === "recall";
  const chosen = typed ? record.written || "Skipped" : last.options[record.answer];
  const date = record.time > 0 ? shortDate.format(new Date(record.time)) : "";
  return `<details class="mistake-detail"><summary>${icon(record.status === "pending" ? "retry" : "check",15)}
    <strong>${record.status === "pending" ? bilingual("To review","복습할 항목") : bilingual("Reviewed","다시 맞힘")}</strong><span>Missed ${record.count}×${date ? " · " + esc(date) : ""}</span></summary>
    <div class="mistake-body"><p class="past-prompt">${esc(last.scene)}</p><p>${esc(last.ask)}</p>
    <p class="answer-detail"><span>${bilingual("Your answer","내가 고른 답")}</span>${esc(chosen)}${typed ? "" : korean(last.ko.options[record.answer])}</p>
    ${modelAnswer(last)}<button class="button subtle small" type="button" data-act="retry-one" data-id="${q.id}">${icon("retry",14)}${bilingual("Retry this question","이 문제 다시 풀기")}</button></div></details>`;
}
function libraryContent() {
  const target = document.querySelector("#library-content");
  if (!target) return;
  const matches = libraryMatches(), visible = matches.slice(0,library.limit);
  const eligible = matchingEntries(prefs.library,matches).length;
  const draft = findAttempt("collection",libraryKey()), count = setSize(prefs.library.length,eligible);
  const bar = `<div class="library-bar"><p class="library-count" role="status">${matchingCount(matches.length)}${eligible < matches.length ? " · " + number.format(eligible) + " available in these styles" : ""}</p><div class="library-quiz-actions">${configPicker("library","forms")}${configPicker("library","length")}<button type="button" class="button subtle small" data-act="start-cards" data-area="library" ${!matches.length ? "disabled" : ""}>${icon("cards",16)}${bilingual("Flashcards","플래시카드")}</button><button type="button" class="button primary small" data-act="start" data-kind="collection" ${!count && !draft ? "disabled" : ""}>${icon("play",13)}${draft ? bilingual("Resume this quiz","퀴즈 이어 풀기") : bilingual("Quiz these entries","이 항목으로 퀴즈")} · ${number.format(draft?.deck.length || count)}</button></div></div>`;
  if (!matches.length) {
    const source = prefs.library.sources.join();
    const emptySaved = source === "bookmarks" && !getSaved().length;
    const emptyMissed = source === "mistakes" && !getMistakes().size;
    target.innerHTML = bar + `<div class="empty"><span class="empty-icon">${icon(emptySaved ? "bookmark" : emptyMissed ? "retry" : "search",26)}</span>
      <h2>${emptySaved ? "Your bookmarks go here" : emptyMissed ? "Your mistake notebook is empty" : "No matching entries"}</h2>
      <p>${emptySaved ? "Bookmark a word in the library or during a quiz to practice it later." : emptyMissed ? "After you check an incorrect answer, you can find the original question and your answer here." : "Try another word or change your filters."}</p>
      ${emptyMissed ? '<a class="button subtle" href="#practice">Go to practice</a>' : '<button class="button subtle" type="button" data-act="clear-search">Browse all entries</button>'}</div>`;
    return;
  }
  target.innerHTML = bar + `
    <div class="phrase-grid">${visible.map(q => `<article class="phrase-card ${q.mode}">
      <div class="phrase-top"><span class="type-label"><span></span>${modes[q.mode].title}</span>${saveControl(q,true)}</div>
      <h2>${esc(q.term)}${korean(q.ko.term)}</h2><div class="entry-meta">${esc(bilingual(...levels[q.level]))} <i>·</i> ${esc(bilingual(...topics[q.topic].slice(0,2)))} ${frequencyTag(q)}</div>
      <p>${esc(q.meaning)}${q.ko.meaning !== q.ko.term ? korean(q.ko.meaning) : ""}</p><div class="phrase-example"><p class="example">“${esc(q.example)}”${korean(q.ko.example)}</p>${listenControl(q)}</div>
      ${getCardRatings().has(q.id) ? `<p class="entry-review">${icon("cards",14)}${esc(cardStatus(getCardRatings().get(q.id)))}</p>` : ""}${mistakeDetails(q)}${q.samples?.[1] ? `<details class="usage-details"><summary>Another example${q.usage ? " & usage note" : ""}</summary><div class="phrase-example"><p class="example">“${esc(q.samples[1].example)}”${korean(q.samples[1].translation)}</p>${listenControl(q,1)}</div>${q.usage ? `<p class="usage-note">${esc(q.usage)}${korean(q.ko.usage)}</p>` : ""}</details>` : ""}
    </article>`).join("")}</div>${matches.length > visible.length ? `<div class="more"><button class="button subtle" type="button" data-act="more">Show more entries</button></div>` : ""}`;
}

function cardsPage() {
  const counts = {"":questions.length,bookmarks:getSaved().length,mistakes:getMistakes().size,...flashCounts()};
  const config = prefs.cards;
  const pool = matchingEntries(config,questions,false), count = setSize(config.length,pool.length);
  const paused = pausedCards();
  return `${pageHeading(bilingual("Flashcards","플래시카드"),bilingual("Recall the word, turn the card over, then choose what to study again.","뜻을 떠올리고 카드를 뒤집은 뒤, 다시 볼 단어를 고르세요."))}
    <section class="card-builder"><header><span class="card-mark">${icon("cards",29)}</span><h2>${bilingual("Build a card deck","카드 세트 만들기")}</h2></header>
      <fieldset class="skill-select"><legend>${bilingual("Study from","학습할 항목")}</legend><div class="chips">${chips("cards","sources",counts)}</div></fieldset>
      <div class="builder-fields">${["levels","skills","topics","frequencies","fronts"].map(f => configPicker("cards",f)).join("")}${config.sources.includes("mistakes") ? configPicker("cards","status") : ""}</div>
      <div class="builder-footer"><div class="set-size">${configPicker("cards","length")}<span class="match-count">${matchingCount(pool.length)}</span></div>
        <button class="button primary" type="button" data-act="start-cards" data-area="cards" ${count ? "" : "disabled"}>${icon("play",16)}${bilingual("Study " + number.format(count) + (count === 1 ? " card" : " cards"),"카드 " + number.format(count) + "장 학습")}</button></div>
      ${!count ? `<p class="card-help">${config.sources.includes("learning") || config.sources.includes("due") ? "No cards to review in this selection. Choose All entries to study new cards." : "Try another source or change your filters."}</p>` : ""}
    </section>
    <details class="review-timing"><summary>${bilingual("When will my cards come back?","언제 다시 복습하나요?")}</summary><p>${bilingual("Study again puts a card first in your next deck. Know it schedules the next review in 1, 3, 7, 14, 30, then 60 days as you remember it on different days.","‘다시 볼래요’를 고르면 다음 세트에서 먼저 나와요. 다른 날에도 계속 ‘알아요’를 고르면 복습 간격이 1일, 3일, 7일, 14일, 30일, 60일로 늘어나요.")}</p></details>
    ${paused.length ? `<section class="recent"><h2 class="section-title">Paused decks</h2><div class="history-list">${paused.map(s => `<a class="history-row" href="#cards/${esc(s.id)}"><span class="history-mark">${icon("cards",20)}</span><span><strong>${esc(byId[s.cards[s.ratings.length]].term)}</strong><small>Next card · ${shortDate.format(new Date(s.started))}</small></span><b>${s.ratings.length} / ${number.format(s.cards.length)}</b></a>`).join("")}</div></section>` : ""}`;
}
function cardSession(s) {
  const index = s.ratings.length;
  if (s.finished) {
    const again = s.ratings.filter(t => t < 0).length;
    const remaining = s.cards.filter((id,i) => s.ratings[i] < 0 && getCardRatings().get(id)?.state === "learning").length;
    return `<div class="study-shell"><span class="eyebrow">${icon("cards",18)}Flashcards</span><h1 class="study-title">${bilingual("Deck complete","카드 학습 완료")}</h1>
      <div class="flash-result"><div><span>${bilingual("Know it","알아요")}</span><strong>${number.format(index - again)}</strong></div><div><span>${bilingual("Study again","다시 볼래요")}</span><strong>${number.format(again)}</strong></div></div>
      <div class="result-actions">${remaining ? `<button type="button" class="button primary" data-act="repeat-cards" data-id="${s.id}">${icon("retry",16)}${bilingual(remaining === 1 ? "Review this card" : "Review these " + number.format(remaining) + " cards","다시 볼 카드 " + number.format(remaining) + "장 복습")}</button>` : ""}
        <a class="button subtle" href="#cards">${bilingual("Back to flashcards","카드 목록으로")}</a><a class="button subtle" href="#phrasebook/learning">${bilingual("View words to study again","다시 볼 단어 모아보기")}</a></div></div>`;
  }
  const q = byId[s.cards[index]];
  const fromKorean = s.fronts[index % s.fronts.length] === "ko-en";
  const front = fromKorean ? q.ko.term : q.term, back = fromKorean ? q.term : q.ko.term;
  const promptLanguage = fromKorean ? "한국어" : "English", answerLanguage = fromKorean ? "English" : "한국어";
  const reviewDate = getCardRatings().get(q.id);
  const tools = canSpeak && (s.revealed || !fromKorean) ? `<button type="button" class="round-button" data-act="pronounce" data-id="${q.id}" aria-label="Listen to the English term" title="Listen to the English term">${icon("audio",19)}</button>` : "";
  return `<div class="study-shell flash-shell" data-cardset="${s.id}" data-index="${index}">
    <div class="study-top"><span class="eyebrow">${icon("cards",18)}${bilingual("Flashcards","플래시카드")}</span><a href="#cards" class="pause-link">${icon("pause",15)}${bilingual("Pause deck","잠시 멈추기")}</a></div>
    <h1 class="study-title">${bilingual("Card practice","카드 학습")}</h1>
    <div class="question-position"><span>Card <b>${index + 1}</b> of ${number.format(s.cards.length)}</span><span>${esc(bilingual(...levels[q.level]))} · ${esc(bilingual(...topics[q.topic].slice(0,2)))}</span></div>
    <progress class="long-progress" value="${index}" max="${s.cards.length}" aria-label="Flashcard progress"></progress>
    <section class="study-card ${s.revealed ? "revealed" : ""}" aria-label="Flashcard"><div class="card-top"><span class="type-label ${q.mode}"><span></span>${modes[q.mode].title}</span>${frequencyTag(q)}${saveControl(q,true,!s.revealed)}</div>
      <div class="flash-word"><span class="eyebrow">${promptLanguage}</span><h2 lang="${fromKorean ? "ko" : "en"}">${esc(front)}</h2>${tools}</div>
      ${s.revealed ? `<div class="card-answer" aria-live="polite"><span class="eyebrow">${answerLanguage}</span><h3 lang="${fromKorean ? "en" : "ko"}">${esc(back)}</h3><p>${esc(q.meaning)}${q.ko.meaning !== q.ko.term ? korean(q.ko.meaning) : ""}</p>
        <div class="phrase-example"><p class="example">“${esc(q.example)}”${korean(q.ko.example)}</p>${listenControl(q)}</div></div>` : ""}
      <div class="turn-card"><button type="button" class="button subtle" data-act="flip">${icon("retry",16)}${s.revealed ? bilingual("Show front","앞면 보기") : bilingual("Show answer","정답 보기")}</button></div>
    </section><div class="card-ratings"><button type="button" class="rate-again" data-act="rate" data-value="learning">${icon("retry",17)}${bilingual("Study again","다시 볼래요")}</button><button type="button" class="rate-known" data-act="rate" data-value="known">${icon("check",17)}${bilingual("Know it","알아요")}</button></div>
    <div class="card-foot"><span>${reviewDate ? esc(cardStatus(reviewDate)) : bilingual("New card","새 카드")}</span><span class="keyboard-note">Space to flip · ← Study again · → Know it</span></div></div>`;
}
function dayOffset(offset) { return new Date(Date.parse(dateKey() + "T12:00:00+09:00") + offset * 86400000); }

function kindLabel(kind) {
  return ({daily:"Daily mix", mix:"Mixed practice", collection:"Phrasebook practice", review:"Mistake review", saved:"Bookmarks", mistake:"Mistake review"})[kind] || modes[kind]?.title || "Practice";
}

function progressPage() {
  const records = history();
  const total = records.reduce((n, a) => n + a.answers.length, 0);
  const correct = records.reduce((n, a) => n + score(a), 0);
  const streak = currentStreak(records);
  const cardDays = flashActivity(), cardCounts = flashCounts();
  const week = Array.from({length:7}, (_, i) => {
    const date = dayOffset(i - 6);
    const key = dateKey(date);
    const count = records.filter(a => a.completedDay === key).reduce((n,a) => n + a.answers.length,cardDays.get(dayNumber(key)) || 0);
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
  return `${pageHeading(bilingual("Your progress","학습 기록"),bilingual("Quiz and flashcard activity saved in this browser.","이 브라우저에 저장된 퀴즈와 플래시카드 학습 기록이에요."))}
    <div class="stats-grid">
      <div class="stat"><span>${icon("list",19)}Quizzes completed</span><strong>${records.length}</strong></div>
      <div class="stat"><span>${icon("check",19)}Answer accuracy</span><strong>${total ? Math.round(correct / total * 100) + "%" : "—"}</strong><small>${correct} of ${total} correct</small></div>
      <div class="stat"><span>${icon("flame",19)}Current streak</span><strong>${streak} <small>${streak === 1 ? "day" : "days"}</small></strong></div>
    </div>
    ${reviewLinks()}
    <section class="card-progress"><h2 class="section-title">Flashcard review</h2><div class="pile-links">${[["learning","Study again"],["due","Due now"],["known","Known"]].map(([id,label]) => `<a href="#cards/${id}"><span>${bilingual(label,filterTables.sources[id][1])}</span><strong>${number.format(cardCounts[id])}</strong></a>`).join("")}</div></section>
    <div class="progress-grid">
      <section class="panel"><h2>Last 7 days</h2><p class="panel-caption">Completed quiz answers and flashcards studied</p>
        <div class="week-chart">${week.map((d,i) => `<div class="day-bar ${i === 6 ? "is-today" : ""}" aria-label="${dateFormat.format(d.date)}: ${d.count} items studied"><span>${d.count}</span><div class="bar-space"><i style="height:${Math.max(2, d.count / max * 100)}%;opacity:${d.count ? "1" : ".22"}"></i></div><small>${d.date.toLocaleDateString("en-US",{weekday:"short",timeZone:"Asia/Seoul"})}</small></div>`).join("")}</div>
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
    return `<p class="answer-detail"><span>${bilingual("Matching pair","같은 뜻의 표현")}</span><strong lang="en">${esc(q.term)}</strong><strong lang="ko">${esc(q.ko.term)}</strong></p>`;
  }
  return `<p class="answer-detail"><span>${q.form === "recall" ? bilingual("Target wording","목표 표현") : bilingual("Best answer","정답")}</span><strong>${esc(q.options[0])}</strong>${korean(q.ko.options[0])}</p>`;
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
  const pauseTarget = a.kind === "review" && a.sourceId ? "#results/" + esc(a.sourceId) : a.kind === "mistake" ? "#phrasebook/mistakes" : ["saved","collection"].includes(a.kind) ? "#phrasebook" : "#practice";
  const segments = a.deck.length <= 24 ? `<div class="segments" aria-hidden="true">${a.deck.map((_,i) => `<i class="${i < a.index || (i === a.index && answered) ? "done" : i === a.index ? "current" : ""}"></i>`).join("")}</div>` : `<progress class="long-progress" value="${a.index + Number(answered)}" max="${a.deck.length}" aria-label="Quiz progress"></progress>`;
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
    <h3>${icon(correct ? "check" : "book",19)}${correct ? bilingual("That’s right.","맞았어요.") : typed ? bilingual("Compare your wording","표현을 비교해 보세요") : bilingual("A closer look","정답을 확인해 보세요")}</h3>
    ${!correct || typed || Object.hasOwn(wordFormats,q.form) ? modelAnswer(q) : ""}${reasoning(q,current,selection)}
    ${!correct ? `<a class="notebook-link" href="#phrasebook/mistakes">${bilingual("Open mistake notebook","오답노트 열기")}</a>` : ""}<div class="feedback-example">${exampleTools(q,current)}</div></div>` : "";
  return `<div class="study-shell" data-session="${esc(a.id)}" data-index="${a.index}">
    <div class="study-top"><span class="eyebrow">${icon(a.kind === "daily" ? "sun" : "book",17)}${kindLabel(a.kind)}</span><a class="pause-link" href="${pauseTarget}">${icon("pause",15)}Pause session</a></div>
    <h1 class="study-title">${esc(a.title)}</h1><p class="study-meta">${esc(bilingual(...levels[q.level]))} · ${esc(bilingual(...topics[q.topic].slice(0,2)))}</p>
    <div class="question-position"><span>Question <b>${a.index + 1}</b> of ${number.format(a.deck.length)}</span><div class="question-tools"><span class="type-label ${q.mode}"><span></span>${modes[q.mode].title}</span>${saveControl(q,true,!answered)}</div></div>
    ${segments}
    <section class="question-panel"><div class="situation"><span class="eyebrow">${Object.hasOwn(wordFormats,q.form) ? (q.form === "ko-en" ? "한국어" : "English") : formats[q.form]?.[0] || "The situation"}</span>${sceneText(q,current)}
      ${q.hint ? `<div class="meaning-cue"><strong>Meaning</strong> ${esc(q.hint)}${korean(q.ko.hint)}</div>` : ""}</div>
      <fieldset class="answer-set"><legend>${esc(q.ask)}${korean(q.ko.ask)}</legend>${typed ? written : `<div class="options">${options}</div>`}</fieldset>
      ${feedback}<div class="quiz-actions">${typed && !answered ? `<button type="button" class="text-button" data-act="skip">Show target answer</button>` : `<span class="keyboard-note">${answered ? "" : "Use A–D to choose an answer."}</span>`}
        <button class="button primary" id="quiz-action" type="button" data-act="${answered ? "next" : "check"}" ${!answered && (typed ? !(a.draft || "").trim() : selection === null) ? "disabled" : ""}>${answered ? a.index + 1 === a.deck.length ? bilingual("See results","결과 보기") : bilingual("Next question","다음 문제") : bilingual("Check answer","정답 확인")}</button></div>
    </section></div>`;
}

function resultsPage(a) {
  const correct = score(a);
  const missed = a.deck.length - correct;
  if (reviewView.id !== a.id) reviewView = {id:a.id,limit:24};
  const review = a.deck.slice(0,reviewView.limit).map((item,i) => {
    const q = questionFor(item);
    const answer = a.answers[i];
    const userAnswer = item.form === "recall" ? a.written?.[i] || "Skipped" : q.options[answer];
    return `<details class="review-row" ${answer !== 0 ? "open" : ""}><summary><span class="outcome ${answer === 0 ? "positive" : "negative"}">${icon(answer === 0 ? "check" : "retry",16)}</span><span>${esc(q.term)}</span><span class="sr">${answer === 0 ? "Correct" : "Missed"}</span>${icon("chevron",17)}</summary>
      <div class="review-body"><div class="review-scene">${sceneText(q,item)}</div>${q.hint ? `<p>${esc(q.hint)}${korean(q.ko.hint)}</p>` : ""}<p><strong>${esc(q.ask)}</strong>${korean(q.ko.ask)}</p>
      ${answer !== 0 ? `<p class="answer-detail"><span>Your answer</span>${esc(userAnswer)}${item.form === "recall" ? "" : korean(q.ko.options[answer])}</p>` : ""}${modelAnswer(q)}${reasoning(q,item,answer)}${exampleTools(q,item)}</div></details>`;
  }).join("");
  return `<div class="study-shell" data-result="${esc(a.id)}"><span class="eyebrow">${icon("check",17)} Session complete</span><h1 class="study-title">${esc(a.title)}</h1>
    <section class="result-card"><div class="score-ring ${a.deck.length > 99 ? "large-score" : ""}" style="--percent:${correct / a.deck.length * 100}%"><span><b>${correct}</b> / ${a.deck.length}</span></div>
    <div><h2>${correct === a.deck.length ? "A perfect round." : correct === 0 ? "Time for a second look." : "Practice complete."}</h2><p>${missed ? `Review the reasoning behind ${missed === 1 ? "the question" : "the " + missed + " questions"} you missed.` : "Revisit the explanations below and save the phrases you’d like to use."}</p></div></section>
    <div class="result-actions">${missed ? `<button type="button" class="button primary" data-act="retry" data-id="${esc(a.id)}">${icon("retry",16)}${findAttempt("review",a.id) ? "Resume review" : "Retry missed (" + missed + ")"} </button><a class="button subtle" href="#phrasebook/mistakes">Mistake notebook</a>` : ""}<a href="#practice" class="button ${missed ? "subtle" : "primary"}">Back to practice</a></div>
    <section><h2 class="section-title">Answer review</h2><div class="review-list">${review}</div>${a.deck.length > reviewView.limit ? '<div class="more"><button class="button subtle small" data-act="more-answers" type="button">Show more answers</button></div>' : ""}</section></div>`;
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
  if (route === "cards" && id) {
    const deck = getFlashSet(id);
    if (deck) { html = cardSession(deck); title = "Card practice"; }
  }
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
    else if (section === "cards") { html = cardsPage(); title = "Flashcards"; }
    else if (section === "progress") { html = progressPage(); title = "Your progress"; }
    else { section = "practice"; html = practicePage(); title = "Practice studio"; }
  }
  document.title = "Parlance · " + title;
  nav.innerHTML = sections.map(([key, label, symbol]) => `<a href="#${key}" ${section === key ? 'aria-current="page"' : ""}>${icon(symbol,17)}<span>${bilingual(label,({practice:"연습",phrasebook:"표현집",cards:"플래시카드",progress:"학습 기록"})[key])}</span></a>`).join("");
  const streak = currentStreak();
  const streakLink = document.querySelector("#streak");
  streakLink.innerHTML = `${icon("flame",18)}<span>${streak}<span class="streak-suffix"> day streak</span></span>`;
  streakLink.setAttribute("aria-label", `${streak} day streak. View progress.`);
  main.innerHTML = (!storageAvailable() ? '<p class="storage-note" role="status">Browser storage is unavailable or full. New progress is kept for this visit.</p>' : "") + html;
  if (section === "phrasebook") libraryContent();
  if (focus) {
    main.focus({preventScroll:true});
    window.scrollTo(0, 0);
  }
}

function openOptions(button) {
  const {area,field} = button.dataset;
  const current = prefs[area][field];
  editing = {area,field,opener:button.id};
  const heading = filterTitle(area,field);
  let body;
  if (field === "length") {
    const all = current === "all";
    body = `<label class="number-label" for="custom-count">${bilingual("Number of questions","문제 수 직접 입력")}</label>
      <input type="number" class="number-input" id="custom-count" min="1" max="${questions.length}" step="1" inputmode="numeric" value="${all ? "" : current}" ${all ? "disabled" : "required"}>
      <div class="length-presets" role="group" aria-label="Question count presets">${lengthPresets.map(n => `<button class="choice-chip" data-act="preset" data-value="${n}" type="button" aria-pressed="${current === n}">${n}</button>`).join("")}</div>
      <label class="dialog-option all-length"><input type="checkbox" id="all-length" ${all ? "checked" : ""}>${bilingual("All matching entries","조건에 맞는 전체 항목")}</label>
      <p class="dialog-help">${bilingual("Each matching entry appears once per round.","한 세트에서 같은 항목은 한 번만 나와요.")}</p>`;
  } else {
    const allowed = optionsFor(area,field);
    const both = field === "forms";
    body = `<p class="dialog-help">${bilingual("Choose one or more.","여러 개를 고를 수 있어요.")}</p>${field === "frequencies" ? frequencyHelp() : ""}
      <div class="dialog-shortcuts"><button type="button" class="choice-chip" data-act="all-options" aria-pressed="${!current.length}">${esc(allLabel(field))}</button>
      ${both ? `<button type="button" class="choice-chip" data-act="translation-pair" aria-pressed="${current.join("+") === "en-ko+ko-en"}">${bilingual("Both directions","양방향 번역")}</button>` : ""}</div>
      <div class="option-list ${allowed.length > 10 ? "many-options" : ""}">${allowed.map(id => `<label class="dialog-option"><input type="checkbox" name="option" value="${esc(id)}" ${current.includes(id) ? "checked" : ""}>${esc(bilingual(...filterTables[field][id].slice(0,2)))}</label>`).join("")}</div>`;
  }
  dialog.innerHTML = `<form class="options-form"><header><h2 id="dialog-title">${esc(heading)}</h2><button type="button" class="round-button" data-act="cancel-options" aria-label="${bilingual("Close settings","설정 닫기")}">${icon("cross",16)}</button></header>
    <div class="dialog-body">${body}</div><footer><button type="button" class="button subtle small" data-act="cancel-options">${bilingual("Cancel","취소")}</button><button type="submit" class="button primary small">${bilingual("Apply","적용")}</button></footer></form>`;
  dialog.showModal();
  if (field === "length" && current !== "all") dialog.querySelector("#custom-count").focus();
  else (dialog.querySelector('[aria-pressed="true"]') || dialog.querySelector("input:checked") || dialog.querySelector("input"))?.focus();
}
function dialogValues() { return [...dialog.querySelectorAll('input[name="option"]:checked')].map(el => el.value); }
function updateDialog() {
  if (!editing) return;
  if (editing.field === "length") {
    const input = dialog.querySelector("#custom-count"), all = dialog.querySelector("#all-length").checked;
    input.disabled = all;
    input.required = !all;
    dialog.querySelectorAll('[data-act="preset"]').forEach(b => b.setAttribute("aria-pressed",String(!all && b.dataset.value === input.value)));
  } else {
    const selected = dialogValues();
    dialog.querySelector('[data-act="all-options"]').setAttribute("aria-pressed",String(!selected.length));
    dialog.querySelector('[data-act="translation-pair"]')?.setAttribute("aria-pressed",String(selected.join("+") === "en-ko+ko-en"));
  }
}
dialog.addEventListener("input",updateDialog);
dialog.addEventListener("submit",event => {
  event.preventDefault();
  if (!editing) return;
  const {area,field,opener} = editing;
  const value = field !== "length" ? dialogValues() : dialog.querySelector("#all-length").checked ? "all" : dialog.querySelector("#custom-count").valueAsNumber;
  setOptions(area,{[field]:value});
  if (area === "library") library.limit = 12;
  dialog.close(); render();
  document.getElementById(opener)?.focus({preventScroll:true});
});
dialog.addEventListener("close",() => { if (!dialog.open) editing = null; });
dialog.addEventListener("click",event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
function applyLibraryRoute() {
  const [route,source] = location.hash.slice(1).split("/");
  if (route === "cards" && optionsFor("cards","sources").includes(source)) {
    setOptions("cards",{sources:[source],levels:[],topics:[],skills:[],frequencies:[],status:[]});
    window.history.replaceState(null,"","#cards"); return;
  }
  if (route !== "phrasebook" || !optionsFor("library","sources").includes(source)) return;
  library.search = ""; library.limit = 12;
  setOptions("library",{sources:[source],levels:[],topics:[],skills:[],frequencies:[],status:[]});
  window.history.replaceState(null,"","#phrasebook");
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
    const keepFocus = main.querySelector(`.save-control[data-id="${id}"]`) || main.querySelector("#library-sources-bookmarks");
    keepFocus?.focus({preventScroll:true});
  } else {
    main.querySelectorAll(`.save-control[data-id="${id}"]`).forEach(b => { b.outerHTML = saveControl(q,b.classList.contains("round-button"),b.dataset.concealed === "true"); });
    main.querySelector(`.save-control${compact ? ".round-button" : ""}[data-id="${id}"]`)?.focus({preventScroll:true});
  }
  announce(saved ? bilingual("Added to bookmarks","북마크에 추가했어요") : bilingual("Bookmark removed","북마크를 해제했어요"));
}

function speak(id,sample,termOnly = false) {
  if (!canSpeak || !byId[id]) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(termOnly ? byId[id].term : inContext(byId[id],sample).example);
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
  const {act,id,kind,area,field,value} = button.dataset;
  if (act === "edit-options") { openOptions(button); return; }
  if (act === "cancel-options") { dialog.close(); return; }
  if (act === "all-options" || act === "translation-pair") {
    for (const input of dialog.querySelectorAll('input[name="option"]')) input.checked = act === "translation-pair" && isTranslation(input.value);
    updateDialog(); return;
  }
  if (act === "preset") {
    dialog.querySelector("#all-length").checked = false;
    dialog.querySelector("#custom-count").value = value;
    updateDialog(); return;
  }
  if (act === "chip") {
    setOptions(area,{[field]:toggled(area,field,prefs[area][field],value)});
    if (area === "library") library.limit = 12;
    render(); document.getElementById(button.id)?.focus({preventScroll:true}); return;
  }
  if (act === "korean") {
    const opened = [...main.querySelectorAll("details")].map((d,i)=>d.open ? i : -1).filter(i=>i>=0);
    setPreference("korean",!prefs.korean); render();
    const details = main.querySelectorAll("details");
    opened.forEach(i=>{ if (details[i]) details[i].open = true; });
    button.focus({preventScroll:true});
  }
  if (act === "start") start(kind);
  if (act === "start-cards" || act === "repeat-cards") {
    const s = startCards(area || "cards",area === "library" ? libraryMatches() : undefined,area === "library" ? libraryKey() : "",act === "repeat-cards" ? id : undefined);
    if (s) go("#cards/" + s.id);
  }
  if (act === "flip" || act === "rate") {
    const shell = button.closest("[data-cardset]");
    if (!shell) return;
    const index = Number(shell.dataset.index);
    const s = act === "flip" ? flipCard(shell.dataset.cardset,index) : rateCard(shell.dataset.cardset,index,value === "known");
    if (activeSpeech) speechSynthesis.cancel();
    if (s) { render(act === "rate"); main.querySelector('[data-act="flip"]')?.focus({preventScroll:true}); }
  }
  if (act === "pronounce") speak(id,0,true);
  if (act === "save") refreshSaved(id);
  if (act === "listen") speak(id,Number(button.dataset.sample) || 0);
  if (act === "clear-search") {
    library.search = ""; library.limit = 12;
    setOptions("library",{levels:[],topics:[],skills:[],frequencies:[],sources:[],status:[]});
    render(); main.querySelector("#phrase-search")?.focus();
  }
  if (act === "retry-one") {
    const a = findAttempt("mistake",id) || newAttempt("mistake",id);
    if (a) go("#study/" + a.id);
  }
  if (act === "more-answers") {
    const index = reviewView.limit;
    reviewView.limit += 24; render();
    main.querySelectorAll(".review-row summary")[index]?.focus({preventScroll:true});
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
});
document.addEventListener("keydown", event => {
  if (dialog.open || event.altKey || event.ctrlKey || event.metaKey || event.isComposing || event.repeat) return;
  if (main.querySelector("[data-cardset]") && !event.target.matches("input,select,textarea")) {
    const action = {"ArrowLeft":'[data-value="learning"]',"ArrowRight":'[data-value="known"]'," ":'[data-act="flip"]'}[event.key];
    if (action && (event.key !== " " || !event.target.closest('button,a') || event.target.dataset.act === "flip")) {
      event.preventDefault(); main.querySelector(action)?.click(); return;
    }
  }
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
  if (dialog.open) dialog.close();
  applyLibraryRoute(); render(true);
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
applyLibraryRoute(); render();
checkDay();
