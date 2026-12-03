import {familiarMeaning,needsContext} from "./word-senses.mjs?v=25";
import {labViews,shadowPlayback} from "./lab-ui.mjs?v=25";
import {labels as labLabels} from "./lab.mjs?v=25";
import {coachViews} from "./coach.mjs?v=23";
import { byId, canonicalId, conversationGoals, conversationSets, hasDialoguePair, entryTypes, formats, frequencies, isListening, isTranslation, latestTopics, listeningFormats, levels, modes, normalize, questions, searchKey, situationDecks, situations, skillKorean, tones, topics, wordFormats } from "./catalog.mjs?v=25";
import { inContext, questionFor } from "./exercises.mjs?v=25";
import { createPhrasebookOrder } from "./phrasebook-order.mjs?v=25";
import { newId } from "./profile-store.mjs?v=23";
import {
  activityFor, advance, checkAnswer, collectionKinds, completedCardSets, currentStreak, dailyExpression, dailyTheme, dateKey, findAttempt,
  attempts, dailySelection, dayNumber, flashActivity, flashCounts, flipCard, getAttempt, getCardRatings, getFlashSet, getMistakes, getReviewPlan, getSaved, getStudyList,
  history, isSaved, lengthPresets, matchingEntries, pausedCards, rateCard, startCards,
  newAttempt, optionsFor, phraseCollections, preferences, rateSentence, revealSentence, setActivity, setOptions, setSize,
  score, selectAnswer, setListeningAccess, setPreference, setReviewSettings, setSkillTarget, setWeeklyGoal, setDialogueCue, showDialogueCue, storageAvailable, toggleSaved, toggleStudyList, typeAnswer
} from "./study.mjs?v=25";
import { icon } from "./icons.mjs?v=15";
import { createAccount } from "./cloud.mjs?v=23";
import { profile, flashSets, setWeeklyScore } from "./study.mjs?v=25";
import { examResult, isAssessment, practiceJourney } from "./journey.mjs?v=25";
import { nextTarget, practiceTrack, recentPractice, skillHistory, skillTracks, speakingFollowup, validTrack } from "./skill-goals.mjs?v=25";
import { retentionViews } from "./retention-ui.mjs?v=25";
import { goalViews } from "./goals-ui.mjs?v=25";
import { journeyViews } from "./journey-ui.mjs?v=25";
import { listeningLessons, listeningStats, recordedAudio } from "./listening-lessons.mjs?v=25";
import { createListeningPlayer } from "./listening-player.mjs?v=9";
import { listeningViews } from "./listening-ui.mjs?v=25";
import {spokenCorpus,spokenCounts} from "./spoken-counts.mjs?v=25";
import {trainingViews} from "./training-ui.mjs?v=25";
import {stages} from "./active.mjs?v=25";
import {storyById,turns} from "./scenes.mjs?v=22";
import {choosePath,noteHint,stageCounts,setTrainingLength} from "./study.mjs?v=25";
import { createRecorder } from "./voice.mjs?v=6";

const main = document.querySelector("#main");
const nav = document.querySelector("#nav");
const notice = document.querySelector("#notice");
const phrasePageSize = 12;
const library = {search:"",limit:phrasePageSize,searchOrder:null,openCards:new Set()};
const narrowPhrasebook = window.matchMedia("(max-width: 820px)");
const phrasebookOrder = createPhrasebookOrder(questions,spokenCounts);
const attestedEntries = questions.reduce((total,q) => total + Number(spokenCounts[q.id] > 0),0);
const dialog = document.querySelector("#option-dialog");
const themeChoice = document.getElementById("theme-choice");
document.getElementById("theme-symbol").innerHTML = ["screen","sun","moon"].map(symbol => `<span class="theme-${symbol}">${icon(symbol,17)}</span>`).join("");
let editing = null;
let reviewView = {id:null,limit:24};
let prefs = preferences();
const letters = ["A", "B", "C", "D"];
function calendar(locale) {
  const format = options => new Intl.DateTimeFormat(locale,{timeZone:"Asia/Seoul",...options});
  return {long:format({weekday:"long",month:"long",day:"numeric"}),short:format({month:"short",day:"numeric"}),weekday:format({weekday:"short"})};
}
const englishDates = calendar("en-US"), koreanDates = calendar("ko-KR");
const dates = () => prefs.korean ? koreanDates : englishDates;
const number = new Intl.NumberFormat("en-US");
const sections = [["practice", "Practice", "practice"], ["phrasebook", "Phrasebook", "book"], ["cards","Flashcards","cards"], ["progress", "Progress", "progress"]];
const player = createListeningPlayer(window,refreshListening);
const canSpeak = player.canSpeak;
const listeningUI = listeningViews({t:bilingual,esc});
let noticeTimer;
let lastDay = dateKey();
const recorder = createRecorder(window,refreshRecorder);

const formatStudyDate = ms => new Intl.DateTimeFormat(bilingual("en-US","ko-KR"),{timeZone:"Asia/Seoul",dateStyle:"medium"}).format(new Date(ms));
const memoryUI = retentionViews({t:bilingual,esc,showKorean:()=>prefs.korean,shortDate:d=>dates().short.format(d),weekday:d=>dates().weekday.format(d)});
const journeyUI = journeyViews({t:bilingual,esc,date:formatStudyDate});
const goalUI = goalViews({t:bilingual,esc,date:formatStudyDate,datetime:ms =>
  new Intl.DateTimeFormat(bilingual("en-US","ko-KR"),{timeZone:"Asia/Seoul",dateStyle:"medium",timeStyle:"short"}).format(new Date(ms))});
const account = createAccount(profile,{onChange:() => {
  if (location.hash === "#account") queueAccountRender();
}});
let accountRenderQueued = false;
function queueAccountRender() {
  if (accountRenderQueued) return;
  accountRenderQueued = true;
  queueMicrotask(() => {
    accountRenderQueued = false;
    if (location.hash !== "#account") return;
    const action = main.contains(document.activeElement) ? document.activeElement.dataset.act : null;
    render();
    if (action) main.querySelector('[data-act="' + action + '"]:not(:disabled)')?.focus({preventScroll:true});
  });
}
function journey() { return practiceJourney(attempts(),flashSets(),dateKey(),dateKey); }
function awardLevel(before) {
  const current = journey();
  if (current.level > before) announce(bilingual("Level up! You reached Level " + current.level + ".", "레벨 업! 레벨 " + current.level + "에 도달했어요."));
}
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function korean(value) {
  return prefs.korean && value ? `<span class="ko-text" lang="ko">${esc(value)}</span>` : "";
}
const coach=coachViews({profile,t:bilingual,esc,ko:korean,render,go,announce});
const lab=labViews({t:bilingual,esc,ko:korean,heading:pageHeading,coach,recorderControls});
const shadow=shadowPlayback(main);
const trainingUI = trainingViews({t:bilingual,esc,heading:pageHeading,picker:configPicker});
const stageSources = obj => Object.fromEntries(Object.entries(obj).map(([key,value]) => ["stage-"+key,value]));
const filterTables = {
  levels, topics, situations, moves:conversationGoals, frequencies, tones, types:Object.fromEntries(Object.entries(entryTypes).map(([id,t]) => [id,t.label])), forms:formats, listening:listeningFormats, fronts:wordFormats,
  examples:{sentence:["Single sentences","예문"],dialogue:["Two-person dialogues","두 사람의 대화"]},
  studyHistory:{unpracticed:["Not practiced yet","아직 연습 안 함"],practiced:["Already practiced","연습한 적 있음"]},
  skills:Object.fromEntries(Object.entries(modes).map(([id,m]) => [id,[m.title,skillKorean[id]]])),
  sources:{...stageSources(stages),"advanced-daily":["New advanced words","새 고급 단어"],"advanced-picks":["Everyday picks","일상 고급 추천"],"real-life-talk":["Everyday English","생활 영어"],"active-words":["Active words & expressions","활용 단어와 표현"],"everyday-speaking":["Everyday speaking","실전 말하기"],"natural-replies":["Natural replies","자연스러운 대답"],"everyday-roleplay":["Advanced roleplays","고급 상황 회화"],"conversation-skills":["Conversation skills","실전 대화"],"everyday-scenes":["Everyday situations","생활 상황"],"advanced-update":["Words & idioms by topic","주제별 단어·숙어 모음"],"new-arrivals":["Conversation word bank","일상 대화 모음"],"this-update":["Everyday word bank","생활 표현 모음"],latest:["All recent additions","최근 추가 전체"],"new-words":["Daily words & idioms","일상 단어·숙어"],essentials:["Everyday essentials","생활 필수 단어·숙어"],recordings:["Recorded dialogues","음원이 있는 대화"],tone:["Tone pairs","말투 비교"],bookmarks:["Bookmarks","북마크"],"study-list":["Study list","학습 목록"],mistakes:["Mistakes","오답노트"],learning:["Study again","다시 볼 단어"],due:["Due now","오늘 복습"],known:["Known","아는 단어"]},
  status:{pending:["To review","복습할 항목"],reviewed:["Answered correctly since","다시 맞힌 항목"]},
  quizHistory:{new:["No quiz result","퀴즈 정오답 기록 없음"],retry:["Last answer missed","마지막에 틀림"],learning:["1–2 correct in a row","연속 정답 1~2회"],familiar:["3+ correct in a row","연속 정답 3회 이상"]}
};
const filterNames = {
  moves:["Conversation goals","대화 목적","All goals"],
  situations:["Everyday situations","생활 상황","All situations"],
  studyHistory:["Practice history","연습 여부","Any practice history"],
  types:["Entry types","학습 항목 유형","All types"], skills:["Skills","영역","All skills"], levels:["Levels","레벨","All levels"], topics:["Topics","주제","All topics"],
  listening:["Listen to","듣기 유형","Words and sentences"],forms:["Question styles","문제 유형","All styles"], sources:["Study from","출제 범위","All entries"],
  status:["Review status","복습 상태","All mistakes"], quizHistory:["Quiz history","퀴즈 풀이 상태","Any quiz history"], length:["Set length","문제 수"],
  tones:["Reply tone","대답의 말투","All tones"], examples:["Example type","예문 형태","All examples"], frequencies:["Usage frequency","사용 빈도","All frequencies"], fronts:["Card front","카드 앞면","Both directions"]
};
function bilingual(en,ko) { return prefs.korean && ko ? ko : en; }
const allKo = {moves:"모든 대화 목적",studyHistory:"연습 여부 전체",situations:"모든 상황",types:"모든 항목 유형",listening:"단어와 문장 모두",tones:"모든 말투",examples:"모든 예문",levels:"모든 레벨",topics:"모든 주제",skills:"모든 유형",forms:"모든 문제 유형",sources:"전체 항목",status:"전체 오답",quizHistory:"모든 풀이 상태",frequencies:"모든 빈도",fronts:"양방향"};
function allLabel(field) { return bilingual(filterNames[field][2],allKo[field]); }
function toneFields(config) {
  return config.tones.length || config.sources.includes("tone") || config.forms?.includes("tone") ? ["tones"] : [];
}
function matchingCount(count) { return bilingual(number.format(count) + " matching " + (count === 1 ? "entry" : "entries"),"조건에 맞는 항목 " + number.format(count) + "개"); }
function filterTitle(area,field) {
  if (area === "daily" && field !== "frequencies") return field === "levels" ? bilingual("Daily levels","오늘의 레벨") : bilingual("Daily quiz directions","출제 방향");
  if (area === "library" && field === "sources") return bilingual("Collections","표현집 모음");
  if (field === "length" && (area === "cards" || activityFor(area) === "cards")) return bilingual("Deck length","카드 수");
  if (field === "length" && activityFor(area) === "speaking") return bilingual("Set length","문장 수");
  if (area === "library" && field === "length") return bilingual("Quiz length","퀴즈 문제 수");
  return bilingual(...filterNames[field].slice(0,2));
}
function selectedValues(area,field) {
  const config = prefs[area];
  if (field === "types" && !config.types.length && config.skills.length) return Object.keys(entryTypes).filter(type => config.skills.includes(entryTypes[type].mode));
  return config[field];
}
function selectedLabel(area,field) {
  const value = selectedValues(area,field);
  if (field === "length") {
    if (value === "all") return bilingual("All matching entries","조건에 맞는 전체 항목");
    const mode = area === "cards" ? "cards" : activityFor(area);
    const unit = mode === "cards" ? ["card","장"] : mode === "speaking" ? ["prompt","문장"] : ["question","문제"];
    return bilingual(number.format(value) + " " + unit[0] + (value === 1 ? "" : "s"),number.format(value) + unit[1]);
  }
  if (!value.length) return allLabel(field);
  if (field === "forms" && value.join("+") === "en-ko+ko-en") return bilingual("Both directions","양방향");
  if (value.length <= 2) return value.map(id => bilingual(...filterTables[field][id].slice(0,2))).join(" + ");
  return bilingual(value.length + " selected",value.length + "개 선택");
}
function configPicker(area,field,compact = false) {
  const title = filterTitle(area,field), value = selectedLabel(area,field);
  const id = area + "-" + field;
  const full = field === "length" ? value : selectedValues(area,field).map(key => bilingual(...filterTables[field][key].slice(0,2))).join(", ") || value;
  return `<div class="config-field ${compact ? "compact-field" : ""}">
    <span class="field-title" id="${id}-label">${esc(title)}</span><button type="button" class="config-picker" id="${id}" title="${esc(full)}" aria-haspopup="dialog" aria-labelledby="${id}-label ${id}-value" data-act="edit-options" data-area="${area}" data-field="${field}"><span id="${id}-value">${esc(value)}</span>${icon("chevron",14)}</button></div>`;
}
function toggled(area,field,values,id) {
  if (!id) return [];
  const next = new Set(values);
  if (next.has(id)) next.delete(id); else next.add(id);
  return optionsFor(area,field).filter(key => next.has(key));
}
function chips(area,field,counts,keys) {
  const value = selectedValues(area,field), table = filterTables[field];
  const all = field === "sources" ? bilingual("All entries","전체") : allLabel(field);
  const choices = (keys || ["",...Object.keys(table)]).map(id => {
    const active = id ? value.includes(id) : !value.length;
    const label = id ? bilingual(...table[id]) : all;
    const symbol = modes[id]?.icon || ({"advanced-daily":"chat","advanced-picks":"spark","real-life-talk":"chat","everyday-speaking":"chat","natural-replies":"chat","everyday-roleplay":"chat","conversation-skills":"chat","everyday-scenes":"spark","new-arrivals":"cards","this-update":"cards",latest:"book","new-words":"cards",essentials:"cards",recordings:"headphones",tone:"chat",bookmarks:"bookmark","study-list":"list",mistakes:"retry",learning:"cards",due:"clock",known:"check"})[id];
    return `<button type="button" class="choice-chip ${esc(id)}" id="${area}-${field}-${id || "all"}" data-act="chip" data-area="${area}" data-field="${field}" data-value="${id}" aria-pressed="${active}">${symbol ? icon(symbol,17) : ""}${esc(label)}${counts ? `<small>${number.format(counts[id])}</small>` : ""}</button>`;
  });
  if (field === "types") choices.splice(1,0,corePreset(value,area));
  return choices.join("");
}
function corePreset(value,area) {
  const active = value.length === 2 && value.includes("word") && value.includes("idiom");
  return `<button type="button" class="choice-chip" data-act="core-types" data-area="${area}" aria-pressed="${active}">${bilingual("Words + idioms","단어 + 숙어")}</button>`;
}
const activities = {
  quiz:{name:["Quiz","퀴즈"],detail:["Test words and meanings","단어와 뜻 맞히기"],icon:"list"},
  cards:{name:["Flashcards","플래시카드"],detail:["Recall, flip, and rate","떠올리고 카드 뒤집기"],icon:"cards"},
  listening:{name:["Listening","듣기"],detail:["Hear English, choose the meaning","영어를 듣고 뜻 고르기"],icon:"headphones"},
  speaking:{name:["Speak & write","말하기·쓰기"],detail:["Make your own English reply","영어로 직접 답하기"],icon:"chat"}
};
function activityPicker(area,compact = false) {
  const active = activityFor(area);
  return `<div class="activity-picker ${compact ? "compact-activities" : ""}" role="group" aria-label="${bilingual("Practice mode","연습 방식")}">${Object.entries(activities).map(([key,option]) =>
    `<button type="button" class="activity-choice mode-${key}" id="${area}-activity-${key}" data-act="activity" data-area="${area}" data-value="${key}" aria-pressed="${active === key}"><span class="activity-icon">${icon(option.icon,compact ? 16 : 23)}</span><span><strong>${bilingual(...option.name)}</strong>${compact ? "" : `<small>${bilingual(...option.detail)}</small>`}</span>${compact ? "" : `<span class="activity-indicator">${active === key ? icon("check",12) : ""}</span>`}</button>`
  ).join("")}</div>`;
}
function modeStart(area,available) {
  const mode = activityFor(area), isLibrary = area === "library";
  const kind = mode === "listening" ? (isLibrary ? "listening-collection" : "listening") : mode === "speaking" ? (isLibrary ? "speaking-collection" : "speaking") : (isLibrary ? "collection" : "mix");
  const draft = mode !== "cards" && findAttempt(kind,isLibrary ? libraryKey() : undefined);
  const count = draft ? draft.deck.length : setSize(prefs[area].length,available);
  const label = mode === "listening" ? (draft ? bilingual("Resume listening","듣기 이어 하기") : bilingual("Start listening","듣기 시작")) : mode === "cards" ? bilingual("Study cards","카드 학습") : mode === "speaking" ?
    (draft ? bilingual("Resume speaking","말하기 이어 하기") : bilingual("Start speaking","말하기 시작")) :
    (draft ? bilingual("Resume quiz","퀴즈 이어 풀기") : bilingual("Start quiz","퀴즈 시작"));
  return `<button type="button" class="button primary mode-start" data-act="${mode === "cards" ? "start-cards" : "start"}" data-kind="${kind}" data-area="${area}" ${count ? "" : "disabled"}>${icon("play",14)}${label}<span>${number.format(count)}</span></button>`;
}
function dialogueShortcut(area) {
  const on = prefs[area].examples.join() === "dialogue";
  return `<button type="button" id="${area}-dialogues" class="dialogue-shortcut" data-act="dialogues" data-area="${area}" aria-pressed="${on}">${icon("chat",16)}${bilingual("Two-person dialogues","두 사람의 대화")}${on ? icon("check",14) : ""}</button>`;
}
function libraryKey() { return JSON.stringify(normalize(library.search)); }
function restoreLibrarySearch(previousHash) {
  // Reloading a study page loses the in-memory search that identifies its paused round.
  if (location.hash !== "#phrasebook" || library.search) return;
  const [route,id] = previousHash.split("/");
  if (route !== "#study" && route !== "#results") return;
  const attempt = getAttempt(id);
  if (!collectionKinds.includes(attempt?.kind)) return;
  try {
    const query = JSON.parse(attempt.sourceId);
    if (typeof query === "string") library.search = query;
  } catch {
    // Older collections may have a different key format.
  }
}
function frequencyTag(q) {
  const source = q.frequencyRank === undefined ? bilingual("Estimated use of this whole expression","표현 전체의 일상 사용 빈도 추정치")
    : q.frequencyRank ? bilingual("English subtitle word rank " + number.format(q.frequencyRank),"영어 자막 단어 빈도 " + number.format(q.frequencyRank) + "위")
    : bilingual("Outside the first 50,000 English subtitle words","영어 자막 빈도 상위 50,000개 단어 밖");
  return q.frequency ? `<span class="frequency ${q.frequency}" title="${esc(source)}">${esc(bilingual(...frequencies[q.frequency]))}</span>` : "";
}
function observedFrequency(q) {
  const count = spokenCounts[q.id];
  if (!Number.isInteger(count)) return `<span class="observed-count">${bilingual("Count pending","집계 전")}</span>`;
  const value = number.format(count);
  return `<span class="observed-count" data-observed="${count}">${bilingual(value + (count === 1 ? " occurrence" : " occurrences"),"표본에서 " + value + "회")}</span>`;
}
function cardStatus(rating) {
  if (!rating) return "";
  const state = rating.state === "learning" ? bilingual("Study again","다시 볼 단어") : bilingual("Known","아는 단어");
  const due = rating.due <= dayNumber(dateKey()) ? bilingual("Due now","오늘 복습")
    : bilingual("Next review","다음 복습") + " " + dates().short.format(new Date(rating.due * 86400000));
  return state + " · " + due;
}
function typeExample(type) {
  return `<small><span lang="en">${esc(type.example)}</span> · ${esc(bilingual(...type.hint))}</small>`;
}
function typeGuide() {
  return `<details class="type-guide"><summary>${bilingual("How the types differ","단어·숙어 분류 기준")}</summary><dl>${Object.values(entryTypes).map(t => `<div><dt>${bilingual(...t.label)}</dt><dd>${typeExample(t)}</dd></div>`).join("")}</dl></details>`;
}
const advancedWordCount=questions.filter(q=>q.type==="word" && q.level==="advanced").length;
function levelHelp() {
  return `<p class="dialog-help">${bilingual("Single words are graded by the headword. A familiar word can have a less familiar meaning in its example. Expressions are graded as a whole.","단일 단어는 표제어 자체로 난이도를 정해요. 쉬운 단어도 예문에서는 낯선 뜻으로 쓰일 수 있어요. 숙어와 복합 어휘는 표현 전체를 기준으로 봐요.")}</p>
    <details class="frequency-help"><summary>${bilingual("How word levels work","단어 레벨을 정하는 기준")}</summary>
    <p>${bilingual("Beginner covers everyday basics (give, recipe). Intermediate adds practical details (paperwork, ceiling). Upper intermediate includes more precise meanings (drawback, skeptical). Advanced focuses on demanding words and subtle distinctions (misconstrue, disingenuous). You can sort any level by spoken frequency.","초급은 give, recipe 같은 생활 기본어, 중급은 paperwork, ceiling처럼 상황을 구체적으로 설명하는 단어예요. 중상급은 drawback, skeptical처럼 뜻을 더 정밀하게 전달하는 단어, 고급은 misconstrue, disingenuous처럼 의미와 뉘앙스를 구별하기 어려운 단어를 중심으로 골랐어요. 어느 레벨에서든 대화에서 자주 쓰인 순으로 정렬할 수 있어요.")}</p>
    <p>${bilingual("These are Parlance study levels. We adapted the following references and made individual adjustments.","앱 자체 학습 기준이며, 아래 자료를 참고해 개별 단어의 수준을 조정했어요.")}</p>
    <p><a href="https://github.com/openlanguageprofiles/olp-en-cefrj" target="_blank" rel="noopener">CEFR-J Wordlist 1.5</a> · Yukio Tono, Tokyo University of Foreign Studies © Tono Laboratory · Octanove Vocabulary Profile C1/C2 1.0, Octanove Labs</p>
    <p><a href="https://doi.org/10.3758/s13428-018-1077-9" target="_blank" rel="noopener">Brysbaert et al.</a> · ${bilingual("Word familiarity helped flag entries for review. The final levels are editorial judgments.","영어 사용자의 단어 인지도 조사도 재검토할 단어를 찾는 데 활용했어요. 최종 등급은 학습 목적에 맞게 정했어요.")}</p>
    <p>${bilingual("Adapted word level table","수정한 단어 등급표")} · <a href="./vocabulary-levels.mjs?v=25" target="_blank" rel="noopener">Parlance</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></p></details>`;
}
function contextCue(q) {
  return needsContext(q) ? `<div class="word-context"><small>${bilingual("Meaning in this example","이 문장에서 쓰인 뜻")}</small><p lang="en">${esc(q.example)}</p></div>` : "";
}
function senseNote(q) {
  const base=familiarMeaning(q);
  if (!base) return "";
  return `<dl class="word-senses"><div><dt>${bilingual("Familiar meaning","기본 뜻")}</dt><dd>${esc(base.en)}${korean(base.ko)}</dd></div>
    <div><dt>${bilingual("In this example","이 예문의 뜻")}</dt><dd>${esc(q.meaning)}${korean(q.ko.term)}</dd></div></dl>`;
}
function frequencyHelp() {
  return `<details class="frequency-help"><summary>${bilingual("How frequency is estimated","빈도 분류 기준")}</summary>
    <p>${bilingual("Single words use English subtitle ranks. Very common covers the first 2,000 word forms, Common the next 6,000, and Situational the rest.","단일 어휘는 영어 자막의 단어 형태별 순위를 기준으로 상위 2,000개, 다음 6,000개, 그 밖의 단어로 나눴어요.")}</p>
    <p>${bilingual("Multiword terms, idioms, and conversation lines use an editorial estimate for the whole expression.","복합 어휘·숙어·회화 문장은 표현 전체가 실생활에서 얼마나 널리 쓰이는지 판단해 표시해요.")}</p>
    <p>Subtitle ranks adapted from <a href="https://github.com/hermitdave/FrequencyWords/tree/525f9b560de45753a5ea01069454e72e9aa541c6/content/2018/en" target="_blank" rel="noopener">Hermit Dave’s FrequencyWords (OpenSubtitles 2018)</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</p></details>`;
}
function reviewLinks() {
  const saved = getSaved().length, mistakes = getMistakes();
  const pending = [...mistakes.values()].filter(record => record.status === "pending").length;
  return `<div class="review-links">
    ${memoryUI.shortcut(getReviewPlan(),findAttempt("memory-review"))}
    <a href="#phrasebook/bookmarks">${icon("bookmark",19)}<strong>${bilingual("Bookmarks","북마크")}</strong><span>${bilingual(number.format(saved) + " saved",number.format(saved) + "개 저장")}</span>${icon("chevron",15)}</a>
    <a href="#phrasebook/mistakes">${icon("retry",19)}<strong>${bilingual("Mistake notebook","오답노트")}</strong><span>${bilingual(number.format(pending) + " to review",number.format(pending) + "개 복습 예정")}</span>${icon("chevron",15)}</a>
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
  return `<span class="meta"><span>${icon("list", 16)} ${bilingual(count + " questions",count + "문제")}</span><i aria-hidden="true"></i><span>${icon("clock", 16)} ${bilingual(minutes + " min",minutes + "분")}</span></span>`;
}

function saveControl(q, compact = false, concealed = false) {
  const saved = isSaved(q.id);
  const label = concealed ? (saved ? bilingual("Remove this question from bookmarks","이 문제의 북마크 해제") : bilingual("Bookmark this question","이 문제 북마크")) :
    (saved ? bilingual("Remove " + q.term + " from bookmarks",q.term + " 북마크 해제") : bilingual("Bookmark " + q.term,q.term + " 북마크"));
  return `<button type="button" class="${compact ? "round-button" : "button subtle small"} save-control ${saved ? "is-saved" : ""}" data-act="save" data-id="${q.id}" data-concealed="${concealed}" aria-label="${esc(label)}" aria-pressed="${saved}" title="${saved ? bilingual("Remove bookmark","북마크 해제") : bilingual("Bookmark for later","북마크에 저장")}">${icon(saved ? "bookmarked" : "bookmark", 17)}${compact ? "" : saved ? bilingual("Bookmarked","북마크됨") : bilingual("Bookmark","북마크")}</button>`;
}

function listenControl(q, sample = 0) {
  if (!player.canPlay(recordedAudio({id:q.id,sample,form:"listen-line"}))) return "";
  return `<button class="round-button listen" type="button" data-act="listen" data-id="${q.id}" data-sample="${sample}" aria-label="${esc((sample ? "Listen to the alternate example for " : "Listen to the example for ") + q.term)}" title="${bilingual("Listen to example","예문 듣기")}">${icon("audio",18)}</button>`;
}

function pronounceControl(q) {
  if (!canSpeak) return "";
  const label = bilingual("Pronounce " + q.term, q.term + " 발음 듣기");
  return `<button type="button" class="round-button pronounce" data-act="pronounce" data-id="${q.id}" aria-label="${esc(label)}" title="${bilingual("Listen to the term","발음 듣기")}">${icon("audio",17)}</button>`;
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
  deliveries:"Send a parcel, check a delivery, or sort out a mix-up.",
  housing:"Ask about a viewing, negotiate a moving date, or hand over the keys.",
  hobbies:"Compare techniques, share something you made, or try a new hobby together.",
  boundaries:"Ask for a hand, say what you can manage, or turn a favor down.",
  misunderstandings:"Own a mistake or clear up a remark that came out wrong.",
  phone:"Return a missed call, leave a message, or check that you heard someone correctly.",
  news:"Tell someone what you heard and ask where the story came from.",
  interviews:"Introduce your work, ask about the role, and follow up after an interview.",
  feedback:"Give specific feedback or ask what you could do differently next time.",
  tickets:"Compare seats, sort out tickets, and talk about a live show.",
  shortbreaks:"Plan a day trip, pick a stop, or change course when the weather turns.",
  volunteering:"Meet other volunteers, offer a hand, and coordinate a shift.",
  groupchats:"Join a group chat, catch up on missed messages, and make plans together.",
  childcare:"Arrange pickup, compare routines, and let a caregiver know what has changed.",
  subscriptions:"Check an unexpected charge and find out when a membership will renew.",
  airports:"Follow a gate change, sort out a missed connection, or ask about a missing bag.",
  salons:"Describe the cut you have in mind and agree on how much to take off.",
  dating:"Suggest a first date, read the mood, and talk about seeing each other again.",
  photos:"Ask for a picture, pick a favorite shot, and check before sharing it.",
  laundry:"Explain a stain, ask how a fabric should be washed, and check when a garment will be ready.",
  recycling:"Ask what your local collection accepts and find a new home for something you no longer use.",
  trains:"Compare train tickets, find your carriage, and make a tight connection.",
  libraries:"Find a book, place a hold, and ask about using the library’s other services.",
  weddings:"Reply to an invitation, find your seat, and congratulate the couple.",
  rehearsals:"Come in on cue, work out a tricky passage, and agree on one more run-through.",
  bakeries:"Pick a loaf, describe a texture, and arrange a cake pickup.",
  markets:"Find fruit that will ripen in time and ask how a stall weighs and prices it.",
  lostproperty:"Describe a missing item, explain where you last saw it, and ask how to collect it.",
  pools:"Choose a lane, ask about a swimming session, and agree on space with other swimmers.",
  housesitting:"Talk through a house-sitting routine, check on the plants, and share an update.",
  secondhand:"Ask about an item’s condition, make an offer, and arrange to pick it up."
};

const dailyNotesKo = {
  friends:"오랜만에 만난 친구의 근황을 듣고 이야기를 이어 가세요.",dining:"카페에서 주문하고 식사를 하며 나누는 말을 연습하세요.",
  transport:"갈아타는 곳을 묻고 집에 가는 길을 설명해 보세요.",home:"함께 사는 사람과 집안일이나 생활 습관을 조율해 보세요.",
  work:"동료에게 의견을 묻거나 일을 부탁하는 말을 찾아보세요.",outdoors:"날씨나 길 상태를 묘사하며 야외 활동 이야기를 나눠 보세요.",
  shopping:"사려는 물건을 비교하거나 마음에 들지 않는 물건을 반품해 보세요.",family:"가족과의 일상이나 서로의 관계에 대해 이야기해 보세요.",
  digital:"메시지를 주고받고 온라인에서 소통할 때 쓰는 말을 익혀 보세요.",food:"장 볼 목록부터 요리하는 방법까지 영어로 이야기해 보세요.",
  study:"수업에서 질문하고 어려웠던 점을 친구에게 설명해 보세요.",travel:"여행지나 숙소에서 필요한 것을 묻고 부탁해 보세요.",
  money:"함께 쓴 돈을 나누고 예산에 맞는 선택을 이야기해 보세요.",culture:"책이나 영화, 공연에서 마음에 남은 점을 표현해 보세요.",
  neighborhood:"동네에서 마주친 이웃과 인사를 나누고 소식을 주고받으세요.",services:"예약을 잡거나 수리가 필요한 부분을 구체적으로 설명해 보세요.",
  plans:"약속을 제안하고 서로 맞는 시간을 정하거나 일정을 바꿔 보세요.",wellbeing:"운동 습관과 오늘의 컨디션에 대해 말해 보세요.",
  stories:"무슨 일이 있었는지 들려주고 뜻밖의 이야기에 반응해 보세요.",games:"경기에 참여하거나 애매한 판정에 대해 이야기해 보세요.",
  pets:"이웃의 반려동물에 대해 묻거나 돌봄을 부탁해 보세요.",smalltalk:"처음 만난 사람에게 말을 걸고 어색하지 않게 대화를 이어 가세요.",
  opinions:"제안의 장단점을 따져 보고 다른 생각을 조심스럽게 전해 보세요.",clothes:"옷의 착용감과 어울리는 스타일을 이야기해 보세요.",
  hosting:"집에 온 손님에게 필요한 것을 묻고 편하게 머물도록 도와주세요.",driving:"동승자와 길을 확인하거나 주차할 곳을 찾아보세요.",
  deliveries:"택배를 보내고 배송 일정을 확인하거나 잘못 온 물건을 문의해 보세요.",
  housing:"집을 보러 가거나 이사 날짜를 조율하고 열쇠를 건네는 말을 연습하세요.",
  hobbies:"만든 작품을 소개하고 만드는 요령을 나누거나 새로운 취미를 제안해 보세요.",
  boundaries:"도움을 청하거나 어디까지 도울 수 있는지 상대에게 이야기해 보세요.",
  misunderstandings:"실수를 인정하고 의도와 다르게 전해진 말을 풀어 보세요.",
  phone:"부재중 전화에 답하고 음성 메시지를 남기거나 잘 들었는지 확인해 보세요.",
  news:"들은 소식을 전하고 어디서 나온 이야기인지 물어보세요.",
  interviews:"면접에서 내 경험을 들려주고, 궁금한 점을 묻고, 면접 뒤에 연락해 보세요.",
  feedback:"상대에게 구체적인 의견을 건네거나 다음에 어떻게 개선하면 좋을지 물어보세요.",
  tickets:"공연 좌석을 비교하고 티켓 문제를 해결하거나 관람 소감을 나눠 보세요.",
  shortbreaks:"당일치기 여행 코스를 정하고 날씨에 따라 일정을 바꿔 보세요.",
  volunteering:"함께 봉사하는 사람들과 인사하고 활동을 돕거나 일정을 조율해 보세요.",
  groupchats:"단체 채팅방에 참여해 놓친 이야기를 확인하고 약속을 잡아 보세요.",
  childcare:"아이를 누가 데리러 갈지 정하고, 평소 일과나 달라진 점을 선생님께 알려 보세요.",
  subscriptions:"예상 밖의 요금이 청구된 이유와 멤버십 갱신일을 물어보세요.",
  airports:"바뀐 탑승구를 확인하고, 놓친 연결편이나 도착하지 않은 짐에 관해 문의해 보세요.",
  salons:"원하는 스타일을 설명하고 머리 길이를 얼마나 다듬을지 정해 보세요.",
  dating:"첫 데이트를 제안하고 상대의 마음을 살피며 다음 만남에 관해 이야기해 보세요.",
  photos:"사진을 찍어 달라고 부탁하고, 마음에 드는 사진을 골라 공유해도 될지 물어보세요.",
  laundry:"얼룩을 설명하고 원단을 어떻게 세탁할지, 옷은 언제 찾을 수 있는지 물어보세요.",
  recycling:"우리 동네에서 수거하는 품목을 확인하고 쓰지 않는 물건의 새 주인을 찾아보세요.",
  trains:"기차표를 비교하고 내 객차를 찾고, 환승 시간이 빠듯할 때 필요한 말을 연습하세요.",
  libraries:"책을 찾고 대출 예약을 하며 도서관에서 이용할 수 있는 서비스를 물어보세요.",
  weddings:"청첩장에 답하고 내 자리를 찾고 두 사람에게 축하 인사를 건네 보세요.",
  rehearsals:"신호에 맞춰 연주를 시작하고 어려운 부분을 맞춰 본 뒤 한 번 더 합을 맞춰 보세요.",
  bakeries:"빵을 고르고 식감을 설명한 뒤 케이크를 찾으러 갈 시간을 정해 보세요.",
  markets:"먹을 때 맞춰 익을 과일을 고르고 무게와 가격을 어떻게 매기는지 물어보세요.",
  lostproperty:"잃어버린 물건의 특징과 마지막으로 본 장소를 설명하고 찾는 방법을 물어보세요.",
  pools:"레인을 고르고 수영장 이용 시간을 물어본 뒤 다른 사람과 공간을 나눠 써 보세요.",
  housesitting:"집을 봐 주는 동안 할 일을 정하고 식물 상태와 집 안 소식을 전해 보세요.",
  secondhand:"물건 상태를 물어보고 가격을 제안한 뒤 만날 시간을 정해 보세요."
};

function practicePage() {
  const theme = dailyTheme();
  const daily = findAttempt("daily");
  const featured = dailyExpression();
  const dailyCta = daily ? daily.finished ? bilingual("Review daily mix","오늘의 정답 보기") : bilingual("Resume daily mix","오늘의 퀴즈 이어 풀기") : bilingual("Start daily mix","오늘의 퀴즈 시작");
  const date = `<div class="today-date">${icon("calendar",17)}<time datetime="${dateKey()}">${dates().long.format(new Date())} · KST</time></div>`;
  const mode = activityFor("practice");
  const config = prefs.practice;
  const available = matchingEntries({...config,skills:[],types:[]},questions,mode === "quiz");
  const typeCounts = Object.fromEntries(Object.keys(entryTypes).map(type => [type,0]));
  typeCounts[""] = available.length;
  for (const q of available) typeCounts[q.type]++;
  const selectedTypes = selectedValues("practice","types");
  const poolSize = selectedTypes.length ? selectedTypes.reduce((sum,type) => sum + typeCounts[type],0) : available.length;
  const moreFields = ["frequencies","moves","situations","examples","sources","studyHistory","quizHistory",...toneFields(config),...(prefs.practice.sources.includes("mistakes") ? ["status"] : [])];
  const activeFilters = moreFields.filter(field => prefs.practice[field].length).map(field => selectedLabel("practice",field));
  const dailyOptions = dailySelection(prefs);
  const dailyCount = dailyOptions.bands.length * 5;
  const due = getReviewPlan().due.length, pausedReview = findAttempt("memory-review");
  const drafts = attempts().filter(a => !a.finished).sort((a,b)=>b.started-a.started);
  const arrivalCount = number.format(phraseCollections["advanced-daily"].size);
  const headingActions = `<div class="practice-top-actions">${date}<a class="new-words-shortcut" href="#phrasebook/advanced-daily">${icon("chat",17)}${bilingual("Practice " + arrivalCount + " new advanced words in conversation","새 고급 단어 " + arrivalCount + "개로 대화 연습하기")}</a></div>`;
  return `${pageHeading(bilingual("Practice studio","연습실"),bilingual(number.format(questions.length) + " words, expressions, and conversations across " + Object.keys(topics).length + " everyday topics.",Object.keys(topics).length + "개 일상 주제에서 단어·표현·회화 " + number.format(questions.length) + "개를 연습하세요."),headingActions)}
    ${trainingUI.shortcuts()}
    ${lab.shortcuts()}
    <section class="daily-card" aria-labelledby="daily-title">
      <div class="daily-art"><img src="./assets/cafe-conversation.jpg" alt="Two friends talking over coffee under a striped café awning" width="1350" height="900" fetchpriority="high"></div>
      <div class="daily-copy">
        <div class="daily-tags"><span class="daily-label">${icon("sun",17)} ${bilingual("Daily mix","오늘의 퀴즈")}</span><span class="daily-band">${esc(selectedLabel("daily","levels"))}</span></div>
        <h2 id="daily-title">${styledTitle(dailyOptions.frequencies.length ? "Daily frequency mix" : theme.title)}</h2><p>${dailyOptions.frequencies.length ? bilingual("Today’s words come from the usage bands you selected.","선택한 사용 빈도에 맞춰 오늘의 단어와 표현을 골랐어요.") : esc(bilingual(dailyNotes[theme.topic],dailyNotesKo[theme.topic]))}</p>
        <div class="daily-actions"><button class="button primary" type="button" data-act="start" data-kind="daily">${icon(daily?.finished ? "book" : "play",15)}${dailyCta}</button>${meta(dailyCount,Math.round(dailyCount*.8))}</div>
        ${pausedReview || due ? `<a class="daily-review-link" href="#review">${icon("calendar",15)}${pausedReview ? bilingual("Resume your scheduled review","예정된 복습 이어 풀기") : bilingual(due + (due === 1 ? " item is due for review" : " items are due for review"),"오늘 복습할 항목 " + due + "개")}</a>` : ""}
        <details class="daily-settings" id="daily-settings" data-disclosure><summary>${bilingual("Daily settings","오늘의 퀴즈 설정")} ${icon("chevron",13)}</summary><div>${["levels","forms","frequencies"].map(f=>configPicker("daily",f)).join("")}</div></details>
        <span class="daily-reset">${bilingual("New words at midnight in Korea","한국 시간 자정에 새로 열려요")}</span>
      </div></section>
    ${journeyUI.journeyStrip(journey(),history())}
    <section class="skill-section" id="practice-builder" aria-labelledby="skills-title"><h2 class="section-title" id="skills-title" tabindex="-1">${bilingual("Build a practice set","연습 세트 만들기")}</h2>
      <div class="builder studio-builder">${activityPicker("practice")}
        <div class="studio-options"><fieldset class="skill-select"><legend>${bilingual("What to practice","학습할 내용")}</legend><div class="chips">${chips("practice","types",typeCounts)}</div>${typeGuide()}</fieldset>
        <div class="builder-fields main-filters">${["levels","topics",...(mode === "listening" ? ["listening"] : mode === "quiz" ? ["forms"] : mode === "cards" ? ["fronts"] : []),"length"].map(f => configPicker(f === "fronts" ? "cards" : "practice",f)).join("")}</div>
        <div class="refine-row"><details class="refine" id="refine-practice" data-disclosure><summary>${icon("list",16)}${bilingual("More filters","필터 더 보기")}${activeFilters.length ? `<small>${esc(activeFilters.join(" · "))}</small>` : ""}${icon("chevron",14)}</summary><div class="builder-fields">${moreFields.map(f => configPicker("practice",f)).join("")}</div></details></div>
        <div class="studio-footer"><div class="pool-summary"><strong role="status">${matchingCount(poolSize)}</strong>${["speaking","listening"].includes(mode) ? dialogueShortcut("practice") : ""}${!poolSize ? `<button type="button" data-act="reset-practice" class="text-button">${bilingual("Clear content filters","학습 내용 필터 초기화")}</button>` : ""}</div>${modeStart("practice",poolSize)}</div>${adaptiveNote(mode)}</div>
      </div></section>
    ${goalUI.summary(skillHistory(history()),prefs.targets)}
    <div class="practice-specialties"><a class="tone-feature listen-feature" href="#listen"><span class="tone-emblem">${icon("headphones",23)}</span><span><strong>${bilingual("Listening room","듣기 연습실")}</strong><small>${bilingual("Hear both sides of a conversation, then choose what the reply means.","두 사람의 대화를 듣고 마지막 대답의 뜻을 골라 보세요.")}</small></span></a><a class="tone-feature" href="#phrasebook/tone"><span class="tone-emblem" aria-hidden="true">${icon("chat",23)}</span><span><strong>${bilingual("Practice tone","상황에 맞는 말투 연습")}</strong><small>${bilingual("How would you soften a refusal or make a reply warmer? Compare two ways to say it.","거절을 조금 더 부드럽게 하려면 어떻게 말할까요? 같은 상황에서 두 가지 대답을 비교해 보세요.")}</small></span>${icon("chevron",17)}</a></div>
    ${reviewLinks()}
    ${drafts.length ? `<details class="draft-list"><summary>Paused practice (${drafts.length}) ${icon("chevron",16)}</summary>${drafts.map(a => `<a href="#study/${esc(a.id)}"><span>${esc(sessionTitle(a))} · ${esc(levels[a.level]?.[0] || "Practice")}</span><small>${a.answers.length} / ${a.deck.length} answered</small></a>`).join("")}</details>` : ""}
    <section class="spotlight" aria-labelledby="expression-title">
      <div class="quote-stamp" aria-hidden="true">“</div>
      <div class="spotlight-copy"><p class="eyebrow">${bilingual("Idiom of the day","오늘의 숙어")}</p><h2 id="expression-title">${esc(featured.term)}</h2><p>${esc(featured.meaning)}${korean(featured.ko.meaning)}</p><p class="example">“${esc(featured.example)}”${korean(featured.ko.example)}</p></div>
      <div class="spotlight-tools">${listenControl(featured)}${saveControl(featured)}<a class="text-button" href="#phrasebook/idioms">${bilingual("Browse idioms","숙어 모아 보기")}</a></div></section>`;
}

function latestTopicFilters() {
  if (prefs.library.sources.join() !== "latest") return "";
  const selected = prefs.library.topics;
  return `<div class="review-topic-filters" role="group" aria-label="${bilingual("New topics","새 주제")}"><strong>${bilingual("New topics","새 주제")}</strong>
    ${["",...latestTopics].map(id=>`<button type="button" id="library-topics-${id || "all"}" class="choice-chip" data-act="chip" data-area="library" data-field="topics" data-value="${id}" aria-pressed="${id ? selected.includes(id) : !selected.length}">${id ? esc(bilingual(...topics[id])) : bilingual("All topics","전체 주제")}</button>`).join("")}</div>`;
}

function collectionCounts() {
  const sizes = Object.fromEntries(Object.entries(phraseCollections).map(([id,entries]) => [id,entries.size]));
  return {"":questions.length,...sizes,...stageSources(stageCounts()),bookmarks:getSaved().length,"study-list":getStudyList().length,mistakes:getMistakes().size,...flashCounts()};
}

const emptyContentFilters = {types:[],levels:[],topics:[],situations:[],moves:[],studyHistory:[],frequencies:[],examples:[],tones:[],status:[],quizHistory:[]};
const phrasebookCollections = ["","advanced-picks","advanced-daily","real-life-talk","everyday-speaking","natural-replies","everyday-roleplay","bookmarks","mistakes"];
function conversationGoalFilters() {
  const {sources,moves} = prefs.library;
  const sets = Object.entries(conversationSets).filter(([source,goals]) =>
    sources.includes(source) || moves.some(move => Object.hasOwn(goals,move)));
  if (!sets.length) return "";
  const keys = ["",...sets.flatMap(([,goals]) => Object.keys(goals))];
  return `<section class="conversation-goals" aria-labelledby="conversation-goals-title">
    <h2 id="conversation-goals-title">${bilingual("What do you want to practice?","어떤 대화를 연습할까요?")}</h2>
    <div class="chips" role="group" aria-labelledby="conversation-goals-title">${chips("library","moves",null,keys)}</div></section>`;
}
function situationShelf() {
  const selected = prefs.library.situations;
  if (!prefs.library.sources.includes("everyday-scenes") && !selected.length) return "";
  const {practicedIds} = getReviewPlan();
  const open = library.situationsOpen ?? !narrowPhrasebook.matches;
  const cards = Object.entries(situations).map(([id,label]) => {
    const entries = situationDecks[id];
    const seen = entries.reduce((n,key) => n + Number(practicedIds.has(key)),0);
    const count = number.format(seen) + " / " + number.format(entries.length);
    return `<button class="situation-choice" type="button" id="shelf-${id}" data-act="chip" data-area="library" data-field="situations" data-value="${id}" aria-pressed="${selected.includes(id)}">
      <span class="situation-name">${esc(bilingual(...label))}</span><span class="situation-check" aria-hidden="true">${icon("check",13)}</span>
      <span class="situation-count">${count} ${bilingual("practiced","학습")}</span>
      <progress aria-hidden="true" value="${seen}" max="${entries.length}"></progress></button>`;
  }).join("");
  return `<section class="situation-shelf" aria-labelledby="situation-title">
    <div class="situation-heading"><h2 id="situation-title"><button class="phrasebook-disclosure" type="button" data-act="toggle-situations" aria-controls="situation-choices" aria-expanded="${open}">${bilingual("Practice by situation","상황별 연습")}${selected.length ? `<span>${selected.length}</span>` : ""}${icon("chevron",15)}</button></h2>
    ${selected.length ? `<button type="button" class="phrasebook-reset" id="shelf-all" data-act="chip" data-area="library" data-field="situations" data-value="">${bilingual("Show all situations","모든 상황 보기")}</button>` : ""}</div>
    <div id="situation-choices" ${open ? "" : "hidden"}><p>${bilingual("Choose one or more. Each entry counts once when you answer a quiz or rate a flashcard.","여러 상황을 고를 수 있어요. 퀴즈를 풀거나 플래시카드를 평가한 항목은 한 번씩 집계해요.")}</p><div class="situation-grid">${cards}</div></div>
    <label class="situation-unpracticed"><input id="situation-unpracticed" type="checkbox" ${prefs.library.studyHistory.join() === "unpracticed" ? "checked" : ""}>${bilingual("Only show entries I haven’t practiced","아직 연습하지 않은 항목만 보기")}</label></section>`;
}
function phrasebookFilterPanel() {
  const secondary = ["situations","moves","studyHistory","quizHistory","examples",...toneFields(prefs.library),...(prefs.library.sources.includes("mistakes") ? ["status"] : [])];
  const active = Object.keys(emptyContentFilters).filter(field => selectedValues("library",field).length);
  const open = library.filtersOpen ?? !narrowPhrasebook.matches;
  return `<section class="phrasebook-filter-panel" aria-labelledby="phrasebook-filter-title">
      <div class="phrasebook-panel-heading"><h2 id="phrasebook-filter-title"><button class="phrasebook-disclosure" type="button" id="phrasebook-filter-toggle" data-act="library-filters" aria-expanded="${open}" aria-controls="phrasebook-filters">${icon("filter",17)}${bilingual("Filters","필터")}${active.length ? `<span>${active.length}</span>` : ""}${icon("chevron",14)}</button></h2>
        ${active.length ? `<button class="phrasebook-reset" type="button" data-act="reset-library-filters">${bilingual("Clear","초기화")}</button>` : ""}</div>
      <div class="phrasebook-filter-controls" id="phrasebook-filters" ${open ? "" : "hidden"}>
        ${["topics","levels","types","frequencies"].map(field => configPicker("library",field)).join("")}
        <details class="phrasebook-filter-more" id="library-refine" data-disclosure><summary>${bilingual("More filters","필터 더 보기")}${icon("chevron",13)}</summary><div>${secondary.map(field => configPicker("library",field)).join("")}${dialogueShortcut("library")}</div></details>
      </div>
    </section>`;
}

function advancedGuide() {
  const sources = prefs.library.sources;
  const picks = sources.includes("advanced-picks"), recent = sources.includes("advanced-daily");
  if (!picks && !recent && !(prefs.library.levels.join()==="advanced" && prefs.library.types.join()==="word")) return "";
  const description = picks
    ? bilingual("These advanced words are useful for everyday conversations. Each appears at least twice in the spoken sample or ranks among the first 18,000 subtitle words.",
      "일상 대화에 유용한 고급 단어를 골랐어요. 대화 자료에 두 번 이상 나오거나 영어 자막 빈도 상위 18,000위 안에 든 단어예요.")
    : recent
      ? bilingual("Choose a situation and try answering the other speaker out loud.","상황을 고르고 상대방의 말에 직접 소리 내어 대답해 보세요.")
      : bilingual("Start with the everyday picks, or explore all advanced words in order of spoken frequency.","일상 고급 추천부터 연습하거나 전체 고급 단어를 대화 자료에 많이 나온 순으로 살펴보세요.");
  return `<aside class="advanced-guide"><p>${description}</p><nav aria-label="${bilingual("Advanced vocabulary lists","고급 어휘 모음")}">
    ${picks ? "" : `<a href="#phrasebook/advanced-picks">${bilingual("Everyday picks","일상 고급 추천")} · ${phraseCollections["advanced-picks"].size}</a>`}
    ${recent ? "" : `<a href="#phrasebook/advanced-daily">${bilingual("New dialogues","새 대화로 연습")} · ${phraseCollections["advanced-daily"].size}</a>`}
    <a href="#phrasebook/advanced-most-used">${bilingual("All advanced words by spoken frequency","전체 고급 단어 대화 빈도순")} →</a>
  </nav></aside>`;
}
function phrasebookPage() {
  const counts = collectionCounts();
  const studyListActive = prefs.library.sources.join() === "study-list";
  const otherCollections = prefs.library.sources.filter(id => !phrasebookCollections.includes(id) && id !== "study-list");
  const collectionLabel = otherCollections.length === 1 ? bilingual(...filterTables.sources[otherCollections[0]]) : bilingual("Collections","모음");
  return `<div class="phrasebook">
    <header class="phrasebook-hero">
      <div class="phrasebook-intro"><h1>${bilingual("Phrasebook","표현집")}</h1>
        <p>${bilingual("Find the words you want to use in conversation.","실제 대화에서 쓰고 싶은 단어와 표현을 찾아보세요.")}</p>
        <label class="search-field phrasebook-search">${icon("search",20)}<input id="phrase-search" type="search" autocomplete="off" value="${esc(library.search)}" placeholder="${bilingual("Search English or Korean","영어 또는 한국어로 검색")}" aria-label="${bilingual("Search English or Korean","영어 또는 한국어로 검색")}"></label></div>
    </header>
    <div class="phrasebook-collections">
      <div class="chips" role="group" aria-label="${bilingual("Phrase collections","표현집 모음")}">${chips("library","sources",counts,phrasebookCollections)}</div>
      <div class="phrasebook-collection-actions">
        <button class="choice-chip" type="button" id="library-sources" title="${bilingual("Choose collections","학습 모음 선택")}" aria-haspopup="dialog" data-act="edit-options" data-area="library" data-field="sources">${esc(collectionLabel)}${otherCollections.length > 1 ? ` <small>${otherCollections.length}</small>` : ""}${icon("chevron",14)}</button>
        <a class="choice-chip advanced-words-link" href="#phrasebook/advanced-words" ${prefs.library.levels.join()==="advanced" && prefs.library.types.join()==="word" && !prefs.library.sources.length && !library.search && Object.keys(emptyContentFilters).every(k=>["levels","types"].includes(k)||!prefs.library[k]?.length)?'aria-current="true"':""}>${bilingual("Advanced words only","고급 단어만")} · ${number.format(advancedWordCount)}</a>
        <a class="phrasebook-study-list" id="phrasebook-study-list" href="#phrasebook/study-list" ${studyListActive ? 'aria-current="true"' : ""}>${icon("list",18)}${bilingual("Study list","학습 목록")} <span id="study-list-count">${number.format(counts["study-list"])}</span></a>
        <a class="choice-chip phrasebook-planner" href="#review" aria-label="${bilingual("Review planner","복습 플래너")}" title="${bilingual("Review planner","복습 플래너")}">${icon("calendar",17)}<span>${bilingual("Review planner","복습 플래너")}</span></a>
      </div>
    </div>
    ${advancedGuide()}
    ${latestTopicFilters()}
    ${conversationGoalFilters()}
    ${situationShelf()}
    <div class="phrasebook-workspace">
      <aside class="phrasebook-sidebar">
        <div id="library-practice"></div>
        ${phrasebookFilterPanel()}
      </aside>
      <section aria-label="${bilingual("Phrasebook results","표현집 검색 결과")}">
        <p class="sr" id="phrasebook-results-status" role="status"></p>
        <div id="library-content"></div>
      </section>
    </div>
  </div>`;
}
const libraryHeadword = term => term.replace(/^(?:a|an|the) /,"");
let alphabeticalEntries;
const entrySearchData = new Map();
function alphabetizedLibrary() {
  if (alphabeticalEntries) return alphabeticalEntries;
  const alphabetical = new Intl.Collator("en");
  alphabeticalEntries = questions.map(q => ({q,head:libraryHeadword(normalize(q.term))}))
    .sort((a,b) => alphabetical.compare(a.head,b.head)).map(row => row.q);
  return alphabeticalEntries;
}
function searchableEntry(q) {
  if (entrySearchData.has(q.id)) return entrySearchData.get(q.id);
  const term = normalize(q.term), headword = libraryHeadword(term), termKo = normalize(q.ko.term);
  const variants = (q.contexts || []).map(id => byId[id]);
  const familiar=familiarMeaning(q);
  const fields = [term,familiar?.en,familiar?.ko,...variants.flatMap(v => [v.term,v.ko.term,v.example,v.ko.example]),q.meaning,q.ko.meaning,termKo,q.example,q.ko.example,q.samples?.[1]?.example,
    q.samples?.[1]?.translation,q.usage,q.ko.usage,q.tone?.reply,q.tone?.replyKo,...topics[q.topic].slice(0,2),...(situations[q.situation] || []),...(conversationGoals[q.move] || [])].filter(Boolean);
  const data = {term,headword,termKo,text:normalize(fields.join(" ")),heads:[term,headword,termKo,familiar?.ko,...variants.map(v=>v.term)].filter(Boolean).map(searchKey),
    definition:searchKey([q.meaning,q.ko.meaning,termKo].join(" ")),folded:fields.map(searchKey).join("\n")};
  entrySearchData.set(q.id,data);
  return data;
}
function libraryMatches(config = prefs.library) {
  const matches = matchingEntries(config,alphabetizedLibrary(),false);
  const query = normalize(library.search);
  if (!query) {
    if (config.sources.join() === "mistakes") {
      const records = getMistakes();
      matches.sort((a,b) => {
        const left = records.get(a.id), right = records.get(b.id);
        return Number(right.status === "pending") - Number(left.status === "pending") || right.time - left.time;
      });
    }
    return matches;
  }
  const folded = searchKey(query);
  function rank({term,headword,termKo,heads,definition}) {
    if (term === query || headword === query || termKo === query) return 0;
    if (!folded) return 4;
    if (heads.includes(folded)) return 1;
    if (heads.some(head => head.startsWith(folded))) return 2;
    return heads.some(head => head.includes(folded)) || definition.includes(folded) ? 3 : 4;
  }
  const ranked = [[],[],[],[],[]];
  for (const q of matches) {
    const data = searchableEntry(q);
    if (data.text.includes(query) || (folded && data.folded.includes(folded))) ranked[rank(data)].push(q);
  }
  return ranked.flat();
}
function exampleMarkup(q) {
  if (!q.dialogue) return `<p class="example">“${esc(q.example)}”${korean(q.ko.example)}</p>`;
  const d = q.dialogue;
  return `<div class="dialogue-lines"><p><b aria-label="${bilingual("Speaker A","화자 A")}">A</b><span>${esc(d.partner)}${korean(d.partnerKo)}</span></p><p><b aria-label="${bilingual("Speaker B","화자 B")}">B</b><span>${esc(d.reply)}${korean(d.replyKo)}</span></p></div>`;
}
function contextExamples(q) {
  if (!q.contexts?.length) return "";
  return `<details class="usage-details context-uses"><summary>${bilingual("Examples in other situations","다른 상황에서 쓰는 예문")} (${q.contexts.length})</summary>${q.contexts.map(id => {
    const variant = byId[id];
    return `<div class="phrase-example"><small>${esc(bilingual(...topics[variant.topic]))}</small>${exampleMarkup(variant)}${listenControl(variant)}</div>`;
  }).join("")}</details>`;
}
function toneComparison(q) {
  if (!q.tone) return "";
  const {key,reply,replyKo,note,noteKo} = q.tone;
  return `<details class="tone-comparison"><summary>${icon("chat",15)}${bilingual("Compare tone","말투 비교")}${icon("chevron",14)}</summary><div class="tone-alternative">
    <span class="turn-label">${bilingual(...tones[key].slice(0,2))}</span><p lang="en">${esc(reply)}${korean(replyKo)}</p>
    ${canSpeak ? `<button type="button" class="button subtle small audio-action" data-act="voice" data-value="alternate" data-id="${q.id}">${icon("audio",15)}${bilingual("Hear this version","이 말투 듣기")}</button>` : ""}
    <p class="tone-note">${esc(note)}${korean(noteKo)}</p></div></details>`;
}
function mistakeDetails(q) {
  if (!prefs.library.sources.includes("mistakes")) return "";
  const record = getMistakes().get(canonicalId(q.id));
  if (!record) return "";
  const last = questionFor(record.item);
  const sentence = record.item.form === "sentence", typed = sentence || record.item.form === "recall";
  const chosen = typed ? record.written || (sentence ? bilingual("Spoken practice","말로 연습") : "Skipped") : last.options[record.answer];
  const date = record.time > 0 ? dates().short.format(new Date(record.time)) : "";
  return `<details class="mistake-detail"><summary>${icon(record.status === "pending" ? "retry" : "check",15)}
    <strong>${record.status === "pending" ? bilingual("To review","복습할 항목") : bilingual("Reviewed","다시 맞힘")}</strong><span>${sentence ? bilingual("Marked","복습 표시") : bilingual("Missed","오답")} ${record.count}×${date ? " · " + esc(date) : ""}</span></summary>
    <div class="mistake-body">${last.setup?`<p class="train-context">${esc(bilingual(...last.setup))}</p>`:""}${sentence ? sceneText(last,record.item) : `<p class="past-prompt">${esc(last.scene)}</p>`}<p>${esc(bilingual(last.ask,last.ko.ask))}</p>
    <p class="answer-detail"><span>${bilingual("Your answer","내가 고른 답")}</span>${esc(chosen)}${typed ? "" : korean(last.ko.options[record.answer])}</p>
    ${modelAnswer(last)}${["tone","nuance"].includes(record.item.form) ? reasoning(last,record.item,record.answer) : ""}<button class="button subtle small" type="button" data-act="retry-one" data-id="${q.id}">${icon("retry",14)}${record.pendingItems.length > 1 ? bilingual("Retry " + record.pendingItems.length + " prompts",record.pendingItems.length + "문제 다시 풀기") : bilingual("Retry this question","이 문제 다시 풀기")}</button></div></details>`;
}
function adaptiveNote(mode) {
  return ["quiz","listening"].includes(mode) ? `<p class="adaptive-note">${bilingual("Missed and unseen entries come up more often.","틀렸거나 아직 풀지 않은 항목이 더 자주 나와요.")}</p>` : "";
}

function selectionDetails(a) {
  if (!a.selectionMix) return "";
  const labels = {new:["First quiz","첫 도전"],retry:["Last answer missed","오답 복습"],learning:["Building recall","익히는 중"],familiar:["Familiar","기억 점검"]};
  const counts = Object.entries(labels).flatMap(([key,label]) => {
    const n = a.selectionMix[key];
    return Number.isInteger(n) && n > 0 ? [`<li>${bilingual(...label)} <strong>${number.format(n)}</strong></li>`] : [];
  });
  if (!counts.length) return "";
  return `<details class="selection-mix" id="selection-mix" data-disclosure><summary>${bilingual("How this set was picked","이번 세트 구성")}</summary><ul>${counts.join("")}</ul><p>${bilingual("Based on your quiz history when you started this set. After three correct answers in a row, an entry appears less often. Its chance gradually rises again with time.","세트를 시작할 때의 퀴즈 기록이에요. 세 번 연속 맞힌 항목은 덜 나오고, 시간이 지나면 다시 만날 확률이 조금씩 높아져요.")}</p></details>`;
}

function browseOrder() {
  return normalize(library.search) ? library.searchOrder : profile.meta("phrasebookOrder");
}

function browseCount(shown,total) {
  return bilingual(`Showing <strong>${number.format(shown)}</strong> of ${number.format(total)}`,`전체 ${number.format(total)}개 중 <strong>${number.format(shown)}개</strong> 표시`);
}

function browseToolbar(shown,total,firstId) {
  const order = browseOrder(), shuffled = Boolean(order?.seed), frequent = order?.by === "frequency";
  const defaultName = normalize(library.search) ? bilingual("Best match","관련도순")
    : prefs.library.sources.join() === "mistakes" ? bilingual("To review first","복습 우선순") : bilingual("A–Z","알파벳순");
  const explanation = frequent ? `<div class="observed-frequency-info">
    <details><summary>${bilingual("How frequency is counted","출현 횟수 집계 기준")}</summary>
      <p>${bilingual("We counted each word and expression in " + number.format(spokenCorpus.transcripts) + " American telephone conversations and interviews (" + number.format(spokenCorpus.words) + " words). " + number.format(attestedEntries) + " of the " + number.format(questions.length) + " phrasebook entries occurred at least once.","미국 영어 전화 대화와 대면 인터뷰 전사 " + number.format(spokenCorpus.transcripts) + "건(" + number.format(spokenCorpus.words) + "단어)에서 각 단어와 표현이 나온 횟수를 셌어요. 표현집 전체 " + number.format(questions.length) + "개 중 " + number.format(attestedEntries) + "개가 한 번 이상 나왔어요.")}</p>
      <p>${bilingual("We match whole expressions and include recognized inflections and pronoun variants. Matches can include other senses of the same wording. Zero means no match in this sample. Equal counts share a rank.","숙어는 하나의 표현으로 세고, 동사·명사의 활용형과 일부 대명사 변형도 포함해요. 같은 형태로 쓰인 다른 뜻도 함께 집계돼요. 0회는 이 표본에서 찾지 못했다는 뜻이에요. 횟수가 같으면 공동 순위예요.")} <a href="${esc(spokenCorpus.url)}" target="_blank" rel="noopener noreferrer">Open American National Corpus</a></p></details>
    <button type="button" class="text-button" id="browse-frequency-filter" data-act="edit-options" data-area="library" data-field="frequencies">${icon("filter",14)}${bilingual("Filter by usage band","사용 빈도 등급 필터")}</button></div>` : "";
  return `<div class="browse-toolbar"><p class="browse-count">${browseCount(shown,total)}</p>
    <div class="phrasebook-browse-actions"><div class="browse-order" role="group" aria-label="${bilingual("Browse order","목록 정렬")}">
      <button class="choice-chip" type="button" data-act="browse-default" aria-controls="phrase-grid" aria-pressed="${!shuffled && !frequent}">${defaultName}</button>
      <button class="choice-chip" type="button" data-act="browse-frequency" aria-controls="phrase-grid" aria-pressed="${frequent}" title="${bilingual("Highest observed count first","실제 대화에서 많이 관찰된 순")}">${bilingual("Most used","자주 쓰는 순")}</button>
      <button class="choice-chip" type="button" data-act="browse-shuffle" data-first="${esc(firstId)}" aria-controls="phrase-grid" aria-pressed="${shuffled}" ${total < 2 ? "disabled" : ""}>${icon("shuffle",17)}${shuffled ? bilingual("Shuffle again","다시 섞기") : bilingual("Shuffle","무작위로 섞기")}</button>
    </div><button class="choice-chip phrasebook-hide-meanings" type="button" data-act="library-recall" aria-controls="phrase-grid" aria-pressed="${profile.meta("phrasebookRecall") === true}">${icon("eye",17)}${bilingual("Hide meanings","뜻 가리기")}</button></div></div>${explanation}`;
}

function pairedPractice(matches) {
  const paused = findAttempt("paired-collection",libraryKey());
  const count = paused ? paused.deck.length / 2 : setSize(prefs.library.length,matches.filter(hasDialoguePair).length);
  if (!count) return "";
  const label = paused ? bilingual("Resume two situations","두 상황 이어 말하기") : bilingual("Try two situations","두 상황으로 말하기");
  const size = number.format(count);
  const replies = number.format(2 * count);
  const detail = paused
    ? bilingual(paused.index + " of " + replies + " replies done", "총 " + replies + "번 중 " + paused.index + "번 대답했어요")
    : bilingual(size + (count === 1 ? " entry" : " entries") + " · " + replies + " replies",size + "개 항목을 두 상황에서 연습 · 총 " + replies + "번 대답");
  return `<div class="paired-controls">
    <button type="button" class="paired-practice" data-act="start" data-kind="paired-collection">
      <strong>${icon("chat",16)}${label}</strong><span>${detail}</span>
    </button>
    ${paused ? "" : `<button type="button" class="text-button" id="paired-length" data-act="edit-options" data-area="library" data-field="length" aria-haspopup="dialog">${bilingual("Set number of entries","연습할 항목 수 설정")}</button>`}
  </div>`;
}
function collectionPractice(matches) {
  const mode = activityFor("library"), eligible = mode === "quiz" ? matchingEntries(prefs.library,matches).length : matches.length;
  const conversationSet = prefs.library.sources.some(source => Object.hasOwn(conversationSets,source)) || prefs.library.moves.length > 0;
  const replyShortcut = conversationSet && mode !== "speaking" && matches.length
    ? `<button type="button" class="text-button reply-shortcut" data-act="start" data-kind="speaking-collection">${icon("chat",16)}${bilingual("Practice the replies","대답 말해 보기")}</button>` : "";
  const open = profile.meta("phrasebookPracticeOpen") === true;
  const selected = prefs.library.sources.join() === "study-list";
  const title = selected ? bilingual("Practice your list","학습 목록 연습") : bilingual("Practice these entries","이 항목으로 연습");
  const signIn = selected && !profile.user() && getStudyList().length
    ? `<a class="text-button study-list-sync" href="#account">${bilingual("Sign in to sync your list","로그인하고 학습 목록 동기화")}</a>` : "";
  const note = eligible < matches.length ? `<p class="adaptive-note">${bilingual(number.format(eligible) + " match these question styles",number.format(eligible) + "개 항목을 이 유형으로 출제할 수 있어요.")}</p>`
    : eligible && !prefs.library.quizHistory.length ? adaptiveNote(mode) : "";
  return `<section class="collection-practice" aria-labelledby="collection-practice-title">
    <div class="phrasebook-panel-heading"><h2 id="collection-practice-title"><button type="button" class="phrasebook-disclosure" data-act="toggle-library-practice" aria-expanded="${open}" aria-controls="collection-controls">${icon("practice",17)}${title}${icon("chevron",14)}</button></h2></div>
    <div id="collection-controls" ${open ? "" : "hidden"}><div class="collection-actions">${activityPicker("library",true)}<div class="library-quiz-actions">${mode === "listening" ? configPicker("library","listening") : mode === "quiz" ? configPicker("library","forms") : mode === "cards" ? configPicker("cards","fronts") : ""}${configPicker("library","length")}</div></div>${note}</div>
    <div class="phrasebook-start">${modeStart("library",eligible)}</div>${replyShortcut}${matches.some(q=>recordedAudio({id:q.id,form:"listen-line"}))?`<button type="button" class="text-button shadow-shortcut" data-act="start" data-kind="shadow-collection">${icon("headphones",16)}${bilingual("Shadow this set · recorded entries","이 세트 섀도잉 · 음원 있는 항목")}</button>`:""}${pairedPractice(matches)}${signIn}</section>`;
}

function studyListControl(q,selected) {
  const label = selected ? bilingual("Remove " + q.term + " from study list",q.term + " 학습 목록에서 빼기")
    : bilingual("Add " + q.term + " to study list",q.term + " 학습 목록에 추가");
  const title = selected ? bilingual("Remove from study list","학습 목록에서 빼기") : bilingual("Add to study list","학습 목록에 추가");
  return `<button type="button" class="round-button phrase-pick" data-act="study-pick" data-id="${q.id}" aria-label="${esc(label)}" aria-pressed="${selected}" title="${title}">${icon(selected ? "check" : "plus",18)}</button>`;
}

function replyAction(q,index = 0) {
  if (!q.samples?.[index]?.dialogue) return "";
  return `<button type="button" class="practice-reply" data-act="single-reply" data-id="${q.id}" ${index ? `data-sample="${index}"` : ""}>${icon("chat",16)}${index ? bilingual("Practice this situation","이 상황으로 대답 연습") : bilingual("Practice this reply","이 대답 연습하기")}</button>`;
}
function phraseCard(q,picked,recall) {
  const rating = getCardRatings().get(q.id);
  const meaning = `${senseNote(q) || `<p class="phrase-meaning">${esc(q.meaning)}${recall || q.ko.meaning !== q.ko.term ? korean(q.ko.meaning) : ""}</p>`}
      <div class="phrase-example">${exampleMarkup(q)}${listenControl(q)}</div>
      ${toneComparison(q)}${replyAction(q)}${recordedAudio({id:q.id,form:"listen-line"})?`<button class="text-button" data-act="start" data-kind="shadowing" data-id="${esc(q.id)}">${icon("headphones",15)}${bilingual("Shadow this exchange","이 대화 섀도잉")}</button>`:""}
      ${mistakeDetails(q)}${contextExamples(q)}${q.samples?.[1] ? `<details class="usage-details"><summary>${q.usage ? bilingual("Another example & usage note","추가 예문과 쓰임새") : bilingual("Another example","추가 예문")}</summary><div class="phrase-example">${exampleMarkup(inContext(q,1))}${listenControl(q,1)}</div>${replyAction(q,1)}${q.usage ? `<p class="usage-note">${esc(q.usage)}${korean(q.ko.usage)}</p>` : ""}</details>` : ""}`;
  return `<article class="phrase-card ${q.mode}" data-entry="${q.id}">
    <div class="phrase-top"><span class="phrasebook-kind">${bilingual(...entryTypes[q.type].badge)}</span><div class="phrase-card-actions">${studyListControl(q,picked.has(q.id))}${saveControl(q,true)}</div></div>
    <div class="phrase-mastery">${trainingUI.badge(q.id)}<button class="text-button" data-act="start" data-kind="personal" data-id="${q.id}">${bilingual("Use it in a sentence","내 문장으로 말하기")}</button></div>
    <div class="phrase-term"><h2 tabindex="-1"><span lang="en">${esc(q.term)}</span>${recall ? "" : korean(familiarMeaning(q)?.ko || q.ko.term)}</h2>${pronounceControl(q)}</div>
    <div class="entry-meta">${esc(bilingual(...levels[q.level]))} <i>·</i> ${esc(bilingual(...topics[q.topic].slice(0,2)))} ${browseOrder()?.by === "frequency" ? observedFrequency(q) : frequencyTag(q)}</div>
    ${recall ? `<details class="phrase-reveal" data-reveal="${q.id}" ${library.openCards.has(q.id) ? "open" : ""}><summary>${bilingual("Meaning & example","뜻과 예문")}${icon("chevron",15)}</summary><div class="phrase-answer">${meaning}</div></details>` : `<div class="phrase-answer">${meaning}</div>`}
    ${rating ? `<p class="entry-review">${icon("cards",14)}${esc(cardStatus(rating))}</p>` : ""}
  </article>`;
}

function emptyPhrasebook() {
  if (prefs.library.studyHistory.join() === "unpracticed") {
    const total = libraryMatches({...prefs.library,studyHistory:[]}).length;
    if (total) return `<div class="empty phrasebook-empty"><span class="empty-icon">${icon("check",26)}</span>
      <h2>${bilingual("You’ve practiced every matching entry","선택한 항목을 모두 연습했어요")}</h2>
      <p>${bilingual("You’ve covered " + number.format(total) + (total === 1 ? " entry" : " entries") + " with these filters.","현재 조건에 맞는 " + number.format(total) + "개를 모두 한 번 이상 연습했어요.")}</p>
      <button class="button subtle" type="button" data-act="include-practiced">${bilingual("Review these entries","이 항목 다시 보기")}</button></div>`;
  }
  const source = prefs.library.sources.join();
  const cases = {
    bookmarks:{empty:!getSaved().length,icon:"bookmark",title:bilingual("No bookmarks yet","북마크가 아직 없어요"),detail:bilingual("Use the bookmark icon on any entry to keep it here.","카드의 북마크 버튼을 누르면 여기에 저장돼요.")},
    mistakes:{empty:!getMistakes().size,icon:"retry",title:bilingual("Your mistake notebook is empty","아직 오답이 없어요"),detail:bilingual("Missed questions appear here for another try.","퀴즈에서 틀린 문제를 여기서 다시 풀 수 있어요.")},
    "study-list":{empty:!getStudyList().length,icon:"list",title:bilingual("Your study list is empty","학습 목록이 비어 있어요"),detail:bilingual("Tap + on any card to add it to your next practice set.","카드의 + 버튼을 누르면 다음 연습에 넣을 수 있어요.")}
  };
  const state = Object.hasOwn(cases,source) && cases[source].empty ? cases[source] : null;
  return `<div class="empty phrasebook-empty"><span class="empty-icon">${icon(state?.icon || "search",26)}</span>
    <h2>${state?.title ?? bilingual("No matching entries","조건에 맞는 항목이 없어요")}</h2>
    <p>${state?.detail ?? bilingual("Try another word or change your filters.","다른 단어를 검색하거나 필터를 바꿔 보세요.")}</p>
    ${source === "mistakes" && state ? `<a class="button subtle" href="#practice">${bilingual("Go to practice","연습실로")}</a>` : `<button class="button subtle" type="button" data-act="clear-search">${bilingual("Browse all entries","전체 항목 보기")}</button>`}</div>`;
}

function libraryContent(previousCount = 0) {
  const target = document.querySelector("#library-content");
  if (!target) return;
  const matches = libraryMatches();
  const status = document.getElementById("phrasebook-results-status");
  const resultCount = matchingCount(matches.length);
  if (status.textContent !== resultCount) status.textContent = resultCount;
  if (!matches.length) {
    document.querySelector("#library-practice").innerHTML = collectionPractice(matches);
    target.innerHTML = emptyPhrasebook();
    return;
  }
  const visible = phrasebookOrder.arrange(matches,browseOrder()).slice(0,library.limit);
  const picked = new Set(getStudyList()), recall = profile.meta("phrasebookRecall") === true;
  const grid = target.querySelector("#phrase-grid");
  if (previousCount && grid?.childElementCount === previousCount && visible.length >= previousCount &&
      visible.slice(0,previousCount).every((q,index) => grid.children[index].dataset.entry === q.id)) {
    grid.insertAdjacentHTML("beforeend",visible.slice(previousCount).map(q => phraseCard(q,picked,recall)).join(""));
    target.querySelector(".browse-count").innerHTML = browseCount(visible.length,matches.length);
    if (visible.length === matches.length) target.querySelector(".more")?.remove();
    return;
  }
  document.querySelector("#library-practice").innerHTML = collectionPractice(matches);
  target.innerHTML = browseToolbar(visible.length,matches.length,visible[0].id) + `
    <div class="phrase-grid" id="phrase-grid">${visible.map(q => phraseCard(q,picked,recall)).join("")}</div>
    ${matches.length > visible.length ? `<div class="more"><button class="button subtle" type="button" data-act="more" aria-controls="phrase-grid">${bilingual("Show more entries","항목 더 보기")}</button></div>` : ""}`;
}

function cardsPage() {
  const counts = collectionCounts();
  const config = prefs.cards;
  const pool = matchingEntries(config,questions,false), count = setSize(config.length,pool.length);
  const paused = pausedCards();
  return `${pageHeading(bilingual("Flashcards","플래시카드"),bilingual("Recall the word, turn the card over, then choose what to study again.","뜻을 떠올리고 카드를 뒤집은 뒤, 다시 볼 단어를 고르세요."))}
    <section class="card-builder"><header><span class="card-mark">${icon("cards",29)}</span><h2>${bilingual("Build a card deck","카드 세트 만들기")}</h2></header>
      <fieldset class="skill-select"><legend>${bilingual("Study from","학습할 항목")}</legend><div class="chips">${chips("cards","sources",counts)}</div></fieldset>
      <div class="builder-fields">${["levels","types","topics","situations","moves","frequencies","examples","studyHistory","quizHistory",...toneFields(config),"fronts"].map(f => configPicker("cards",f)).join("")}${config.sources.includes("mistakes") ? configPicker("cards","status") : ""}</div>
      <div class="builder-footer"><div class="set-size">${configPicker("cards","length")}<span class="match-count">${matchingCount(pool.length)}</span></div>
        <button class="button primary" type="button" data-act="start-cards" data-area="cards" ${count ? "" : "disabled"}>${icon("play",16)}${bilingual("Study " + number.format(count) + (count === 1 ? " card" : " cards"),"카드 " + number.format(count) + "장 학습")}</button></div>
      ${!count ? `<p class="card-help">${config.sources.includes("learning") || config.sources.includes("due") ? "No cards to review in this selection. Choose All entries to study new cards." : "Try another source or change your filters."}</p>` : ""}
    </section>
    <details class="review-timing"><summary>${bilingual("When will my cards come back?","언제 다시 복습하나요?")}</summary><p>${bilingual("Study again puts a card first in your next deck. Know it schedules the next review in 1, 3, 7, 14, 30, then 60 days as you remember it on different days.","‘다시 볼래요’를 고르면 다음 세트에서 먼저 나와요. 다른 날에도 계속 ‘알아요’를 고르면 복습 간격이 1일, 3일, 7일, 14일, 30일, 60일로 늘어나요.")}</p></details>
    ${paused.length ? `<section class="recent"><h2 class="section-title">${bilingual("Paused decks","학습 중인 카드 세트")}</h2><div class="history-list">${paused.map(s => `<a class="history-row" href="#cards/${esc(s.id)}"><span class="history-mark">${icon("cards",20)}</span><span><strong>${esc(byId[s.cards[s.ratings.length]].term)}</strong><small>${bilingual("Next card","다음 카드")} · ${dates().short.format(new Date(s.started))}</small></span><b>${s.ratings.length} / ${number.format(s.cards.length)}</b></a>`).join("")}</div></section>` : ""}`;
}
function cardSession(s) {
  const index = s.ratings.length;
  const backTo = s.area === "library" ? "#phrasebook" : s.area === "practice" ? "#practice" : "#cards";
  if (s.finished) {
    const again = s.ratings.filter(t => t < 0).length;
    const remaining = s.cards.filter((id,i) => s.ratings[i] < 0 && getCardRatings().get(canonicalId(id))?.state === "learning").length;
    return `<div class="study-shell"><span class="eyebrow">${icon("cards",18)}${bilingual("Flashcards","플래시카드")}</span><h1 class="study-title">${bilingual("Deck complete","카드 학습 완료")}</h1>
      <div class="flash-result"><div><span>${bilingual("Know it","알아요")}</span><strong>${number.format(index - again)}</strong></div><div><span>${bilingual("Study again","다시 볼래요")}</span><strong>${number.format(again)}</strong></div></div>
      <div class="result-actions">${remaining ? `<button type="button" class="button primary" data-act="repeat-cards" data-id="${s.id}">${icon("retry",16)}${bilingual(remaining === 1 ? "Review this card" : "Review these " + number.format(remaining) + " cards","다시 볼 카드 " + number.format(remaining) + "장 복습")}</button>` : ""}
        ${again ? `<a class="button subtle" href="#review">${icon("calendar",16)}${bilingual("See scheduled reviews","복습 일정 보기")}</a>` : ""}<a class="button subtle" href="${backTo}">${s.area === "library" ? bilingual("Back to phrasebook","표현집으로") : s.area === "practice" ? bilingual("Back to practice","연습실로") : bilingual("Back to flashcards","카드 목록으로")}</a><a class="button subtle" href="#phrasebook/learning">${bilingual("View words to study again","다시 볼 단어 모아보기")}</a></div></div>`;
  }
  const q = byId[s.cards[index]];
  const fromKorean = s.fronts[index % s.fronts.length] === "ko-en";
  const front = fromKorean ? q.ko.term : q.term, back = fromKorean ? q.term : q.ko.term;
  const promptLanguage = fromKorean ? "한국어" : "English", answerLanguage = fromKorean ? "English" : "한국어";
  const reviewDate = getCardRatings().get(canonicalId(q.id));
  const tools = canSpeak && (s.revealed || !fromKorean) ? `<button type="button" class="round-button" data-act="pronounce" data-id="${q.id}" aria-label="Listen to the English term" title="Listen to the English term">${icon("audio",19)}</button>` : "";
  return `<div class="study-shell flash-shell" data-cardset="${s.id}" data-index="${index}">
    <div class="study-top"><span class="eyebrow">${icon("cards",18)}${bilingual("Flashcards","플래시카드")}</span><a href="${backTo}" class="pause-link">${icon("pause",15)}${bilingual("Pause deck","잠시 멈추기")}</a></div>
    <h1 class="study-title">${bilingual("Card practice","카드 학습")}</h1>
    <div class="question-position"><span>Card <b>${index + 1}</b> of ${number.format(s.cards.length)}</span><span>${esc(bilingual(...levels[q.level]))} · ${esc(bilingual(...topics[q.topic].slice(0,2)))}</span></div>
    <progress class="long-progress" value="${index}" max="${s.cards.length}" aria-label="Flashcard progress"></progress>
    <section class="study-card ${s.revealed ? "revealed" : ""}" aria-label="Flashcard"><div class="card-top"><span class="type-label ${q.mode}"><span></span>${bilingual(...entryTypes[q.type].badge)}</span>${frequencyTag(q)}${saveControl(q,true,!s.revealed)}</div>
      <div class="flash-word"><span class="eyebrow">${promptLanguage}</span><h2 lang="${fromKorean ? "ko" : "en"}">${esc(front)}</h2>${tools}</div>${!fromKorean && !s.revealed ? contextCue(q) : ""}
      ${s.revealed ? `<div class="card-answer" aria-live="polite"><span class="eyebrow">${answerLanguage}</span><h3 lang="${fromKorean ? "en" : "ko"}">${esc(back)}</h3>${senseNote(q) || `<p>${esc(q.meaning)}${q.ko.meaning !== q.ko.term ? korean(q.ko.meaning) : ""}</p>`}
        <div class="phrase-example">${exampleMarkup(q)}${listenControl(q)}</div>${toneComparison(q)}</div>` : ""}
      <div class="turn-card"><button type="button" class="button subtle" data-act="flip">${icon("retry",16)}${s.revealed ? bilingual("Show front","앞면 보기") : bilingual("Show answer","정답 보기")}</button></div>
    </section><div class="card-ratings"><button type="button" class="rate-again" data-act="rate" data-value="learning">${icon("retry",17)}${bilingual("Study again","다시 볼래요")}</button><button type="button" class="rate-known" data-act="rate" data-value="known">${icon("check",17)}${bilingual("Know it","알아요")}</button></div>
    <div class="card-foot"><span>${reviewDate ? esc(cardStatus(reviewDate)) : bilingual("New card","새 카드")}</span><span class="keyboard-note">${bilingual("Space to flip · ← Study again · → Know it","스페이스바로 뒤집기 · ← 다시 보기 · → 알아요")}</span></div></div>`;
}
function dayOffset(offset) { return new Date(Date.parse(dateKey() + "T12:00:00+09:00") + offset * 86400000); }

function sessionTitle(a) {
  if (Object.hasOwn(labLabels,a.kind) || a.kind==="shadow-collection") return kindLabel(a.kind);
  if (a.kind === "training") return bilingual("Daily training","맞춤 일일 연습");
  if (a.kind === "roleplay") return bilingual(...storyById.get(a.sourceId).title);
  if (["personal","stage-practice"].includes(a.kind)) return bilingual("In your own words","내 문장으로 말하기");
  if (["checkpoint","skill-practice"].includes(a.kind) && validTrack(a.sourceId)) {
    const [en,ko] = skillTracks[a.sourceId].label;
    return a.kind === "checkpoint" ? bilingual(en + " skill check",ko + " 영역 점검") : bilingual(en + " goal practice",ko + " 목표 연습");
  }
  if (a.kind === "listening-lesson" && Object.hasOwn(listeningLessons,a.sourceId)) return bilingual(...listeningLessons[a.sourceId].title);
  if (a.kind === "memory-review") return bilingual("Scheduled review","예정된 복습");
  if (a.kind === "reply-review") return bilingual("Speak the replies","대답 소리 내어 말하기");
  if (a.kind === "listening-review") return bilingual("Listening review","듣기로 복습");
  if (a.kind === "listening" || a.kind === "listening-collection") return bilingual("Listening practice","듣기 연습");
  if (a.kind === "exam-practice") return bilingual("Exam follow-up practice","시험 맞춤 연습");
  if (a.kind === "exam") return bilingual("English skill check","영어 실력 점검");
  if (a.kind === "paired-collection") return bilingual("Two situations","두 상황으로 말하기");
  if (["speaking","speaking-collection"].includes(a.kind)) return bilingual(...activities.speaking.name);
  if (a.title === "Tone practice") return bilingual("Tone practice","말투 연습");
  if (a.kind === "reply") return bilingual("Practice this reply","이 대답 연습하기");
  if (a.kind === "mistake" || a.kind === "review") return bilingual(a.title,"다시 연습하기");
  const translated = {"Your practice set":"내 연습 세트","Phrasebook practice":"표현집 연습","Bookmark practice":"북마크 연습","Study list practice":"학습 목록 연습","Mistake notebook":"오답노트","Daily frequency mix":"오늘의 빈도별 퀴즈"};
  return bilingual(a.title,translated[a.title]);
}
const sessionKinds = {"memory-review":["Memory check","기억 점검"],checkpoint:["Skill check","영역 점검"],"skill-practice":["Goal practice","목표 연습"],"exam-practice":["Exam follow-up","시험 맞춤 연습"],exam:["Proficiency exam","영어 실력 시험"],daily:["Daily mix","오늘의 퀴즈"],mix:["Mixed practice","맞춤 연습"],collection:["Phrasebook practice","표현집 연습"],
  review:["Mistake review","오답 복습"],saved:["Bookmarks","북마크"],mistake:["Mistake review","오답 복습"]};
function kindLabel(kind) {
  if (kind==="shadow-collection") return lab.title("shadowing");
  if (Object.hasOwn(labLabels,kind)) return lab.title(kind);
  if (kind==="roleplay") return bilingual("Roleplay","역할극");
  if (kind==="training") return bilingual("Daily training","맞춤 일일 연습");
  if (["personal","stage-practice"].includes(kind)) return bilingual("Word mastery","표현 숙련도");
  if (kind.startsWith("listening")) return bilingual("Listening","듣기");
  if (["speaking","speaking-collection","paired-collection","reply","reply-review"].includes(kind)) return bilingual("Sentence practice","문장 연습");
  return modes[kind] ? bilingual(modes[kind].title,skillKorean[kind]) : bilingual(...(sessionKinds[kind] || ["Practice","연습"]));
}

function progressPage() {
  const records = history(), completedDecks = completedCardSets();
  let total = 0, correct = 0, spoken = 0, ready = 0;
  for (const session of records) {
    session.answers.forEach((answer,index) => {
      if (session.deck[index].form === "sentence") { spoken++; if (answer === 0) ready++; }
      else { total++; if (answer === 0) correct++; }
    });
  }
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
    for (const a of records) a.deck.forEach((item, i) => { if (item.form !== "sentence" && byId[item.id].mode === key) { n++; if (a.answers[i] === 0) right++; } });
    const pct = n ? Math.round(right / n * 100) : 0;
    return `<div class="skill-stat ${key}"><div><span>${bilingual(mode.title,skillKorean[key])}</span><span>${n ? pct + "%" : bilingual("No answers yet","아직 푼 문제가 없어요")}</span></div><div class="track"><i style="width:${pct}%"></i></div></div>`;
  }).join("");
  const sessions = [
    ...records.map(a => ({time:a.finished,href:"#results/" + a.id,title:sessionTitle(a),kind:kindLabel(a.kind),
      symbol:modes[a.kind]?.icon || (a.kind === "daily" ? "sun" : a.deck.every(item => isListening(item.form)) ? "headphones" : a.deck.every(item => item.form === "sentence") ? "chat" : "book"),
      count:score(a) + " / " + a.deck.length})),
    ...completedDecks.map(s => ({time:s.finished,href:"#cards/" + s.id,title:bilingual("Flashcard practice","플래시카드 학습"),kind:bilingual("Cards studied","학습한 카드"),
      symbol:"cards",count:number.format(s.ratings.length) + bilingual(" cards","장")}))
  ].sort((a,b) => b.time - a.time);
  const historyRows = sessions.map(s => `<a href="${esc(s.href)}" class="history-row"><span class="history-mark">${icon(s.symbol,22)}</span><span><strong>${esc(s.title)}</strong>
    <small>${dates().short.format(new Date(s.time))} · ${esc(s.kind)}</small></span><b>${esc(s.count)}</b></a>`).join("");
  return `${pageHeading(bilingual("Your progress","학습 기록"),bilingual("Your practice levels, exam scores, and study history.","나의 학습 레벨, 시험 점수와 학습 기록을 확인하세요."),`<a class="button subtle small" href="#account">${icon("user",16)}${profile.user() ? bilingual("My account","내 계정") : bilingual("Sync your progress","학습 기록 동기화")}</a>`)}
    ${trainingUI.shortcuts()}
    ${lab.shortcuts()}
    ${goalUI.summary(skillHistory(records),prefs.targets)}
    ${journeyUI.journeyStrip(journey(),records)}
    <details class="xp-guide" data-disclosure id="xp-guide"><summary>${bilingual("How do I earn XP?","XP는 어떻게 모으나요?")}</summary>
    <p>${bilingual("A correct quiz answer earns 10 XP, a speaking prompt marked ready earns 8, and a known flashcard earns 6. Any other graded attempt earns 4. Each item keeps its highest award for the day. Practice five different items to earn a 20 XP bonus. Your daily goal resets at midnight in Korea.","퀴즈 정답은 10 XP, 말할 수 있다고 평가한 문장은 8 XP, 아는 플래시카드는 6 XP예요. 그 외에 채점한 항목은 4 XP를 받아요. 같은 항목은 하루에 가장 높은 점수만 반영해요. 서로 다른 5개를 연습하면 20 XP 보너스를 받고, 오늘의 목표는 한국 시간 자정에 새로 시작해요.")}</p></details>
    <div class="stats-grid progress-stats">
      <div class="stat"><span>${icon("list",19)}${bilingual("Sessions completed","완료한 세션")}</span><strong>${number.format(sessions.length)}</strong></div>
      <div class="stat"><span>${icon("check",19)}${bilingual("Quiz accuracy","퀴즈 정답률")}</span><strong>${total ? Math.round(correct / total * 100) + "%" : "—"}</strong><small>${bilingual(correct + " of " + total + " correct",total + "문제 중 " + correct + "개 정답")}</small></div>
      <div class="stat"><span>${icon("chat",19)}${bilingual("Speaking practice","문장 연습")}</span><strong>${number.format(spoken)}</strong><small>${bilingual(ready + " marked ready to say","말할 수 있는 문장 " + ready + "개")}</small></div>
      <div class="stat"><span>${icon("flame",19)}${bilingual("Current streak","연속 학습")}</span><strong>${streak} <small>${bilingual(streak === 1 ? "day" : "days","일")}</small></strong></div>
    </div>
    ${reviewLinks()}
    ${listeningUI.report(listeningStats(attempts()))}
    <section class="card-progress"><h2 class="section-title">${bilingual("Flashcard review","플래시카드 복습")}</h2><div class="pile-links">${[["learning","Study again"],["due","Due now"],["known","Known"]].map(([id,label]) => `<a href="#cards/${id}"><span>${bilingual(label,filterTables.sources[id][1])}</span><strong>${number.format(cardCounts[id])}</strong></a>`).join("")}</div></section>
    <div class="progress-grid">
      <section class="panel"><h2>${bilingual("Last 7 days","최근 7일")}</h2><p class="panel-caption">${bilingual("Quiz answers, speaking prompts, and flashcards studied","완료한 퀴즈 문항, 문장 연습, 학습한 플래시카드")}</p>
        <div class="week-chart">${week.map((d,i) => `<div class="day-bar ${i === 6 ? "is-today" : ""}" aria-label="${dates().long.format(d.date)} · ${bilingual(d.count + " items studied",d.count + "개 학습")}"><span>${d.count}</span><div class="bar-space"><i style="height:${Math.max(2, d.count / max * 100)}%;opacity:${d.count ? "1" : ".22"}"></i></div><small>${dates().weekday.format(d.date)}</small></div>`).join("")}</div>
      </section>
      <section class="panel"><h2>${bilingual("Accuracy by skill","유형별 정답률")}</h2><p class="panel-caption">${bilingual("Includes daily mixes and review sessions","오늘의 퀴즈와 복습 세트를 포함해요.")}</p>${skillRows}</section>
    </div>
    <section class="recent"><h2 class="section-title">${bilingual("Session history","세션 기록")}</h2>${sessions.length ? `<div class="history-list">${historyRows}</div>` : `<div class="empty compact"><h3>${bilingual("Your first session starts here","첫 세션을 시작해 보세요")}</h3><p>${bilingual("Finish a quiz, speaking set, or flashcard deck to revisit it here.","퀴즈, 문장 연습, 플래시카드 세트를 마치면 여기서 다시 볼 수 있어요.")}</p><button type="button" class="button primary" data-act="start" data-kind="daily">${icon("play",15)}${bilingual("Start daily mix","오늘의 퀴즈 시작")}</button></div>`}</section>`;
}

function markedLine(q) {
  return `${esc(q.before)}<mark>${esc(q.surface)}</mark>${esc(q.after)}`;
}
function partnerTurn(q,item) {
  const {partner,partnerKo} = q.dialogue;
  const listen = canSpeak || item.turn ? `<button class="round-button" type="button" data-act="voice" data-turn="${item.turn || ""}" data-value="partner" data-id="${q.id}" data-sample="${item.sample ?? 0}" aria-label="${bilingual("Listen to your partner","상대방 대사 듣기")}">${icon("audio",16)}</button>` : "";
  return `<div class="partner-turn"><div class="turn-label">${icon("chat",16)}${bilingual("Your partner","상대방")}${listen}</div><p lang="en">${esc(partner)}</p>${korean(partnerKo)}</div>`;
}
function sceneText(q,item,practiceCue = false) {
  if (q.translate) return `<p class="quiz-term" lang="ko">${esc(q.ko.term)}</p><p class="train-note">${esc(q.meaning)}</p>`;
  if (q.goal) return `<div class="sentence-cue">${q.turn || item.spontaneous ? partnerTurn(q,item) : ""}
    <div class="cue-turn"><span class="turn-label">${bilingual("Your task","내 대답의 목표")}</span><p>${esc(bilingual(...q.goal))}</p>
    ${q.personal || item.spontaneous ? `<p class="personal-clue">${q.personal ? bilingual("Use the expression meaning","이 뜻에 맞는 표현을 써 보세요")+" · " : ""}<strong lang="ko">${esc(q.ko.term)}</strong></p>`:""}</div></div>`;
  if (isListening(item.form)) return `<div class="listen-text">${listeningUI.transcript(q.lines)}</div>`;
  if (item.form === "sentence") {
    const d = q.dialogue, toggle = d && practiceCue;
    const showCue = !toggle || showDialogueCue();
    return `<div class="sentence-cue">${d ? partnerTurn(q,item) : ""}
      <div class="cue-turn"><div class="cue-heading"><span class="turn-label">${d ? bilingual("Your reply","내 대답") : bilingual("Say this in English","영어로 말해 보세요")}</span>
        ${toggle ? `<button type="button" class="cue-toggle" data-act="toggle-cue" aria-expanded="${showCue}" aria-controls="reply-cue">${showCue ? bilingual("Hide Korean cue","한국어 힌트 숨기기") : bilingual("Show Korean cue","한국어 힌트 보기")}</button>` : ""}</div>
        ${showCue ? `<p${toggle ? ' id="reply-cue"' : ""} lang="ko">${esc(q.scene)}</p>` : `<span id="reply-cue" hidden></span><p class="open-reply">${bilingual("Answer your partner in your own words.","자신의 말로 상대방에게 답해 보세요.")}</p>`}</div></div>`;
  }
  if (item.form === "tone") return `<div class="tone-partner">${partnerTurn(q,item)}</div>`;
  if (Object.hasOwn(wordFormats,item.form)) return `<p class="quiz-term" lang="${item.form === "ko-en" ? "ko" : "en"}">${esc(q.scene)}</p>${["en-ko","definition"].includes(item.form)?contextCue(q):""}`;
  if (item.form === "contrast") {
    const other = inContext(byId[item.peers[0]],item.peerSamples?.[0]);
    return [q,other].map((entry,i) => `<p class="scene-line"><span class="line-no">${i+1}</span><span>${markedLine(entry)}${korean(entry.ko.example)}</span></p>`).join("");
  }
  const text = item.form === "meaning" ? markedLine(q) : item.form === "gap" || item.form === "recall"
    ? `${esc(q.before)}<span class="gap-space" aria-label="blank">____</span>${esc(q.after)}` : esc(q.scene);
  return `<p>${text}${korean(q.ko.scene)}</p>`;
}
function reasoning(q,item,answer) {
  if (item.form==="nuance") return lab.comparison(item.id);
  if (familiarMeaning(q) && ["en-ko","ko-en","definition","listen-word"].includes(item.form)) return senseNote(q);
  if (item.form === "sentence") return "";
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
  if (q.form === "tone") return `<p class="answer-detail"><span>${bilingual(...tones[q.tone.key].slice(0,2))}</span><strong lang="en">${esc(q.options[0])}</strong>${korean(q.ko.options[0])}</p>`;
  if (q.form === "sentence") return `<p class="answer-detail"><span>${q.personal?bilingual("A separate example","다른 상황에서 쓴 예시"):bilingual("One way to say it","이렇게 말할 수 있어요")}</span>${q.personal && q.dialogue ? `<span lang="en">${esc(q.dialogue.partner)}</span>${korean(q.dialogue.partnerKo)}`:""}<strong lang="en">${esc(q.model)}</strong>${korean(q.scene)}</p>
    <p class="target-check"><b lang="en">${esc(q.term)}</b> · ${esc(bilingual(q.meaning,q.ko.term))}</p>
    ${q.tip?`<p class="usage-note">${esc(q.tip[0])}${korean(q.tip[1])}</p>`:""}`;
  if (isListening(q.form)) return `<p class="answer-detail"><span>${bilingual("Meaning in Korean","한국어 뜻")}</span><strong lang="ko">${esc(q.options[0])}</strong></p>`;
  if (isTranslation(q.form)) {
    return `<p class="answer-detail"><span>${bilingual("Matching pair","같은 뜻의 표현")}</span><strong lang="en">${esc(q.term)}</strong><strong lang="ko">${esc(q.ko.term)}</strong></p>`;
  }
  return `<p class="answer-detail"><span>${q.form === "recall" ? bilingual("Target wording","목표 표현") : bilingual("Best answer","정답")}</span><strong>${esc(q.options[0])}</strong>${korean(q.ko.options[0])}</p>`;
}
function exampleTools(q,item) {
  if (isListening(item.form) && recordedAudio(item)) return `<div class="entry-tools"><button type="button" class="button subtle small" data-act="listen" data-id="${esc(item.id)}" data-sample="${item.sample || 0}">${icon("audio",16)}${bilingual("Hear the exchange again","대화 다시 듣기")}</button>${saveControl(q)}</div>`;
  if (item.form === "tone") {
    const audio = canSpeak ? [["model",bilingual("Original reply","원래 대답")],["alternate",bilingual(...tones[q.tone.key].slice(0,2))]].map(([part,label]) => `<button type="button" class="button subtle small audio-action" data-act="voice" data-value="${part}" data-id="${q.id}">${icon("audio",15)}${esc(label)}</button>`).join("") : "";
    return `<div class="entry-tools">${audio}${saveControl(q)}</div>`;
  }
  if (item.form === "sentence") return `${toneComparison(q)}<div class="entry-tools">${modelAudio(q,item)}${saveControl(q)}</div>`;
  return `${exampleMarkup(q)}<div class="entry-tools">${listenControl(q,item.sample)}${saveControl(q)}</div>`;
}

function modelAudio(q,item) {
  if (!canSpeak && !item.turn) return "";
  return ["model","slow"].map(mode => `<button type="button" class="button subtle small audio-action" data-act="voice" data-turn="${item.turn || ""}" data-value="${mode}" data-id="${q.id}" data-sample="${item.sample ?? 0}">${icon(mode === "slow" ? "clock" : "audio",16)}${mode === "slow" ? bilingual("Listen slowly","천천히 듣기") : bilingual("Listen","듣기")}</button>`).join("");
}

function recorderControls() {
  const {supported,phase,url} = recorder.state();
  if (!supported) return "";
  const copy = {idle:["Record my reply","내 대답 녹음"],requesting:["Waiting for microphone…","마이크 연결 중…"],recording:["Stop recording","녹음 마치기"],
    stopping:["Preparing playback…","재생 준비 중…"],ready:["Record again","다시 녹음"],unavailable:["Try microphone again","마이크 다시 시도"]};
  return `<div class="recorder-controls"><button type="button" class="button subtle small record-button" data-act="record" aria-label="${bilingual(...copy[phase])}" ${["requesting","stopping"].includes(phase) ? "disabled" : ""}>${icon(phase === "recording" ? "pause" : "mic",16)}${bilingual(...copy[phase])}</button>
    ${phase === "ready" ? `<audio controls preload="metadata" src="${esc(url)}" aria-label="${bilingual("Play your recording","내 녹음 듣기")}"></audio>` : ""}
    <small role="status">${phase === "unavailable" ? bilingual("Microphone unavailable. You can still speak aloud or type.","마이크를 사용할 수 없어요. 소리 내어 말하거나 영어로 적을 수 있어요.") :
      phase === "recording" ? bilingual("Recording · up to one minute","녹음 중 · 최대 1분") :
      phase === "requesting" || phase === "stopping" ? "" : bilingual("Audio stays on this question.","녹음은 이 문제에서만 들을 수 있어요.")}</small></div>`;
}
function refreshRecorder() {
  const slot = main.querySelector("#local-recording");
  if (!slot) return;
  const focused = slot.contains(document.activeElement);
  slot.innerHTML = recorderControls();
  if (focused) (slot.querySelector("button:not(:disabled)") || slot).focus({preventScroll:true});
}
function sentencePanel(a,q,item) {
  const revealed = a.revealedIndex === a.index;
  const paired = a.kind === "paired-collection", second = a.index % 2 === 1;
  const situation = second ? bilingual("Situation 2 of 2 · Use the same expression again","두 번째 상황 · 같은 표현을 다시 써 보세요")
    : bilingual("Situation 1 of 2 · Reply in your own words","첫 번째 상황 · 내 말로 대답해 보세요");
  const hint = (paired || q.goal) && !revealed ? `<details class="speaking-hint"><summary>${bilingual("Show target word or expression","연습할 단어·표현 보기")}</summary><strong lang="en">${esc(q.term)}</strong>${korean(q.ko.term)}</details>` : "";
  const needsPath = a.kind==="roleplay" && a.index===0 && !Number.isInteger(a.path) ? "disabled" : "";
  const note = paired && second && revealed && q.usage ? `<p class="usage-note">${esc(q.usage)}${korean(q.ko.usage)}</p>` : "";
  return `<section class="question-panel sentence-panel" aria-label="${bilingual("Sentence practice","문장 연습")}">
    ${paired ? `<p class="pair-situation">${situation}</p>` : ""}
    ${sceneText(q,item,!revealed)}
    ${hint}
    ${revealed ? `<div class="model-compare" tabindex="-1" id="sentence-model">${a.draft?.trim() ? `<p class="your-version"><span>${bilingual("Your version","내가 쓴 문장")}</span><span lang="en">${esc(a.draft.trim())}</span></p>` : ""}
      ${modelAnswer(q)}${note}<div class="entry-tools">${modelAudio(q,item)}<button class="button subtle small" data-act="coach-draft">${bilingual("Open in AI coach","AI 코치에서 다듬기")}</button></div>${toneComparison(q)}<div id="local-recording" tabindex="-1">${recorderControls()}</div></div>
      ${trainingUI.branches(a)}
      <div class="sentence-decision"><p>${bilingual("How did you answer before seeing the example?","예시를 보기 전에 어떻게 대답했나요?")}</p>
      ${a.hints?.[a.index]?`<p class="train-note">${bilingual("You opened the target hint. Try again later without it to build mastery.","목표 표현 힌트를 봤어요. 다음에는 힌트 없이 말해 보세요.")}</p>`:""}
      <div class="decision-buttons"><button type="button" class="button subtle" data-act="sentence-rate" ${needsPath} data-value="again">${icon("retry",16)}${bilingual("Review again","다시 연습할래요")}</button>
      <button type="button" class="button subtle" data-act="sentence-rate" ${needsPath} data-value="ready">${bilingual("I got the idea across","뜻은 전달했어요")}</button>
      ${a.hints?.[a.index]?"":`<button type="button" class="button primary" data-act="sentence-rate" ${needsPath} data-value="independent">${icon("check",16)}${bilingual("I used the target on my own","목표 표현을 스스로 썼어요")}</button>`}</div></div>`
    : `<div class="sentence-compose"><label for="sentence-draft">${bilingual("Your English","내 영어 문장")}</label><p id="sentence-help">${bilingual("Say it aloud or type your version, then compare.","소리 내어 말하거나 영어로 적은 뒤 예문과 비교해 보세요.")}</p>
      <textarea id="sentence-draft" lang="en" maxlength="1000" rows="3" aria-describedby="sentence-help" autocomplete="off" placeholder="${bilingual("Write here if you like…","원하면 여기에 영어로 적으세요…")}">${esc(a.draft)}</textarea>
      <div id="local-recording" tabindex="-1">${recorderControls()}</div><button type="button" class="button primary" data-act="sentence-reveal">${icon("book",16)}${bilingual("Show example answer","영어 예문 보기")}</button></div>`}
  </section>`;
}
function quizPage(a) {
  const current = a.deck[a.index];
  const q = questionFor(current);
  const answered = a.answers[a.index] !== undefined;
  const selection = answered ? a.answers[a.index] : a.selected;
  const correct = selection === 0;
  const typed = q.form === "recall", listening = isListening(q.form);
  const pauseTarget = Object.hasOwn(labLabels,a.kind) ? "#"+a.kind : a.kind === "training" ? "#training" : a.kind === "roleplay" ? "#roleplays" : a.kind === "stage-practice" ? "#mastery" : a.kind === "personal" ? "#phrasebook" : a.kind === "memory-review" ? "#review" : a.kind === "reply-review" ? "#results/" + esc(a.sourceId) : a.kind === "skill-practice" ? "#goals/" + esc(a.sourceId) : a.kind === "listening-lesson" ? "#listen" : a.kind === "listening-review" ? "#results/" + esc(a.sourceId) : a.kind === "review" && a.sourceId ? "#results/" + esc(a.sourceId) : a.kind === "mistake" ? "#phrasebook/mistakes" : ["saved","reply",...collectionKinds].includes(a.kind) ? "#phrasebook" : "#practice";
  const segments = a.deck.length <= 24 ? `<div class="segments" aria-hidden="true">${a.deck.map((_,i) => `<i class="${i < a.index || (i === a.index && answered) ? "done" : i === a.index ? "current" : ""}"></i>`).join("")}</div>` : `<progress class="long-progress" value="${a.index + Number(answered)}" max="${a.deck.length}" aria-label="Quiz progress"></progress>`;
  const shell = `<div class="study-shell" data-session="${esc(a.id)}" data-index="${a.index}">
    <div class="study-top"><span class="eyebrow">${icon(listening ? "headphones" : q.form === "sentence" ? "chat" : a.kind === "daily" ? "sun" : "book",17)}${kindLabel(a.kind)}</span><a class="pause-link" href="${pauseTarget}">${icon("pause",15)}${bilingual("Pause session","잠시 멈추기")}</a></div>
    <h1 class="study-title">${esc(sessionTitle(a))}</h1><p class="study-meta">${current.form==="nuance"?bilingual("Compare meaning and tone","의미와 말투 비교"):esc(bilingual(...levels[q.level]))+" · "+esc(bilingual(...topics[q.topic].slice(0,2)))}</p>
    ${trainingUI.context(a)}${q.setup && a.kind!=="roleplay"?`<p class="train-context">${esc(bilingual(...q.setup))}</p>`:""}${selectionDetails(a)}<div class="question-position"><span>${bilingual("Question","문제")} <b>${a.index + 1}</b> / ${number.format(a.deck.length)}</span><div class="question-tools">${current.form==="nuance"?"":`<span class="type-label ${q.mode}"><span></span>${bilingual(...entryTypes[q.type].badge)}</span>${saveControl(q,true,!answered)}`}</div></div>${segments}`;
  if (current.shadow) return shell + lab.shadowPanel(a,q,current) + "</div>";
  if (q.form === "sentence") return shell + sentencePanel(a,q,current) + "</div>";
  const options = typed ? "" : current.order.map((choice,displayIndex) => {
    const right = answered && choice === 0;
    const wrong = answered && choice === selection && !right;
    return `<label class="option ${right ? "right" : wrong ? "wrong" : ""}"><input type="radio" name="choice" value="${choice}" ${selection === choice ? "checked" : ""} ${answered ? "disabled" : ""}>
      <span class="option-letter">${letters[displayIndex]}</span><span class="option-text" lang="${q.form === "en-ko" || listening ? "ko" : "en"}">${esc(q.options[choice])}${korean(q.ko.options[choice])}</span>
      ${right || wrong ? `<span class="option-result">${icon(right ? "check" : "cross",17)}<span class="sr">${right ? "Correct answer" : "Your answer, incorrect"}</span></span>` : ""}</label>`;
  }).join("");
  const targetWords = typed ? q.surface.trim().split(/\s+/) : [];
  const wordPattern = targetWords.map(w => w.replace(/[A-Za-zÀ-ž]+/g, word => word[0] + "•".repeat(Math.max(0,word.length - 1)))).join(" ");
  const written = typed ? `<label class="writing-label" for="written-answer">${bilingual("Your English answer · "+targetWords.length+(targetWords.length===1?" word":" words"),"영어 답변 · "+targetWords.length+"단어")}</label><input type="text" class="written-answer" id="written-answer" placeholder="${q.translate?bilingual("Type the English expression","영어 표현 입력"):"Type the missing words"}" maxlength="300" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(answered ? a.written?.[a.index] : a.draft)}" ${answered ? "disabled" : ""}>
    ${answered ? "" : `<details class="word-hint"><summary>${bilingual("Show word pattern","철자 힌트 보기")}</summary><p>${esc(wordPattern)}</p></details>`}` : "";
  const feedback = answered ? `<div class="feedback ${correct ? "positive" : "negative"}" tabindex="-1" id="feedback">
    <h3>${icon(correct ? "check" : "book",19)}${correct ? bilingual("That’s right.","맞았어요.") : typed ? bilingual("Compare your wording","표현을 비교해 보세요") : bilingual("A closer look","정답을 확인해 보세요")}</h3>
    ${!correct || typed || listening || q.form === "tone" || Object.hasOwn(wordFormats,q.form) ? modelAnswer(q) : ""}${reasoning(q,current,selection)}
    ${!correct ? `<a class="notebook-link" href="#phrasebook/mistakes">${bilingual("Open mistake notebook","오답노트 열기")}</a>` : ""}<div class="feedback-example">${exampleTools(q,current)}</div></div>` : "";
  return `${shell}
    <section class="question-panel">${listening ? listeningUI.controls(a,q,current,player) : `<div class="situation"><span class="eyebrow">${q.translate ? "한국어" : Object.hasOwn(wordFormats,q.form) ? (q.form === "ko-en" ? "한국어" : "English") : formats[q.form]?.[0] || "The situation"}</span>${sceneText(q,current)}
      ${q.hint ? `<div class="meaning-cue"><strong>Meaning</strong> ${esc(q.hint)}${korean(q.ko.hint)}</div>` : ""}</div>`}
      <fieldset class="answer-set" ${listening && !answered && !a.listenVia?.[a.index] ? "disabled" : ""}><legend>${esc(q.ask)}${korean(q.ko.ask)}</legend>${typed ? written : `<div class="options">${options}</div>`}</fieldset>
      ${feedback}<div class="quiz-actions">${typed && !answered ? `<button type="button" class="text-button" data-act="skip">${bilingual("Show target answer","정답 표현 보기")}</button>` : `<span class="keyboard-note">${answered ? "" : bilingual("Use A–" + letters[current.order.length - 1] + " to choose an answer.","A~" + letters[current.order.length - 1] + " 키로 답을 고를 수 있어요.")}</span>`}
        <button class="button primary" id="quiz-action" type="button" data-act="${answered ? "next" : "check"}" ${!answered && (typed ? !(a.draft || "").trim() : selection === null) ? "disabled" : ""}>${answered ? a.index + 1 === a.deck.length ? bilingual("See results","결과 보기") : bilingual("Next question","다음 문제") : bilingual("Check answer","정답 확인")}</button></div>
    </section></div>`;
}

function resultsPage(a) {
  const learning = journey();
  const returnToLibrary = a.kind === "reply" || collectionKinds.includes(a.kind);
  const correct = score(a);
  const missed = a.deck.length - correct;
  const produced = a.deck.filter(item => item.form === "sentence").length;
  const speakingOnly = produced === a.deck.length;
  const tracks = new Set(a.deck.map(practiceTrack).filter(Boolean));
  const reviewedTrack = tracks.size === 1 ? [...tracks][0] : "overall";
  const speakingSet = speakingFollowup(a);
  const listeningOnly = a.deck.every(item => isListening(item.form));
  if (reviewView.id !== a.id) reviewView = {id:a.id,limit:24};
  const review = a.deck.slice(0,reviewView.limit).map((item,i) => {
    const q = questionFor(item);
    const answer = a.answers[i];
    const sentence = item.form === "sentence";
    const userAnswer = sentence ? a.written?.[i] || bilingual("Spoken practice","말로 연습") : item.form === "recall" ? a.written?.[i] || "Skipped" : q.options[answer];
    return `<details class="review-row" ${answer !== 0 ? "open" : ""}><summary><span class="outcome ${answer === 0 ? "positive" : "negative"}">${icon(answer === 0 ? "check" : "retry",16)}</span><span>${esc(q.term)}</span>${["training","roleplay","personal","stage-practice"].includes(a.kind)?trainingUI.badge(q.id):""}<span class="sr">${sentence ? (answer === 0 ? "Could say it" : "Marked for review") : (answer === 0 ? "Correct" : "Missed")}</span>${icon("chevron",17)}</summary>
      <div class="review-body"><div class="review-scene">${sceneText(q,item)}</div>${q.hint ? `<p>${esc(q.hint)}${korean(q.ko.hint)}</p>` : ""}<p><strong>${esc(q.ask)}</strong>${korean(q.ko.ask)}</p>
      ${answer !== 0 || sentence ? `<p class="answer-detail"><span>${bilingual("Your answer","내 대답")}</span>${esc(userAnswer)}${sentence || item.form === "recall" ? "" : korean(q.ko.options[answer])}</p>` : ""}${modelAnswer(q)}${reasoning(q,item,answer)}${exampleTools(q,item)}</div></details>`;
  }).join("");
  return `<div class="study-shell" data-result="${esc(a.id)}"><span class="eyebrow">${icon("check",17)} ${bilingual("Session complete","학습 완료")}</span><h1 class="study-title">${esc(sessionTitle(a))}</h1>
    <section class="result-card"><div class="score-ring ${a.deck.length > 99 ? "large-score" : ""}" style="--percent:${correct / a.deck.length * 100}%"><span><b>${correct}</b> / ${a.deck.length}</span></div>
    <div><h2>${a.kind==="weekly"?bilingual("Weekly test complete","주간 시험 완료"):a.deck.every(item=>item.shadow)?bilingual("Shadowing self-check","섀도잉 자기 평가"):a.kind === "exam" ? bilingual("Exam score " + examResult(a).percent + "%","시험 점수 " + examResult(a).percent + "%") : a.kind === "checkpoint" ? bilingual("Skill check complete.","영역 점검을 마쳤어요.") : listeningOnly ? bilingual("Listening practice complete.","듣기 연습을 마쳤어요.") : speakingOnly ? bilingual("Speaking practice complete.","문장 연습을 마쳤어요.") : correct === a.deck.length ? bilingual("A perfect round.","모두 맞혔어요.") : correct === 0 ? bilingual("Time for a second look.","정답을 함께 살펴보세요.") : bilingual("Practice complete.","연습을 마쳤어요.")}</h2><p>${listeningOnly ? bilingual("You chose the correct Korean meaning for " + correct + " of " + a.deck.length + " items.",a.deck.length + "문제 중 " + correct + "문제에서 한국어 뜻을 맞혔어요.") : speakingOnly ? bilingual("You felt ready to say " + correct + " of " + a.deck.length + ". " + (missed ? "Your remaining prompts are in the mistake notebook." : "Your examples are saved in this session."),a.deck.length + "문장 중 " + correct + "문장을 말할 수 있다고 표시했어요. " + (missed ? "다시 연습할 문장은 오답노트에 있어요." : "이 세션에서 예문을 다시 볼 수 있어요.")) : produced ? bilingual("This result includes your self-rated speaking prompts.","직접 평가한 말하기 문항도 이 결과에 포함돼요.") : missed ? bilingual(`Review the reasoning behind ${missed === 1 ? "the question" : "the " + missed + " questions"} you missed.`, "틀린 " + missed + "문제의 대답과 해설을 확인해 보세요.") : bilingual("Revisit the explanations below and save the phrases you’d like to use.","아래 해설을 읽고 써 보고 싶은 표현을 북마크해 보세요.")}</p></div></section>
    ${lab.result(a)}${trainingUI.summary(a)}${selectionDetails(a)}
    ${a.kind === "memory-review" ? memoryUI.result(a,getReviewPlan()) : a.answers.some((answer,i)=>answer !== 0 && a.deck[i].form !== "sentence" && a.listenVia?.[i] !== "text") ? `<a class="quest-result" href="#review">${icon("calendar",17)}${bilingual("See when to revisit your missed items","틀린 항목의 복습 일정 보기")}</a>` : ""}
    ${a.kind!=="weekly" && (isAssessment(a.kind) || a.kind === "skill-practice") ? goalUI.result(a,skillHistory(history()),prefs.targets) : ""}
    ${a.kind === "exam" ? journeyUI.examDetails(examResult(a),a.id) : ""}
    ${listeningUI.report(listeningStats([a]),true)}
    <div class="result-actions">${speakingSet.items.length ? `<button class="button subtle small" type="button" data-act="start" data-kind="reply-review" data-id="${esc(a.id)}">${icon("mic",16)}${findAttempt("reply-review",a.id) ? bilingual("Resume speaking","말하기 이어 하기") : speakingSet.missed ? bilingual("Say the missed replies","틀린 대답 말해 보기") : bilingual("Say these replies","대답 말해 보기")} (${speakingSet.items.length})</button>` : ""}${a.kind === "reply-review" ? `<a class="button subtle small" href="#results/${esc(a.sourceId)}">${bilingual("Back to my assessment","점검 결과로")}</a>` : ""}${!isAssessment(a.kind) && a.kind !== "skill-practice" && !speakingOnly ? `<a class="button subtle small" href="#goals/${reviewedTrack}">${bilingual("My skill progress","이 영역의 학습 기록")}</a>` : ""}${listeningOnly ? `<a class="button subtle" href="#listen">${bilingual("Listening room","듣기 연습실")}</a>` : `<button type="button" class="button subtle" data-act="start" data-kind="listening-review" data-id="${esc(a.id)}">${icon("headphones",16)}${findAttempt("listening-review",a.id) ? bilingual("Resume listening review","듣기 복습 이어 하기") : missed ? bilingual("Listen to missed items","틀린 항목 듣기로 복습") : bilingual("Listen to this set","이 세트 듣기로 복습")}</button>`}${a.kind === "exam" ? `<a class="button subtle" href="#exam">${bilingual("Exam history","시험 기록")}</a>` : ""}${missed ? `<button type="button" class="button primary" data-act="retry" data-id="${esc(a.id)}">${icon("retry",16)}${findAttempt("review",a.id) ? bilingual("Resume review","복습 이어 하기") : (speakingOnly ? bilingual("Retry marked prompts","표시한 문장 다시 연습") : bilingual("Retry missed","오답 다시 풀기")) + " (" + missed + ")"} </button><a class="button subtle" href="#phrasebook/mistakes">${bilingual("Mistake notebook","오답노트")}</a>` : ""}<a href="${returnToLibrary ? "#phrasebook" : "#practice"}" class="button ${missed ? "subtle" : "primary"}">${returnToLibrary ? bilingual("Back to Phrasebook","표현집으로") : bilingual("Back to practice","연습실로")}</a></div>
    ${journeyUI.levelPanel(learning)}${goalUI.weekLine(learning,prefs.targets,dateKey())}
    <section><h2 class="section-title">${speakingOnly ? bilingual("Your sentences","연습한 문장") : bilingual("Answer review","정답 해설")}</h2><div class="review-list">${review}</div>${a.deck.length > reviewView.limit ? `<div class="more"><button class="button subtle small" data-act="more-answers" type="button">${bilingual("Show more answers","정답 더 보기")}</button></div>` : ""}</section></div>`;
}

function render(focus = false) {
  const openPanels = [...main.querySelectorAll("details[data-disclosure][open]")].map(el => el.id);
  prefs = preferences();
  document.documentElement.lang = prefs.korean ? "ko" : "en";
  const themeLabel = bilingual("Color theme","화면 테마");
  themeChoice.setAttribute("aria-label",themeLabel);
  themeChoice.parentElement.title = themeLabel;
  for (const [index,label] of [bilingual("System","기기 설정"),bilingual("Light","라이트"),bilingual("Dark","다크")].entries()) themeChoice.options[index].textContent = label;
  const translation = document.querySelector("#korean-toggle");
  translation.setAttribute("aria-pressed",String(prefs.korean));
  translation.setAttribute("aria-label",prefs.korean ? "한국어 번역 숨기기" : "한국어 번역 보기");
  translation.title = prefs.korean ? "한국어 번역 숨기기 · Hide Korean" : "한국어 번역 보기 · Show Korean";
  const [route = "practice", id] = location.hash.slice(1).split("/");
  let section = sections.some(([key]) => key === route) ? route : "practice";
  let html, title;
  coach.leave(route);
  if (Object.hasOwn(labLabels,route)) {
    if (["weekly","challenges","weaknesses"].includes(route)) section="progress";
    title=lab.title(route); html=lab.page(route,prefs);
  }
  const activeAttempt = route === "study" || route === "results" ? getAttempt(id) : null;
  const recordingKey = activeAttempt && !activeAttempt.finished && activeAttempt.deck[activeAttempt.index].form === "sentence" ? activeAttempt.id + "/" + activeAttempt.index : undefined;
  if (recorder.state().key && recorder.state().key !== recordingKey) recorder.clear();
  const audioKey = player.state().key;
  if (audioKey && !audioKey.startsWith("example/") && audioKey !== (activeAttempt && !activeAttempt.finished ? activeAttempt.id + "/" + activeAttempt.index : null)) player.stop();
  if (route === "cards" && id) {
    const deck = getFlashSet(id);
    if (deck) { html = cardSession(deck); title = "Card practice"; }
  }
  if (activeAttempt) {
    const actual = activeAttempt.finished ? "results" : "study";
    if (actual !== route) window.history.replaceState(null, "", "#" + actual + "/" + activeAttempt.id);
    if (isAssessment(activeAttempt.kind) || ["skill-practice","memory-review"].includes(activeAttempt.kind)) section = "progress";
    const item = activeAttempt.deck[activeAttempt.index];
    if (activeAttempt.finished) html = resultsPage(activeAttempt);
    else if (isAssessment(activeAttempt.kind)) {
      const audio = isListening(item.form) ? listeningUI.controls(activeAttempt,questionFor(item),item,player) : "";
      html = journeyUI.examQuestion(activeAttempt,sessionTitle(activeAttempt),audio);
    } else html = quizPage(activeAttempt);
    title = sessionTitle(activeAttempt);
  }
  if (!html) {
    if (route === "training") { html = trainingUI.training(prefs); title = "Daily training"; }
    else if (route === "roleplays") { html = trainingUI.roleplays(id); title = "Roleplays"; }
    else if (route === "mastery") { section = "progress"; html = trainingUI.mastery(); title = "Word mastery"; }
    else if (route === "account") { section = "account"; html = journeyUI.accountPage(account.state(),journey()); title = "Your account"; }
    else if (route === "review") {
      section = "progress"; title = bilingual("Review planner","복습 플래너");
      html = memoryUI.page(getReviewPlan(),prefs.review,findAttempt("memory-review"),history());
    }
    else if (route === "goals") {
      const records = skillHistory(history()), track = validTrack(id) ? id : nextTarget(records,prefs.targets);
      if (!validTrack(id)) window.history.replaceState(null,"","#goals/" + track);
      const paused = {check:track === "overall" ? findAttempt("exam") : findAttempt("checkpoint",track),practice:findAttempt("skill-practice",track)};
      const fallback = (track === "overall" && prefs.targets.band) || prefs.practice.levels[0] || "advanced";
      section = "progress"; html = goalUI.page(track,records,prefs.targets,journey(),dateKey(),paused,fallback,recentPractice(attempts())[track]); title = "Skill goals";
    }
    else if (route === "listen") { section = "practice"; html = listeningUI.hub(history(),attempts().filter(a => !a.finished && a.kind === "listening-lesson")); title = "Listening room"; }
    else if (route === "exam") { section = "progress"; html = journeyUI.examPage(history(),findAttempt("exam")); title = "English skill check"; }
    else if (section === "phrasebook") { html = phrasebookPage(); title = "Phrasebook"; }
    else if (section === "cards") { html = cardsPage(); title = "Flashcards"; }
    else if (section === "progress") { html = progressPage(); title = "Your progress"; }
    else { section = "practice"; html = practicePage(); title = "Practice studio"; }
  }
  document.title = "Parlance · " + title;
  nav.innerHTML = sections.map(([key, label, symbol]) => `<a href="#${key}" ${section === key ? 'aria-current="page"' : ""}>${icon(symbol,17)}<span>${bilingual(label,({practice:"연습",phrasebook:"표현집",cards:"플래시카드",progress:"학습 기록"})[key])}</span></a>`).join("");
  const link = document.getElementById("account-link");
  const label = profile.user() ? bilingual("Account","내 계정") : bilingual("Sign in","로그인");
  link.innerHTML = icon("user",17) + "<span>" + label + "</span>";
  link.setAttribute("aria-label",label); link.title = label;
  if (route === "account") link.setAttribute("aria-current","page"); else link.removeAttribute("aria-current");
  if (route === "account" && account.state().status === "idle" && !account.state().ready) void account.prepare();
  main.innerHTML = (!storageAvailable() ? '<p class="storage-note" role="status">Browser storage is unavailable or full. New progress is kept for this visit.</p>' : "") + html;
  shadow.bind();
  if (section === "phrasebook") libraryContent();
  for (const panelId of openPanels) { const panel = document.getElementById(panelId); if (panel) panel.open = true; }
  if (focus) {
    main.focus({preventScroll:true});
    window.scrollTo(0, 0);
  }
}

function openOptions(button) {
  const {area,field} = button.dataset;
  const current = selectedValues(area,field);
  editing = {area,field,opener:button.id};
  const paired = button.id === "paired-length";
  const heading = paired ? bilingual("Two situations","두 상황으로 말하기") : filterTitle(area,field);
  let body;
  if (field === "length") {
    const all = current === "all";
    body = `<label class="number-label" for="custom-count">${bilingual("How many items?","학습할 항목 수")}</label>
      <input type="number" class="number-input" id="custom-count" min="1" max="${questions.length}" step="1" inputmode="numeric" value="${all ? "" : current}" ${all ? "disabled" : "required"}>
      <div class="length-presets" role="group" aria-label="Question count presets">${lengthPresets.map(n => `<button class="choice-chip" data-act="preset" data-value="${n}" type="button" aria-pressed="${current === n}">${n}</button>`).join("")}</div>
      <label class="dialog-option all-length"><input type="checkbox" id="all-length" ${all ? "checked" : ""}>${bilingual("All matching entries","조건에 맞는 전체 항목")}</label>
      <p class="dialog-help">${paired
        ? bilingual("Each entry gives you two different conversations. This number also sets the length of other Phrasebook practice sets.","한 항목마다 서로 다른 두 상황에서 대답해요. 여기서 정한 항목 수는 표현집의 다른 연습 세트에도 적용돼요.")
        : bilingual("This sets the number of different entries in a round.","한 세트에서 연습할 서로 다른 항목의 수예요.")}</p>`;
  } else {
    const allowed = optionsFor(area,field);
    const both = field === "forms";
    const searchable = allowed.length > 10;
    const counts = field === "sources" ? collectionCounts() : null;
    const filterLabel = field === "topics" ? bilingual("Find a topic","주제 검색") : bilingual("Search options","옵션 검색");
    body = `<p class="dialog-help">${field === "tones" ? bilingual("Choose one or more tones for the alternate reply.","다른 대답에서 연습하고 싶은 말투를 하나 이상 골라 보세요.") : bilingual("Choose one or more.","여러 개를 고를 수 있어요.")}</p>${field === "frequencies" ? frequencyHelp() : field==="levels" ? levelHelp() : ""}
      ${searchable ? `<label class="search-field option-search">${icon("search",18)}<input type="search" id="option-search" autocomplete="off" placeholder="${filterLabel}" aria-label="${filterLabel}" aria-controls="dialog-options"></label><p class="option-empty" id="option-empty" role="status" hidden>${bilingual("No options match","검색과 일치하는 옵션이 없어요")}</p>` : ""}
      <div class="dialog-shortcuts"><button type="button" class="choice-chip" data-act="all-options" aria-pressed="${!current.length}">${esc(allLabel(field))}</button>
      ${field === "types" ? corePreset(current,area) : ""}${both ? `<button type="button" class="choice-chip" data-act="translation-pair" aria-pressed="${current.join("+") === "en-ko+ko-en"}">${bilingual("Both directions","양방향 번역")}</button>` : ""}</div>
      <div id="dialog-options" class="option-list ${searchable ? "many-options" : ""}">${allowed.map(id => {
        const labels = filterTables[field][id].slice(0,2);
        const key = searchable ? ` data-option-search="${esc(searchKey([...labels,id].join(" ")))}"` : "";
        return `<label class="dialog-option"${key}><input type="checkbox" name="option" value="${esc(id)}" ${current.includes(id) ? "checked" : ""}><span>${esc(bilingual(...labels))}${field === "types" ? typeExample(entryTypes[id]) : ""}</span>${counts ? `<small class="option-count">${number.format(counts[id])}</small>` : ""}</label>`;
      }).join("")}</div>`;
  }
  dialog.innerHTML = `<form class="options-form"><header><h2 id="dialog-title">${esc(heading)}</h2><button type="button" class="round-button" data-act="cancel-options" aria-label="${bilingual("Close settings","설정 닫기")}">${icon("cross",16)}</button></header>
    <div class="dialog-body">${body}${area !== "daily" && field !== "fronts" ? '<output class="filter-preview" id="filter-preview" aria-live="polite"></output>' : ""}</div><footer><button type="button" class="button subtle small" data-act="cancel-options">${bilingual("Cancel","취소")}</button><button type="submit" class="button primary small">${bilingual("Apply","적용")}</button></footer></form>`;
  updateDialog();
  dialog.showModal();
  if (field === "length" && current !== "all") dialog.querySelector("#custom-count").focus();
  else if (!narrowPhrasebook.matches && dialog.querySelector("#option-search")) dialog.querySelector("#option-search").focus();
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
    dialog.querySelector('[data-act="core-types"]')?.setAttribute("aria-pressed",String(selected.length === 2 && selected.includes("word") && selected.includes("idiom")));
    dialog.querySelector('[data-act="translation-pair"]')?.setAttribute("aria-pressed",String(selected.join("+") === "en-ko+ko-en"));
  }
  const preview = dialog.querySelector("#filter-preview");
  if (preview) {
    const {area,field} = editing;
    const value = field === "length" ? (dialog.querySelector("#all-length").checked ? "all" : dialog.querySelector("#custom-count").valueAsNumber) : dialogValues();
    const config = {...prefs[area],...(field === "types" ? {skills:[]} : {}),[field]:value};
    const entries = area === "library" ? libraryMatches(config) : questions;
    const paired = editing.opener === "paired-length";
    const count = paired ? entries.filter(hasDialoguePair).length : matchingEntries(config,entries,area !== "cards" && activityFor(area) === "quiz").length;
    const size = Number.isNaN(config.length) ? 0 : Math.max(0,setSize(config.length,count));
    preview.textContent = matchingCount(count) + " · " + (paired
      ? bilingual(number.format(size * 2) + " replies in this set","이번 세트에서 총 " + number.format(size * 2) + "번 대답")
      : bilingual(number.format(size) + " in this set","이번 세트 " + number.format(size) + "개"));
  }
}
dialog.addEventListener("input",event => {
  if (event.target.id !== "option-search") { updateDialog(); return; }
  const query = searchKey(event.target.value);
  const options = [...dialog.querySelectorAll("[data-option-search]")];
  for (const option of options) option.hidden = !option.dataset.optionSearch.includes(query);
  dialog.querySelector("#option-empty").hidden = options.some(option => !option.hidden);
});
dialog.addEventListener("keydown",event => {
  if (event.target.id === "option-search" && event.key === "Enter" && !event.isComposing) event.preventDefault();
});
dialog.addEventListener("submit",event => {
  event.preventDefault();
  if (!editing) return;
  const {area,field,opener} = editing;
  const value = field !== "length" ? dialogValues() : dialog.querySelector("#all-length").checked ? "all" : dialog.querySelector("#custom-count").valueAsNumber;
  setOptions(area,{[field]:value});
  if (area === "library") library.limit = phrasePageSize;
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
  const [route,source,topic] = location.hash.slice(1).split("/");
  if (route === "cards" && optionsFor("cards","sources").includes(source)) {
    setOptions("cards",{...emptyContentFilters,sources:[source]});
    window.history.replaceState(null,"","#cards"); return;
  }
  if (route === "practice" && ["speaking","listening"].includes(source)) {
    setActivity("practice",source);
    window.history.replaceState(null,"","#practice");
    requestAnimationFrame(() => document.getElementById("skills-title")?.focus());
    return;
  }
  if (route === "phrasebook" && source === "most-used") {
    library.search = ""; library.searchOrder = null; library.limit = phrasePageSize;
    setOptions("library",{...emptyContentFilters,sources:[]});
    profile.setMeta("phrasebookOrder",{by:"frequency"});
    window.history.replaceState(null,"","#phrasebook"); return;
  }
  if (route === "phrasebook" && source === "entry" && Object.hasOwn(byId,topic)) {
    const entry = byId[canonicalId(topic)];
    library.search = entry.term; library.searchOrder = null; library.limit = phrasePageSize;
    setOptions("library",{...emptyContentFilters,sources:[],types:[entry.type]});
    window.history.replaceState(null,"","#phrasebook"); return;
  }
  if (route==="phrasebook" && (source==="advanced-words" || source==="advanced-most-used")) {
    if (source==="advanced-most-used") profile.setMeta("phrasebookOrder",{by:"frequency"});
    library.search=""; library.searchOrder=null; library.limit=phrasePageSize;
    setOptions("library",{...emptyContentFilters,sources:[],levels:["advanced"],types:["word"]});
    window.history.replaceState(null,"","#phrasebook"); return;
  }
  const typeLinks = {words:["word"],idioms:["idiom"],core:["word","idiom"]};
  if (route === "phrasebook" && Object.hasOwn(typeLinks,source)) {
    library.search = ""; library.limit = phrasePageSize;
    setOptions("library",{...emptyContentFilters,sources:[],types:typeLinks[source]});
    window.history.replaceState(null,"","#phrasebook"); return;
  }
  if (route === "phrasebook" && source === "dialogues") {
    library.search = ""; library.limit = phrasePageSize;
    setOptions("library",{...emptyContentFilters,sources:[],examples:["dialogue"]});
    window.history.replaceState(null,"","#phrasebook"); return;
  }
  if (route !== "phrasebook" || !optionsFor("library","sources").includes(source)) return;
  library.search = ""; library.limit = phrasePageSize;
  if (source === "tone") setActivity("library","quiz");
  if (source === "recordings") setActivity("library","listening");
  if (source !== "study-list" || prefs.library.sources.join() !== "study-list") {
    const selectedSituation = source === "everyday-scenes" && Object.hasOwn(situations,topic) ? [topic] : [];
    const goals = conversationSets[source] || {};
    const selectedMove = Object.hasOwn(goals,topic) ? [topic] : [];
    setOptions("library",{...emptyContentFilters,sources:[source],moves:selectedMove,topics:source === "latest" && latestTopics.includes(topic) ? [topic] : [],situations:selectedSituation,...(source === "tone" ? {forms:["tone"]} : source === "recordings" ? {listening:["listen-line"]} : {})});
  }
  window.history.replaceState(null,"","#phrasebook");
}

function start(kind,sourceId) {
  const fromLibrary = collectionKinds.includes(kind);
  const key = fromLibrary ? libraryKey() : sourceId;
  const a = findAttempt(kind,key) || newAttempt(kind,key,fromLibrary ? libraryMatches() : undefined);
  if (a) go(`#${a.finished ? "results" : "study"}/${a.id}`);
}

function storeSelection(input) {
  const shell = input.closest("[data-session]");
  if (!shell) return;
  const a = selectAnswer(shell.dataset.session, Number(shell.dataset.index), Number(input.value));
  if (!a || a.finished || a.index !== Number(shell.dataset.index) || a.answers[a.index] !== undefined) { render(); return; }
  document.querySelector("#quiz-action").disabled = a.selected == null;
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

function refreshStudyList(id,button) {
  const picked = toggleStudyList(id);
  const listCount = document.getElementById("study-list-count");
  listCount.textContent = number.format(getStudyList().length);
  if (prefs.library.sources.includes("study-list")) {
    const position = [...main.querySelectorAll(".phrase-pick")].indexOf(button);
    libraryContent();
    const buttons = main.querySelectorAll(".phrase-pick");
    (buttons[Math.min(position,buttons.length - 1)] || document.getElementById("phrasebook-study-list")).focus({preventScroll:true});
  } else {
    button.outerHTML = studyListControl(byId[id],picked);
    main.querySelector(`.phrase-pick[data-id="${id}"]`)?.focus({preventScroll:true});
  }
  announce(picked ? bilingual("Added to study list","학습 목록에 추가했어요") : bilingual("Removed from study list","학습 목록에서 뺐어요"));
}

function refreshListening(state) {
  const region = main.querySelector("[data-listening-key]");
  if (!region) return;
  const shell = region.closest("[data-session]"), index = Number(shell.dataset.index);
  const a = getAttempt(shell.dataset.session);
  if (!a || a.finished || a.index !== index || !isListening(a.deck[index]?.form)) return;
  const phase = state.key === region.dataset.listeningKey ? state.phase : "idle";
  const available = player.canPlay(recordedAudio(a.deck[index]));
  region.dataset.phase = phase;
  region.querySelector(".listen-status").textContent = listeningUI.status(phase,available,a.answers[index] === undefined && !a.listenVia?.[index],isAssessment(a.kind));
  for (const btn of region.querySelectorAll('[data-act="play-prompt"]')) {
    const slow = btn.dataset.speed === "slow";
    btn.querySelector("span").textContent = listeningUI.playLabel(phase,Boolean(state.slow) === slow,slow);
  }
  const field = shell.querySelector(".answer-set");
  if (field) field.disabled = a.answers[index] === undefined && !a.listenVia?.[index];
}

function playPrompt(button) {
  const shell = button.closest("[data-session]"), index = Number(shell.dataset.index);
  const a = getAttempt(shell.dataset.session), slow = button.dataset.speed === "slow";
  if (!a || a.finished || a.index !== index || !isListening(a.deck[index]?.form)) return;
  const key = a.id + "/" + index, state = player.state();
  if (state.key === key && Boolean(state.slow) === slow && ["loading","playing"].includes(state.phase)) { player.stop(); return; }
  const item = a.deck[index], q = questionFor(item);
  recorder.finishCapture();
  player.play({key,slow,src:recordedAudio(item),lines:q.lines,onStart:() => {
    if (main.querySelector("[data-listening-key]")?.dataset.listeningKey === key) setListeningAccess(a.id,index,"audio");
  }});
}

function speak(id,sample,part = "example",button) {
  if (!byId[id]) return;
  const turn = turns.get(button?.dataset.turn);
  const src = turn ? "./assets/roleplays/" + turn.audio + "-" + (part==="partner"?"partner":"reply") + ".mp3" : part === "example" ? recordedAudio({id,sample,form:"listen-line"}) : undefined;
  if (!player.canPlay(src)) return;
  recorder.finishCapture();
  main.querySelector("#local-recording audio")?.pause();
  const entry = inContext(byId[id],sample), d = entry.dialogue;
  const line = turn ? (part==="partner" ? turn.partner[0] : turn.reply[0]) : part === "term" ? entry.term : part === "alternate" ? entry.tone?.reply : part === "partner" ? d?.partner :
    ["model","slow"].includes(part) ? d?.reply ?? entry.example : entry.example;
  if (!line) return;
  button ??= main.querySelector(`.listen[data-id="${id}"][data-sample="${sample}"]`);
  const lines = part === "example" && d ? [d.partner,d.reply] : [line];
  player.play({key:"example/" + id,src,lines,slow:part === "slow",onStart:() => button?.classList.add("speaking"),
    onStop:() => button?.classList.remove("speaking"),
    onError:() => announce(bilingual("Audio is unavailable in this browser.","이 브라우저에서 음성을 재생할 수 없어요."))});
}

document.addEventListener("click", event => {
  if (event.target.closest(".skip-link")) { event.preventDefault(); main.focus(); return; }
  const button = event.target.closest("[data-act]");
  if (!button || button.disabled) return;
  const {act,id,kind,area,field,value} = button.dataset;
  if (act.startsWith("ai-")) { void coach.act(act.slice(3),value); return; }
  if (act==="coach-draft") {
    const a=getAttempt(button.closest("[data-session]").dataset.session);
    const q=questionFor(a.deck[a.index]);
    coach.open(a.draft || "",[q.dialogue?.partner,q.goal?.[0]].filter(Boolean).join(" "));
    return;
  }
  if (act === "study-pick") {
    refreshStudyList(id,button);
    return;
  }
  if (act === "library-filters") {
    library.filtersOpen = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded",String(library.filtersOpen));
    document.getElementById("phrasebook-filters").hidden = !library.filtersOpen;
    return;
  }
  if (act === "reset-library-filters") {
    setOptions("library",emptyContentFilters);
    library.limit = phrasePageSize;
    render();
    document.getElementById("phrasebook-filter-toggle")?.focus({preventScroll:true});
    return;
  }
  if (act === "library-recall") {
    profile.setMeta("phrasebookRecall",profile.meta("phrasebookRecall") !== true);
    library.openCards.clear();
    player.stop();
    libraryContent();
    main.querySelector('[data-act="library-recall"]')?.focus({preventScroll:true});
    return;
  }
  if (act === "toggle-library-practice") {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded",String(open));
    document.getElementById("collection-controls").hidden = !open;
    profile.setMeta("phrasebookPracticeOpen",open);
    return;
  }
  if (act === "toggle-situations") {
    library.situationsOpen = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded",String(library.situationsOpen));
    document.getElementById("situation-choices").hidden = !library.situationsOpen;
    return;
  }
  if (act === "browse-default" || act === "browse-shuffle" || act === "browse-frequency") {
    const shuffle = act === "browse-shuffle";
    const order = shuffle ? phrasebookOrder.next(libraryMatches(),button.dataset.first,newId()) : act === "browse-frequency" ? {by:"frequency"} : null;
    if (normalize(library.search)) library.searchOrder = order;
    else profile.setMeta("phrasebookOrder",order);
    library.limit = phrasePageSize; libraryContent();
    main.querySelector(`[data-act="${act}"]`)?.focus({preventScroll:true});
    if (shuffle) announce(bilingual("Entries shuffled","목록을 섞었어요"));
    return;
  }
  if (act === "edit-memory-goal") {
    const settings = document.getElementById("memory-settings");
    settings.open = true;
    settings.querySelector('[name="weekTarget"]').focus();
    return;
  }
  if (act === "review-day" || act === "more-scheduled") {
    const calendar = button.closest(".memory-calendar");
    const day = Number(button.dataset.day);
    const limit = act === "more-scheduled" ? Number(button.dataset.limit) + 20 : 10;
    calendar.outerHTML = memoryUI.calendar(getReviewPlan(),day,limit);
    const focus = act === "more-scheduled" && main.querySelector('[data-act="more-scheduled"]') || main.querySelector(`[data-act="review-day"][data-day="${day}"]`);
    focus?.focus({preventScroll:true});
    return;
  }
  if (act === "play-prompt") { playPrompt(button); return; }
  if (act === "read-prompt") {
    const shell = button.closest("[data-session]"), index = Number(shell.dataset.index);
    setListeningAccess(shell.dataset.session,index,button.getAttribute("aria-expanded") === "true" ? "hide" : "show");
    render(); main.querySelector('[data-act="read-prompt"]')?.focus({preventScroll:true});
    return;
  }
  if (act === "sign-in") { void account.signIn(); return; }
  if (act === "sign-out" || act === "sign-out-local") { void account.signOut(act === "sign-out-local"); return; }
  if (act === "sync") { void account.sync(); return; }
  if (act === "provider-retry") { if (profile.user()) void account.sync(); else void account.prepare(); return; }
  if (act === "import-guest") { void account.importGuest(); return; }
  if (act === "exam-practice") {
    const focused = findAttempt("exam-practice",id) || newAttempt("exam-practice",id);
    if (focused) go("#study/" + focused.id);
    return;
  }
  if (act === "clear-goal") {
    if (setSkillTarget(id,null,null)) {
      render(); main.querySelector("#score-target")?.focus({preventScroll:true});
      announce(bilingual("Target cleared.","목표를 해제했어요."));
    }
    return;
  }
  if (act === "exam-answer" || act === "checkpoint-skip") {
    player.stop();
    const shell = button.closest("[data-session]"), id = shell.dataset.session, before = journey().level;
    const a = checkAnswer(id,Number(shell.dataset.index),act === "checkpoint-skip");
    if (a?.finished) { go("#results/" + id); awardLevel(before); } else render(true);
    return;
  }
  if (act === "core-types") {
    if (dialog.contains(button)) {
      for (const input of dialog.querySelectorAll('input[name="option"]')) input.checked = ["word","idiom"].includes(input.value);
      updateDialog();
    } else {
      setOptions(area,{types:["word","idiom"]}); render();
      main.querySelector(`[data-act="core-types"][data-area="${area}"]`)?.focus({preventScroll:true});
    }
    return;
  }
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
  if (act === "activity" || act === "dialogues") {
    if (act === "activity") setActivity(area,value);
    else {
      const enable = prefs[area].examples.join() !== "dialogue";
      const types = selectedValues(area,"types");
      const addConversation = enable && types.length && !types.includes("line") &&
        !matchingEntries({...prefs[area],examples:["dialogue"]},questions,false).length;
      setOptions(area,{examples:enable ? ["dialogue"] : [],types:addConversation ? [...types,"line"] : types});
      if (addConversation) announce(bilingual("Conversation included for two-person dialogues","두 사람의 대화를 볼 수 있도록 회화 유형을 포함했어요"));
      if (area === "library") library.limit = phrasePageSize;
    }
    render(); document.getElementById(button.id)?.focus({preventScroll:true}); return;
  }
  if (act === "toggle-cue") {
    setDialogueCue(!showDialogueCue()); render();
    main.querySelector('[data-act="toggle-cue"]')?.focus({preventScroll:true});
    return;
  }
  if (act === "single-reply") {
    const key = button.dataset.sample ? id + "~" + button.dataset.sample : id;
    const a = findAttempt("reply",key) || newAttempt("reply",key);
    if (a) go("#study/" + a.id);
    return;
  }
  if (act === "chip") {
    const changes = {[field]:toggled(area,field,selectedValues(area,field),value)};
    if (area === "library" && field === "sources" && !value) Object.assign(changes,{situations:[],moves:[],studyHistory:[]});
    setOptions(area,changes);
    if (area === "library") library.limit = phrasePageSize;
    render();
    const nextFocus = document.getElementById(button.id) ?? main.querySelector('[data-act="toggle-situations"]');
    nextFocus?.focus({preventScroll:true});
    return;
  }
  if (act === "korean") {
    const opened = [...main.querySelectorAll("details")].map((d,i)=>d.open ? i : -1).filter(i=>i>=0);
    setPreference("korean",!prefs.korean); render();
    const details = main.querySelectorAll("details");
    opened.forEach(i=>{ if (details[i]) details[i].open = true; });
    button.focus({preventScroll:true});
  }
  if (act === "training-length") {
    setTrainingLength(Number(value)); render();
    main.querySelector('[data-act="training-length"][aria-pressed="true"]')?.focus({preventScroll:true});
    return;
  }
  if (act === "path") {
    const shell = button.closest("[data-session]");
    choosePath(shell.dataset.session,Number(value));
    for (const b of shell.querySelectorAll('[data-act="path"]')) b.setAttribute("aria-pressed",String(b===button));
    for (const b of shell.querySelectorAll('[data-act="sentence-rate"]')) b.disabled=false;
    return;
  }
  if (act === "start") start(kind,id);
  if (act === "start-cards" || act === "repeat-cards") {
    const s = startCards(area || "cards",area === "library" ? libraryMatches() : undefined,area === "library" ? libraryKey() : "",act === "repeat-cards" ? id : undefined);
    if (s) go("#cards/" + s.id);
  }
  if (act === "flip" || act === "rate") {
    const shell = button.closest("[data-cardset]");
    if (!shell) return;
    const index = Number(shell.dataset.index);
    const before = act === "rate" ? journey().level : undefined;
    const s = act === "flip" ? flipCard(shell.dataset.cardset,index) : rateCard(shell.dataset.cardset,index,value === "known");
    player.stop();
    if (s) { render(act === "rate"); main.querySelector('[data-act="flip"]')?.focus({preventScroll:true}); if (act === "rate") awardLevel(before); }
  }
  if (act === "pronounce") speak(id,0,"term",button);
  if (act === "voice") speak(id,Number(button.dataset.sample) || 0,value,button);
  if (act === "save") refreshSaved(id);
  if (act === "listen") speak(id,Number(button.dataset.sample) || 0);
  if (act === "reset-practice") {
    setOptions("practice",{...emptyContentFilters,sources:[]});
    render(); document.getElementById("practice-types-all")?.focus({preventScroll:true});
  }
  if (act === "clear-search") {
    library.search = ""; library.limit = phrasePageSize;
    setOptions("library",{...emptyContentFilters,sources:[]});
    render(); main.querySelector("#phrase-search")?.focus();
  }
  if (act === "include-practiced") {
    setOptions("library",{studyHistory:[]});
    library.limit = phrasePageSize;
    render();
    main.querySelector(".phrase-term h2")?.focus({preventScroll:true});
    return;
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
    library.limit += phrasePageSize; libraryContent(previous);
    main.querySelectorAll(".phrase-card h2")[previous]?.focus();
  }
  if (act === "retry") {
    const completed = getAttempt(id);
    if (!completed?.finished) return;
    const a = findAttempt("review", id) || newAttempt("review", id);
    if (a) go("#study/" + a.id);
  }
  if (act === "record") {
    const shell = button.closest("[data-session]");
    const a = shell && getAttempt(shell.dataset.session);
    if (!a || a.finished || a.index !== Number(shell.dataset.index) || a.deck[a.index].form !== "sentence") return;
    if (recorder.state().phase === "recording") recorder.stop();
    else {
      player.stop();
      shadow.stop();
      void recorder.start(a.id + "/" + a.index);
    }
    return;
  }
  if (act === "sentence-reveal" || act === "sentence-rate") {
    const shell = button.closest("[data-session]"), index = Number(shell.dataset.index);
    if (act === "sentence-reveal") {
      recorder.finishCapture();
      revealSentence(shell.dataset.session,index);
      render(); main.querySelector("#sentence-model")?.focus(); return;
    }
    player.stop();
    if (recorder.state().key) recorder.clear();
    const before = journey().level;
    if (shell.querySelector("#shadow-model")) revealSentence(shell.dataset.session,index);
    const a = rateSentence(shell.dataset.session,index,value !== "again",value === "independent");
    if (!a) return;
    if (value === "again") announce(bilingual("Added to your mistake notebook","오답노트에 추가했어요"));
    if (a.finished) go("#results/" + a.id); else render(true);
    awardLevel(before);
    return;
  }
  if (act === "check" || act === "skip" || act === "next") {
    if (act === "next") player.stop();
    const shell = button.closest("[data-session]");
    const index = Number(shell.dataset.index);
    const before = act !== "next" ? journey().level : undefined;
    const a = act === "next" ? advance(shell.dataset.session,index) : checkAnswer(shell.dataset.session,index,act === "skip");
    if (!a) { go("#practice"); return; }
    if (a.finished) { go("#results/" + a.id); return; }
    render(act === "next");
    if (act !== "next") { main.querySelector("#feedback")?.focus({preventScroll:false}); awardLevel(before); }
  }
});

document.addEventListener("change",event => {
  if (event.target.id==="weekly-score-goal") {
    setWeeklyScore(Number(event.target.value)); render();
    document.querySelector("#weekly-score-goal")?.focus({preventScroll:true});
    return;
  }
  if (event.target.id !== "situation-unpracticed") return;
  setOptions("library",{studyHistory:event.target.checked ? ["unpracticed"] : []});
  library.limit = phrasePageSize;
  render();
  document.getElementById("situation-unpracticed")?.focus({preventScroll:true});
});

document.addEventListener("input", event => {
  coach.input(event.target);
  if (event.target.id === "phrase-search" && !event.isComposing) updatePhraseSearch(event.target.value);
  if (event.target.id === "sentence-draft") {
    const shell = event.target.closest("[data-session]");
    typeAnswer(shell.dataset.session,Number(shell.dataset.index),event.target.value);
  }
  if (event.target.id === "written-answer") {
    const shell = event.target.closest("[data-session]");
    const a = typeAnswer(shell.dataset.session,Number(shell.dataset.index),event.target.value);
    if (!a || a.finished || a.index !== Number(shell.dataset.index) || a.answers[a.index] !== undefined) { render(); return; }
    main.querySelector("#quiz-action").disabled = !a.draft.trim();
  }
});
function updatePhraseSearch(value) {
  if (library.search === value) return;
  if (!normalize(library.search)) {
    const order = profile.meta("phrasebookOrder");
    library.searchOrder = order?.by === "frequency" ? order : null;
  }
  library.search = value;
  library.limit = phrasePageSize;
  libraryContent();
}
document.addEventListener("compositionend",event => {
  if (event.target.id === "phrase-search") updatePhraseSearch(event.target.value);
});
main.addEventListener("toggle",event => {
  if (event.target.open && event.target.matches(".speaking-hint,.word-hint")) {
    const shell = event.target.closest("[data-session]");
    if (shell) noteHint(shell.dataset.session,Number(shell.dataset.index));
  }
  const reveal = event.target.dataset?.reveal;
  if (!reveal || !event.target.isConnected) return;
  if (event.target.open) library.openCards.add(reveal);
  else library.openCards.delete(reveal);
},true);
main.addEventListener("play",event => {
  if (event.target.matches("#local-recording audio")) player.stop();
},true);
window.addEventListener("pagehide",() => { recorder.clear(); player.stop(); });
document.addEventListener("submit",event => {
  if (event.target.matches("form[data-review-settings]")) {
    event.preventDefault();
    const values = new FormData(event.target);
    if (!setReviewSettings({length:values.get("length") === "" ? "all" : Number(values.get("length")),direction:values.get("direction"),weekTarget:Number(values.get("weekTarget")),bookmarks:values.has("bookmarks")})) return;
    render(); main.querySelector("[data-review-settings] button")?.focus({preventScroll:true});
    announce(bilingual("Review settings saved.","복습 설정을 저장했어요."));
    return;
  }
  const form = event.target.closest("form[data-target]");
  if (!form) return;
  event.preventDefault();
  const score = form.elements.points.value === "" ? null : form.elements.points.valueAsNumber;
  if (!setSkillTarget(form.dataset.target,score,form.elements.band?.value || null)) return;
  render(); main.querySelector(".goal-form [type=submit]")?.focus({preventScroll:true});
  announce(bilingual("Target saved.","목표를 저장했어요."));
});
document.addEventListener("change", event => {
  if (event.target.id === "weekly-target" && setWeeklyGoal(Number(event.target.value))) {
    render(); main.querySelector("#weekly-target")?.focus({preventScroll:true});
    announce(bilingual("Weekly goal updated.","주간 목표를 저장했어요."));
  }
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
window.addEventListener("hashchange", event => {
  player.stop();
  if (dialog.open) dialog.close();
  restoreLibrarySearch(new URL(event.oldURL).hash);
  applyLibraryRoute(); render(true);
  if (new URL(event.oldURL).hash.startsWith("#goals") && location.hash.startsWith("#goals/")) {
    main.querySelector("#skill-detail-title")?.focus({preventScroll:true});
    main.querySelector(".skill-detail")?.scrollIntoView({block:"start"});
  }
});
profile.subscribe(reason => {
  if (reason === "write") return;
  if (reason === "scope") {
    library.search = ""; library.searchOrder = null; library.limit = phrasePageSize;
    library.filtersOpen = undefined;
    library.openCards.clear();
    if (dialog.open) dialog.close();
    if (recorder.state().key) recorder.clear();
    player.stop();
    if (/^#(?:study|results|cards)\//.test(location.hash)) window.history.replaceState(null,"","#account");
    if (profile.user()) queueMicrotask(() => { void account.sync(); });
  }
  if (!dialog.open && (reason !== "merge" || !main.contains(document.activeElement) || !document.activeElement.matches("input,textarea"))) render();
});
let lastAccountCheck = 0;
function refreshAccount(force = false) {
  if (!profile.user() || (!force && Date.now() - lastAccountCheck < 60000)) return;
  lastAccountCheck = Date.now();
  void account.sync();
}
window.addEventListener("online",() => refreshAccount(true));
window.addEventListener("offline",() => { if (profile.user()) void account.sync(); });
window.addEventListener("focus",() => refreshAccount());
let rolloverTimer;
function checkDay() {
  clearTimeout(rolloverTimer);
  const today = dateKey();
  if (today !== lastDay) { lastDay = today; render(); }
  const nextMidnight = Date.parse(today + "T00:00:00+09:00") + 86400000;
  rolloverTimer = setTimeout(checkDay, Math.max(50,nextMidnight - Date.now() + 30));
}
document.addEventListener("visibilitychange", () => { if (document.hidden) { recorder.finishCapture(); player.stop(); if (profile.user() && profile.meta("dirty")) void account.sync(); } else { checkDay(); refreshAccount(); } });
window.addEventListener("focus",checkDay);
applyLibraryRoute(); render();
refreshAccount();
checkDay();
