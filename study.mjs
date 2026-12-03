import {weeklyKey,weeklyDeck,nuanceDeck,shadowDeck,targetedItems} from "./lab.mjs?v=25";
import {trioFor} from "./nuances.mjs?v=25";
import {contextKey,turns,storyById,situations as speakingTasks} from "./scenes.mjs?v=22";
import {masteryFrom,stageFor,stages,trainingDeck as buildTraining,storyDeck,personalItem,planSizes} from "./active.mjs?v=25";
import { everydayAdvancedIds,fluentIds,realTalkIds,activeWordIds,advancedUpdateIds, byId, canonicalId, conversationGoals, conversationSkillIds, everydaySpeakingIds, hasDialoguePair, naturalReplyIds, roleplayIds, entryTypes, essentialsIds, everydaySituationIds, formats, frequencies, groupKey, groups, isListening, latestIds, listeningFormats, toneIds, levels, modes, newArrivalIds, newWordsIds, thisUpdateIds, questionForms, questions, situations, tones, topics, wordFormats } from "./catalog.mjs?v=25";
import { dailyItems, inContext, makeItem, matchesRecall, shuffle, supportsForm, topicOfDay } from "./exercises.mjs?v=25";

import {adaptiveEntries,balancedEntries,practiceStage,setSize} from "./adaptive.mjs?v=25";
import { createProfileStore, studyListPrefix } from "./profile-store.mjs?v=23";
import { listeningLessons, recordedIds } from "./listening-lessons.mjs?v=25";
import { buildExam, examFocus, examResult, isAssessment } from "./journey.mjs?v=25";
import { checkpointDeck, readTargets, skillTracks, speakingFollowup, trainingDeck, validScore, validTrack } from "./skill-goals.mjs?v=25";

import { buildQuizMemory, buildReviewPlan, koreanStudyDay, reviewDeck, reviewSettings } from "./retention.mjs?v=25";

const dayMs = 86400000;
let storage;
try { storage = globalThis.localStorage; } catch { /* Keep practice available for this visit. */ }
export const profile = createProfileStore(storage);
const read = profile.read, keys = profile.keys;
export const storageAvailable = profile.available;
let cachedMastery, cachedTraining;
let cachedAttempts, cachedMistakes, cachedRatings, cachedPlan, cachedQuizMemory;
let cardDays = new Map(), lastGradeTime = 0;
const deckCache = new Map();

function write(key,value,volatile = false) {
  if (key.startsWith("attempt.")) cachedAttempts = cachedMistakes = cachedQuizMemory = undefined;
  if (key.startsWith("flash.")) cachedRatings = undefined;
  if (key.startsWith("attempt.") || key.startsWith("flash.") || key.startsWith("saved.") || key === "preferences") cachedPlan = undefined;
  if (key.startsWith("attempt.") || key.startsWith("flash.")) cachedMastery = undefined;
  cachedTraining = undefined;
  profile.write(key,value,volatile);
}
export const showDialogueCue = () => read("dialogueCue") !== false;
export const setDialogueCue = visible => write("dialogueCue",Boolean(visible));
function bookmarkKeys(id) {
  const head = canonicalId(id);
  return [head,...(byId[head]?.contexts || [])];
}
export function isSaved(id) { return bookmarkKeys(id).some(key => read("saved." + key) === true); }
export function getSaved() {
  const saved = keys("saved.").filter(key => !key.startsWith(studyListPrefix) && read(key) === true).map(key => canonicalId(key.slice(6)));
  return [...new Set(saved)].map(id => byId[id]).filter(Boolean);
}
export function toggleSaved(id) {
  if (!byId[id]) return false;
  const next = !isSaved(id);
  for (const key of next ? [canonicalId(id)] : bookmarkKeys(id)) write("saved." + key,next);
  return next;
}

export function getStudyList() {
  const ids = keys(studyListPrefix)
    .filter(key => read(key) === true)
    .map(key => key.slice(studyListPrefix.length))
    .filter(id => Object.hasOwn(byId,id));
  return [...new Set(ids.map(canonicalId))];
}

export function toggleStudyList(id) {
  if (!Object.hasOwn(byId,id)) return false;
  const head = canonicalId(id);
  const aliases = bookmarkKeys(head);
  const added = !aliases.some(key => read(studyListPrefix + key) === true);
  for (const key of added ? [head] : aliases) profile.write(studyListPrefix + key,added);
  return added;
}

const koreanDate = new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"});
export function dateKey(date = new Date()) {
  const parts = Object.fromEntries(koreanDate.formatToParts(date).map(p => [p.type,p.value]));
  return [parts.year,parts.month,parts.day].join("-");
}
export const dayNumber = key => Date.parse(key + "T00:00:00Z") / dayMs;
export const lengthPresets = [6,12,24,50,100];
const quizEdition = 3;
const wordChoices = ["definition","en-ko","ko-en"];
const speakingKinds = ["speaking","speaking-collection","paired-collection"];
export const collectionKinds = ["collection","shadow-collection","speaking-collection","listening-collection","paired-collection"];
const libraryKinds = [...collectionKinds,"saved"];
const audioForms = Object.keys(listeningFormats);
const activityAreas = ["practice","library"];
const freeResponse = form => form === "recall" || form === "sentence";

export function activityFor(area) {
  const mode = read("activity." + area);
  if ((!mode || mode === "quiz") && read("preferences")?.listeningAreas?.includes(area)) return "listening";
  return ["quiz","cards","speaking"].includes(mode) ? mode : "quiz";
}
export function setActivity(area,mode) {
  if (!activityAreas.includes(area) || !["quiz","cards","speaking","listening"].includes(mode)) return;
  const p = preferences(), wasListening = p.listeningAreas.includes(area);
  if (wasListening !== (mode === "listening")) {
    p.listeningAreas = activityAreas.filter(key => key === area ? mode === "listening" : p.listeningAreas.includes(key));
    write("preferences",p);
  }
  // Older clients can still import this profile and use its text quiz settings.
  write("activity." + area,mode === "listening" ? "quiz" : mode);
}
export const phraseCollections = {
  "advanced-picks":everydayAdvancedIds, "advanced-daily":fluentIds, "real-life-talk":realTalkIds, "active-words":activeWordIds, "everyday-speaking":everydaySpeakingIds,
  "natural-replies":naturalReplyIds, "everyday-roleplay":roleplayIds, "conversation-skills":conversationSkillIds, "everyday-scenes":everydaySituationIds, "advanced-update":advancedUpdateIds, "new-arrivals":newArrivalIds, "this-update":thisUpdateIds, latest:latestIds, "new-words":newWordsIds,
  essentials:essentialsIds, recordings:recordedIds, tone:toneIds
};
export const optionIds = {
  levels:Object.keys(levels), topics:Object.keys(topics), skills:Object.keys(modes), types:Object.keys(entryTypes),
  forms:questionForms, listening:audioForms, frequencies:Object.keys(frequencies), tones:Object.keys(tones), examples:["sentence","dialogue"], fronts:["en-ko","ko-en"],
  quizHistory:["new","retry","learning","familiar"], situations:Object.keys(situations), moves:Object.keys(conversationGoals), studyHistory:["unpracticed","practiced"],
  sources:[...Object.keys(phraseCollections),...Object.keys(stages).map(s => "stage-"+s),"bookmarks","study-list","mistakes","learning","due","known"], status:["pending","reviewed"]
};
export function optionsFor(area,field) {
  return area === "daily" && field === "forms" ? wordChoices : optionIds[field];
}
function selection(value, allowed, fallback = []) {
  if (!Array.isArray(value)) return fallback;
  return allowed.filter(id => value.includes(id));
}
export {setSize};
function validLength(value, fallback) {
  if (value === "all") return value;
  return Number.isInteger(value) && value > 0 ? Math.min(value,questions.length) : fallback;
}
function oldForms(format) {
  if (format === "both") return ["en-ko","ko-en"];
  return format === "mixed" ? [] : [format];
}
function readConfig(area, value, defaults) {
  const config = {};
  for (const [field,fallback] of Object.entries(defaults)) {
    config[field] = field === "length" ? validLength(value?.length,fallback)
      : selection(value?.[field],optionsFor(area,field),fallback);
  }
  return config;
}
export function preferences() {
  const value = read("preferences") || {};
  const level = Object.hasOwn(levels,value.level) ? value.level : "advanced";
  const dailyLevel = Object.hasOwn(levels,value.dailyLevel) ? value.dailyLevel : "advanced";
  const topic = Object.hasOwn(topics,value.topic) ? value.topic : "all";
  const format = value.edition === quizEdition && Object.hasOwn(formats,value.format) ? value.format : "definition";
  const wordFormat = Object.hasOwn(wordFormats,value.wordFormat) ? value.wordFormat : "definition";
  const length = validLength(value.length,6);
  const defaults = {levels:[level],topics:topic === "all" ? [] : [topic],skills:[],types:[],situations:[],moves:[],studyHistory:[],frequencies:[],examples:[],tones:[],forms:oldForms(format),sources:[],status:[],quizHistory:[],listening:[],length};
  return {trainingLength:planSizes.includes(value.trainingLength) ? value.trainingLength : 40,edition:quizEdition,korean:value.korean === true,targets:readTargets(value.targets),review:reviewSettings(value.review),listeningAreas:selection(value.listeningAreas,activityAreas),level,dailyLevel,topic,format,wordFormat,length,
    practice:readConfig("practice",value.practice,defaults),
    library:readConfig("library",value.library,{...defaults,levels:[],topics:[],forms:oldForms(wordFormat),length}),
    cards:readConfig("cards",value.cards,{...defaults,levels:[],topics:[],fronts:["en-ko"]}),
    daily:readConfig("daily",value.daily,{levels:[dailyLevel],forms:oldForms(wordFormat),frequencies:[]})};
}
export function setReviewSettings(settings) {
  const prefs = preferences();
  const input = {...prefs.review,...settings};
  const next = reviewSettings(input);
  if (Object.keys(next).some(key => next[key] !== input[key])) return false;
  prefs.review = next;
  write("preferences",prefs);
  return true;
}

export function getReviewPlan() {
  const today = dayNumber(dateKey());
  if (!cachedPlan || cachedPlan.today !== today) {
    cachedPlan = buildReviewPlan(attempts(),flashSets(),getSaved(),today,preferences().review.bookmarks);
  }
  return cachedPlan;
}

export function setSkillTarget(track,score,band) {
  if (!validTrack(track) || (score !== null && !validScore(score)) ||
      (track === "overall" && band !== null && !Object.hasOwn(levels,band))) return false;
  const p = preferences();
  if (score === null) delete p.targets.scores[track]; else p.targets.scores[track] = score;
  if (track === "overall") p.targets.band = band;
  write("preferences",p); return true;
}
export function setWeeklyScore(score) {
  const p=preferences();
  p.targets=readTargets({...p.targets,weeklyScore:score});
  write("preferences",p);
}
export function setWeeklyGoal(days) {
  if (!Number.isInteger(days) || days < 1 || days > 7) return false;
  const p = preferences(); p.targets.weeklyDays = days;
  write("preferences",p); return true;
}
export function setOptions(area,changes) {
  if (!["practice","library","daily","cards"].includes(area)) return;
  const prefs = preferences();
  if (area === "library" && Array.isArray(changes.sources)) {
    const wasTone = prefs.library.sources.join() === "tone", isTone = changes.sources.join() === "tone";
    if (isTone && !wasTone) {
      write("library.beforeTone",prefs.library.forms);
      changes = {forms:["tone"],...changes};
    } else if (wasTone && !isTone && prefs.library.forms.join() === "tone") {
      const previous = read("library.beforeTone");
      if (Array.isArray(previous)) changes = {forms:previous,...changes};
    }
  }
  if (changes.types && !changes.skills) changes = {...changes,skills:[]};
  if (changes.skills && !changes.types) changes = {...changes,types:[]};
  prefs[area] = readConfig(area,{...prefs[area],...changes},prefs[area]);
  write("preferences",prefs);
}
// Single-value settings from earlier releases map onto the same stored preferences.
export function setPreference(key,value) {
  const p = preferences();
  if (!["korean","level","dailyLevel","topic","format","wordFormat","length"].includes(key)) return;
  p[key] = value;
  if (key === "level") p.practice.levels = [value];
  if (key === "dailyLevel") p.daily.levels = [value];
  if (key === "topic") p.practice.topics = value === "all" ? [] : [value];
  if (key === "length") p.practice.length = p.library.length = value;
  if (key === "format" || key === "wordFormat") {
    p.format = value;
    p.practice.forms = oldForms(value);
    if (Object.hasOwn(wordFormats,value)) {
      p.wordFormat = value;
      p.daily.forms = p.library.forms = oldForms(value);
    }
  }
  write("preferences",p);
}
// A learner can still open an old deck by ID. A new level-filtered start
// must not silently resume a deck containing words outside that selection.
function fitsBands(item,bands) {
  const target=byId[item.id];
  if (!target || !bands.includes(target.level)) return false;
  return target.mode!=="vocabulary" || item.form==="nuance" ||
    (item.peers || []).every(id=>byId[id]?.level===target.level);
}
function currentDeckKey(id,bands) {
  const existing=getAttempt(id);
  return existing && !existing.finished && !existing.deck.every(item=>fitsBands(item,bands)) ? id+"-regraded" : id;
}

export function dailySelection(prefs = preferences()) {
  const bands = prefs.daily.levels.length ? prefs.daily.levels : optionIds.levels;
  const forms = prefs.daily.forms.length ? prefs.daily.forms : wordChoices;
  const format = forms.join("+") === "en-ko+ko-en" ? "both" : forms.join("+");
  const frequencies = prefs.daily.frequencies.length === optionIds.frequencies.length ? [] : prefs.daily.frequencies;
  const id = ["daily" + quizEdition,dateKey(),bands.join("+"),format,...frequencies].join("-");
  return {bands,forms,format,frequencies,id:currentDeckKey(id,bands)};
}

export function dailyTheme(key = dateKey()) {
  const topic = topicOfDay(key);
  return {topic, title:topics[topic][2]};
}
export function dailyExpression(key = dateKey(), level = dailySelection().bands[0]) {
  const nearby = groups.get(groupKey(topicOfDay(key),level,"expressions")).filter(q => q.type === "idiom");
  const entries = nearby.length ? nearby : questions.filter(q => q.level === level && q.type === "idiom");
  const day = dayNumber(key);
  const visit = nearby.length ? Math.floor(day / Object.keys(topics).length) : day;
  return entries[((visit % entries.length) + entries.length) % entries.length];
}
const includes = (selected,value) => !selected.length || selected.includes(value);
export function matchingEntries(config, entries = questions, forQuiz = true) {
  const selectedStages = config.sources.filter(s => s.startsWith("stage-")).map(s => s.slice(6));
  const mastery = selectedStages.length ? getMastery() : null;
  const collections = config.sources.filter(id => Object.hasOwn(phraseCollections,id)).map(id => phraseCollections[id]);
  const saved = config.sources.includes("bookmarks") ? new Set(getSaved().map(q => q.id)) : null;
  const studyList = config.sources.includes("study-list") ? new Set(getStudyList()) : null;
  const missed = config.sources.includes("mistakes") ? getMistakes() : null;
  const ratings = config.sources.some(id => ["learning","due","known"].includes(id)) ? getCardRatings() : null;
  const memory = config.quizHistory?.length ? quizMemory() : null;
  const practiced = config.studyHistory?.length === 1 ? getReviewPlan().practicedIds : null;
  const today = ratings ? dayNumber(dateKey()) : 0;
  return entries.filter(q => {
    if (!includes(config.levels,q.level) || !includes(config.skills,q.mode) || !includes(config.topics,q.topic) || !includes(config.frequencies,q.frequency)) return false;
    if (config.types?.length && !config.types.includes(q.type)) return false;
    if (config.situations?.length && !config.situations.includes(q.situation)) return false;
    if (config.moves?.length && !config.moves.includes(q.move)) return false;
    if (practiced && practiced.has(q.id) !== config.studyHistory.includes("practiced")) return false;
    if (config.tones?.length && !config.tones.includes(q.tone?.key)) return false;
    if (config.examples?.length && !config.examples.includes(q.dialogue ? "dialogue" : "sentence")) return false;
    if (memory && !config.quizHistory.includes(practiceStage(memory.get(canonicalId(q.id))))) return false;
    const mistake = missed?.get(q.id);
    const rating = ratings?.get(q.id);
    const inCards = rating && (config.sources.includes(rating.state) || (config.sources.includes("due") && rating.due <= today));
    const inSource = !config.sources.length || (mastery && selectedStages.includes(stageFor(mastery,q.id))) || collections.some(collection => collection.has(q.id)) ||
      saved?.has(q.id) || studyList?.has(q.id) || (mistake && includes(config.status,mistake.status)) || inCards;
    return inSource && (!forQuiz || !config.forms.length || config.forms.some(form => supportsForm(q,form)));
  });
}
export function practicePool(kind, settings = preferences()) {
  const config = settings.practice;
  return matchingEntries(kind === "mix" ? config : {...config,skills:[kind]});
}
function configScope(config) {
  const scope = [config.levels,config.topics,config.skills,config.frequencies,config.forms,config.sources,
    config.sources.includes("mistakes") ? config.status : [],config.length,...(config.examples?.length ? [config.examples] : []),...(config.tones?.length ? [config.tones] : []),...(config.types?.length ? [{types:config.types}] : [])];
  if (config.sources.includes("study-list")) scope.push({studyList:getStudyList().sort()});
  if (config.quizHistory?.length) scope.push({quizHistory:config.quizHistory});
  if (config.situations?.length) scope.push({situations:config.situations});
  if (config.moves?.length) scope.push({moves:config.moves});
  if (config.studyHistory?.length === 1) scope.push({studyHistory:config.studyHistory});
  return JSON.stringify(scope);
}

// Long sets store their fixed deck once. Selecting an answer only rewrites the progress record.
function packDeck(deck) {
  const ids = [], positions = new Map();
  function ref(id) {
    if (!positions.has(id)) { positions.set(id,ids.length); ids.push(id); }
    return positions.get(id);
  }
  const cards = deck.map(({id,order,form,sample,peers,peerSamples,...extra}) =>
    [ref(id),order,form,sample,peers?.map(ref),peerSamples,...(Object.keys(extra).length ? [extra] : [])]);
  return {ids,cards};
}
function loadDeck(id) {
  if (deckCache.has(id)) return deckCache.get(id);
  const pack = read("deck." + id);
  if (!Array.isArray(pack?.cards) || !Array.isArray(pack.ids)) return;
  const deck = pack.cards.map(([target,order,form,sample,peers,peerSamples,extra]) => form
    ? {...extra,id:pack.ids[target],order,form,sample,peers:peers.map(i => pack.ids[i]),peerSamples}
    : {id:pack.ids[target],order});
  deckCache.set(id,deck);
  return deck;
}
function saveAttempt(record) {
  const key = "attempt." + record.id;
  if (record.deck.length < 50) { write(key,record); return; }
  const {deck,...progress} = record;
  if (!deckCache.has(record.id)) {
    write("deck." + record.id,packDeck(deck));
    deckCache.set(record.id,deck);
  }
  write(key,progress,profile.volatile("deck." + record.id));
}

function validQuizItem(item) {
  const entry = byId[item?.id];
  if (!entry || !Array.isArray(item.order)) return false;
  if (item.shadow && (item.form!=="sentence" || !recordedIds.has(item.id))) return false;
  if (item.form==="nuance") return trioFor.has(item.id) && item.order.length===3 && [0,1,2].every(i=>item.order.includes(i));
  if (item.turn && turns.get(item.turn)?.id !== item.id) return false;
  if (item.personal !== undefined && !speakingTasks[item.personal]) return false;
  if (item.translate && item.form === "recall") return item.order.length === 4 && Array.isArray(item.peers);
  if (item.form === "tone") {
    return Boolean(entry.tone) && item.order.length === 2 && item.order.includes(0) && item.order.includes(1) &&
      Array.isArray(item.peers) && item.peers.length === 0;
  }
  if (item.order.length !== 4) return false;
  return !item.form || ((questionForms.includes(item.form) || isListening(item.form)) && Array.isArray(item.peers) &&
    item.peers.length === (item.form === "sentence" ? 0 : 3) && item.peers.every(id => byId[id]));
}
export function getAttempt(id) {
  const record = read("attempt." + id);
  if (!record || record.id !== id) return null;
  if (!record.deck) record.deck = loadDeck(id);
  if (!Array.isArray(record.deck) || !record.deck.length ||
      !Array.isArray(record.answers) || !Number.isInteger(record.index) || record.index < 0 ||
      record.index >= record.deck.length || !record.deck.every(validQuizItem)) return null;
  return record;
}

export function attempts() {
  return cachedAttempts ??= keys("attempt.").map(key => getAttempt(key.slice(8))).filter(Boolean);
}
profile.subscribe(reason => {
  if (reason === "write") return;
  cachedAttempts = cachedMistakes = cachedRatings = cachedPlan = cachedQuizMemory = undefined;
  cachedMastery = cachedTraining = undefined;
  deckCache.clear(); flashDecks.clear(); cardDays = new Map(); lastGradeTime = 0;
});
globalThis.addEventListener?.("storage",e => profile.onStorage(e.key));

// Derive the notebook from graded answers, including paused sessions and older records.
export function getMistakes() {
  if (cachedMistakes) return cachedMistakes;
  const byEntry = new Map(), correctAt = new Map();
  for (const a of attempts()) {
    if (isAssessment(a.kind) && !a.finished) continue;
    a.answers.forEach((answer,index) => {
      const item = a.deck[index];
      if (!item) return;
      const time = a.gradedAt?.[index] ?? a.finished ?? a.started ?? 0;
      const id = canonicalId(item.id);
      // A comfortable reply in one conversation cannot clear a different speaking prompt.
      const separate = item.shadow || item.form==="nuance" || item.form === "sentence" && (item.turn || item.spontaneous || item.personal !== undefined || hasDialoguePair(byId[item.id]));
      const key = item.shadow ? id+"~shadow" : item.form==="nuance" ? id+"~nuance" : separate ? id + "~" + contextKey(item) : id;
      if (answer === 0) {
        if (!item.shadow && item.form!=="nuance") correctAt.set(id,Math.max(correctAt.get(id) || 0,time));
        if (separate) correctAt.set(key,Math.max(correctAt.get(key) || 0,time));
        return;
      }
      if (!byEntry.has(id)) byEntry.set(id,{count:0,prompts:new Map()});
      const record = byEntry.get(id);
      record.count++;
      if (time >= (record.prompts.get(key)?.time ?? -1)) {
        record.prompts.set(key,{key,time,item,answer,written:a.written?.[index],session:a.id});
      }
    });
  }
  const mistakes = new Map();
  for (const [id,{count,prompts}] of byEntry) {
    const latest = [...prompts.values()].sort((a,b) => b.time - a.time);
    const pending = latest.filter(prompt => (correctAt.get(prompt.key) ?? -1) <= prompt.time);
    mistakes.set(id,{...(pending[0] || latest[0]),count,status:pending.length ? "pending" : "reviewed",
      pendingItems:pending.map(prompt => prompt.item)});
  }
  cachedMistakes = mistakes;
  return mistakes;
}

const timestamp = attempt => attempt.finished || attempt.started;
export function history() { return attempts().filter(a => a.finished).sort((a, b) => b.finished - a.finished); }
function legacyScopeMatches(a,config,sourceId) {
  if (typeof a.scope !== "string" || a.scope.startsWith("[") || config.frequencies.length || config.status.length || config.examples?.length || config.tones?.length || config.types?.length || config.quizHistory?.length || config.situations?.length || config.moves?.length || config.studyHistory?.length === 1) return false;
  const [level,topic,length,format] = a.scope.split("/");
  if (Number(length) !== config.length) return false;
  const same = (actual,expected) => actual.join() === expected.join();
  if (a.kind === "collection") {
    let old;
    try { old = JSON.parse(a.sourceId); } catch { return false; }
    if (!Array.isArray(old) || old.length !== 5) return false;
    const [tab,search,skill,band,subject] = old;
    return sourceId === JSON.stringify(search) && same(config.sources,tab === "saved" ? ["bookmarks"] : []) &&
      same(config.skills,skill === "all" ? [] : [skill]) && same(config.levels,band === "all" ? [] : [band]) &&
      same(config.topics,subject === "all" ? [] : [subject]) && same(config.forms,oldForms(a.wordFormat || "definition"));
  }
  if (a.kind === "saved") return same(config.forms,oldForms(a.wordFormat || "definition")) && !config.levels.length && !config.topics.length && !config.skills.length;
  return !config.sources.length && !config.skills.length && same(config.levels,[level]) &&
    same(config.topics,topic === "all" ? [] : [topic]) && same(config.forms,oldForms(format));
}
function attemptConfig(kind,prefs) {
  const config = libraryKinds.includes(kind) ? prefs.library : prefs.practice;
  if (kind === "listening" || kind === "listening-collection") return {...config,forms:config.listening.length ? config.listening : audioForms};
  return speakingKinds.includes(kind) ? {...config,forms:["sentence"]} : config;
}
export function findAttempt(kind, sourceId, prefs = preferences()) {
  if (kind === "weekly") return getAttempt(weeklyKey()) || undefined;
  if (kind === "training") return getAttempt(trainingKey(prefs)) || undefined;
  if (kind === "daily") return getAttempt(dailySelection(prefs).id) || undefined;
  if (kind === "exam" || kind === "memory-review") return attempts().filter(a => a.kind === kind && !a.finished).sort((a,b) => b.started - a.started)[0];
  const config = attemptConfig(kind,prefs);
  const scope = configScope(config);
  const candidates = attempts().filter(a => {
    if (a.finished || a.kind !== kind) return false;
    if (["roleplay","personal","stage-practice","nuance","shadowing","weaknesses"].includes(kind) || kind === "reply-review" || kind === "checkpoint" || kind === "skill-practice" || kind === "review" || kind === "mistake" || kind === "reply" || kind === "exam-practice" || kind === "listening-lesson" || kind === "listening-review") return a.sourceId === sourceId;
    if (a.edition !== quizEdition) return false;
    const same = a.scope === scope && (!collectionKinds.includes(kind) || a.sourceId === sourceId);
    if (!same && !legacyScopeMatches(a,config,sourceId)) return false;
    if (config.levels.length && !a.deck.slice(a.answers.length).every(item=>fitsBands(item,config.levels))) return false;
    // A changed bookmark or review status can change a collection while a round is paused.
    if (kind==="shadow-collection") {
      const remaining=a.deck.slice(a.answers.length).map(item=>byId[item.id]);
      return matchingEntries(config,remaining,false).length===remaining.length;
    }
    if (kind === "saved" || config.sources.length || config.quizHistory?.length || config.studyHistory?.length === 1) {
      // Finish the current pair even if the first reply changed its review or practice status.
      const next = kind === "paired-collection" && a.index % 2 === 1 ? a.index + 1 : a.answers.length;
      const remaining = a.deck.slice(next).map(item => byId[canonicalId(item.id)]);
      return matchingEntries(kind === "saved" ? {...config,sources:["bookmarks"]} : config,remaining).length === remaining.length;
    }
    return true;
  });
  return candidates.sort((a,b) => timestamp(b) - timestamp(a))[0];
}

export function getMastery() {
  return cachedMastery ??= masteryFrom(attempts(),flashSets());
}
export function stageCounts() {
  const counts = Object.fromEntries(Object.keys(stages).map(s => [s,0]));
  const mastery = getMastery();
  for (const q of questions) counts[stageFor(mastery,q.id)]++;
  return counts;
}
export function setTrainingLength(length) {
  if (planSizes.includes(length)) write("preferences",{...preferences(),trainingLength:length});
}
function trainingKey(prefs) {
  const {bands,frequencies} = dailySelection(prefs);
  return currentDeckKey(["training",dateKey(),prefs.trainingLength,...bands,...frequencies].join("-"),bands);
}
export function todaysTraining() {
  const prefs = preferences(), key = trainingKey(prefs);
  const attempt = getAttempt(key);
  if (attempt) return {attempt,deck:attempt.deck};
  if (cachedTraining?.key === key) return cachedTraining;
  const {bands,frequencies} = dailySelection(prefs);
  const deck = buildTraining({key,day:dayNumber(dateKey()),length:prefs.trainingLength,bands,frequencies,
    mastery:getMastery(),due:getReviewPlan().due,mistakes:getMistakes(),saved:new Set(getSaved().map(q => q.id))});
  return cachedTraining = {key,deck};
}

function quizMemory() {
  return cachedQuizMemory ??= buildQuizMemory(attempts());
}

function balancedDeck(pool, config) {
  const selected = adaptiveEntries(pool,config,quizMemory(),koreanStudyDay(Date.now()));
  const styles = config.forms.length ? config.forms : shuffle(questionForms);
  const times = new Map();
  return selected.map(entry => {
    const compatible = styles.filter(id => supportsForm(entry,id));
    const form = compatible.reduce((best,id) => (times.get(id) || 0) < (times.get(best) || 0) ? id : best);
    times.set(form,(times.get(form) || 0) + 1);
    return makeItem(entry,form);
  });
}

const personalizedKinds = new Set(["daily","mix","saved","collection","listening","listening-collection","skill-practice","exam-practice",...Object.keys(modes)]);

export function newAttempt(kind, sourceId, collection) {
  const day = dateKey();
  const prefs = preferences();
  const config = attemptConfig(kind,prefs);
  let deck, title, id, wordFormat, dailyFrequencies;
  if (kind==="weekly") {
    id=weeklyKey();
    const existing=getAttempt(id);
    if (existing) return existing;
    deck=weeklyDeck(id);
    title="Weekly test";
  } else if (kind==="nuance") {
    deck=nuanceDeck(sourceId);
    title="Nuance quiz";
  } else if (kind==="shadowing" || kind==="shadow-collection") {
    deck=shadowDeck(sourceId,collection,config.length);
    title="Shadowing";
  } else if (kind==="weaknesses") {
    deck=shuffle(targetedItems(getMistakes(),sourceId)).slice(0,20).map(item=>({...item,order:shuffle(item.order)}));
    title="Targeted review";
  } else if (kind === "training") {
    id = trainingKey(prefs);
    const existing = getAttempt(id);
    if (existing) return existing;
    deck = todaysTraining().deck;
    title = "Daily training";
  } else if (kind === "roleplay") {
    const paused = findAttempt(kind,sourceId);
    if (paused) return paused;
    deck = storyDeck(sourceId);
    title = storyById.get(sourceId)?.title[0];
  } else if (kind === "personal" || kind === "stage-practice") {
    const mastery = getMastery();
    const pool = kind === "personal" ? [byId[sourceId]].filter(Boolean) :
      questions.filter(q => stageFor(mastery,q.id) === sourceId);
    deck = shuffle(pool).slice(0,10).map(q => personalItem(q,dayNumber(day),mastery));
    title = "Use it in your own words";
  } else if (kind === "exam") {
    const paused = findAttempt("exam");
    if (paused) return paused;
    deck = buildExam(attempts().filter(a => a.kind === "exam"));
    title = "English skill check";
  } else if (kind === "memory-review") {
    const paused = findAttempt(kind);
    if (paused) return paused;
    deck = reviewDeck(getReviewPlan(),prefs.review);
    title = "Scheduled review";
  } else if (kind === "checkpoint" || kind === "skill-practice") {
    if (!validTrack(sourceId) || (kind === "checkpoint" && sourceId === "overall")) return null;
    const paused = findAttempt(kind,sourceId);
    if (paused) return paused;
    const fallback = sourceId === "overall" && prefs.targets.band || prefs.practice.levels[0] || "advanced";
    deck = kind === "checkpoint" ? checkpointDeck(sourceId,attempts()) : trainingDeck(sourceId,attempts(),fallback,Math.random,quizMemory());
    title = skillTracks[sourceId].label[0] + (kind === "checkpoint" ? " skill check" : " practice");
  } else if (kind === "daily") {
    const selection = dailySelection(prefs);
    id = selection.id;
    const existing = getAttempt(id);
    if (existing) return existing;
    dailyFrequencies = selection.frequencies;
    const previous = attempts().filter(a => a.kind === "daily" && a.edition === quizEdition && a.day === day &&
      (a.dailyFrequencies || []).join() === dailyFrequencies.join());
    const anchors = selection.bands.flatMap(level => {
      for (const a of previous) {
        const same=a.deck.filter(item=>byId[item.id].level===level);
        if (same.length===5 && same.every(item=>fitsBands(item,[level]))) return same;
      }
      return [];
    });
    deck = dailyItems(day,selection.bands,selection.forms,anchors,dailyFrequencies,quizMemory());
    wordFormat = selection.format;
    title = dailyFrequencies.length ? "Daily frequency mix" : dailyTheme(day).title;
  } else if (kind === "listening-lesson") {
    if (!Object.hasOwn(listeningLessons,sourceId)) return null;
    const lesson = listeningLessons[sourceId];
    deck = lesson.ids.map(id => makeItem(byId[id],"listen-line",Math.random,0));
    title = lesson.title[0];
  } else if (kind === "reply-review") {
    const {items} = speakingFollowup(getAttempt(sourceId));
    deck = items.map(item=>makeItem(byId[item.id],"sentence",Math.random,item.sample ?? 0));
    title = "Speak the replies";
  } else if (kind === "listening-review") {
    const original = getAttempt(sourceId);
    if (!original?.finished) return null;
    const missed = original.deck.filter((_,i) => original.answers[i] !== 0);
    deck = (missed.length ? missed : original.deck).map(item => {
      const entry = byId[item.id];
      return makeItem(entry,entry.mode === "vocabulary" ? "listen-word" : "listen-line",Math.random,item.sample ?? 0);
    });
    title = "Listening review";
  } else if (kind === "listening" || kind === "listening-collection") {
    const pool = kind === "listening-collection" ? collection || [] : questions;
    deck = balancedDeck(matchingEntries(config,pool),config);
    title = "Listening practice";
  } else if (kind === "exam-practice") {
    const original = getAttempt(sourceId), result = examResult(original);
    if (!result) return null;
    const {level,skill,forms} = examFocus(result), seen = new Set(original.deck.map(item => item.id));
    const pool = questions.filter(q => q.level === level && q.mode === skill && q.surface && !seen.has(q.id) && (skill !== "conversation" || q.dialogue));
    deck = balancedDeck(pool,{levels:[level],skills:[skill],topics:[],forms,length:12});
    title = "Exam follow-up practice";
  } else if (kind === "review") {
    const original = getAttempt(sourceId);
    if (!original?.finished) return null;
    deck = original.deck.filter((_,i) => original.answers[i] !== 0).map(item => ({...item,order:shuffle(item.order)}));
    title = "Review missed questions";
  } else if (kind === "mistake") {
    const record = getMistakes().get(canonicalId(sourceId));
    if (!record) return null;
    const items = record.pendingItems.length ? record.pendingItems : [record.item];
    deck = items.map(item => ({...item,order:shuffle(item.order)}));
    title = "Mistake review";
  } else if (kind === "reply") {
    const [entryId,variant = "0"] = String(sourceId).split("~");
    const sample = Number(variant), entry = byId[entryId];
    if (!Number.isInteger(sample) || !entry?.samples?.[sample]?.dialogue) return null;
    deck = [makeItem(entry,"sentence",Math.random,sample)];
    title = "Practice this reply";
  } else if (kind === "paired-collection") {
    const pool = matchingEntries(config,collection || []).filter(hasDialoguePair);
    const selected = adaptiveEntries(pool,config,quizMemory(),koreanStudyDay(Date.now()));
    deck = selected.flatMap(entry => shuffle([0,1]).map(sample => makeItem(entry,"sentence",Math.random,sample)));
    title = "Two situations";
  } else if (speakingKinds.includes(kind)) {
    const pool = kind === "speaking-collection" ? collection || [] : questions;
    deck = balancedDeck(matchingEntries(config,pool),config);
    title = "Speak & write";
  } else if (kind === "saved" || kind === "collection") {
    const pool = kind === "saved" ? getSaved() : collection || [];
    const eligible = matchingEntries(kind === "saved" ? {...config,sources:["bookmarks"]} : config,pool);
    deck = balancedDeck(eligible,config);
    title = kind === "saved" || config.sources.join() === "bookmarks" ? "Bookmark practice"
      : config.sources.join() === "mistakes" ? "Mistake notebook" : config.sources.join() === "study-list" ? "Study list practice"
      : config.forms.join() === "tone" ? "Tone practice" : "Phrasebook practice";
  } else if (kind === "mix" || Object.hasOwn(modes,kind)) {
    deck = balancedDeck(practicePool(kind,prefs),config);
    title = kind !== "mix" ? modes[kind].title : config.topics.length === 1 ? topics[config.topics[0]][0] : "Your practice set";
  } else return null;
  if (!deck.length) return null;
  id ??= globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
  const bands = new Set(deck.map(item => byId[item.id].level));
  const level = bands.size === 1 ? [...bands][0] : undefined;
  const record = {id,kind,title,level,day,started:Date.now(),deck,answers:[],gradedAt:[],index:0,selected:null,finished:null,
    edition:quizEdition,scope:configScope(config),wordFormat,dailyFrequencies,written:{},draft:""};
  if (personalizedKinds.has(kind)) {
    const memory = quizMemory(), mix = {new:0,retry:0,learning:0,familiar:0};
    for (const item of deck) mix[practiceStage(memory.get(canonicalId(item.id)))]++;
    record.selectionMix = mix;
  }
  if (sourceId) record.sourceId = sourceId;
  saveAttempt(record);
  return record;
}

export function setListeningAccess(id,index,action) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.answers[index] !== undefined || !isListening(a.deck[index].form)) return a;
  if (isAssessment(a.kind) && action !== "audio") return a;
  a.listenVia ??= {};
  if (action === "audio") {
    if (a.listenVia[index]) return a;
    a.listenVia[index] = "audio";
  } else if (action === "show") { a.listenVia[index] = "text"; a.transcriptIndex = index; }
  else if (action === "hide") { delete a.transcriptIndex; }
  else return a;
  saveAttempt(a); return a;
}

// Read the latest attempt before each change so a returning tab cannot submit a question twice.
export function selectAnswer(id, index, choice) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.answers[index] !== undefined || freeResponse(a.deck[index].form) || (isListening(a.deck[index].form) && !a.listenVia?.[index]) || !a.deck[index].order.includes(choice)) return a;
  a.selected = choice;
  saveAttempt(a);
  return a;
}

export function typeAnswer(id,index,text) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.answers[index] !== undefined || !freeResponse(a.deck[index].form) || a.revealedIndex === index) return a;
  a.draft = String(text).slice(0,a.deck[index].form === "sentence" ? 1000 : 300);
  saveAttempt(a);
  return a;
}

export function revealSentence(id,index) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.answers[index] !== undefined || a.deck[index].form !== "sentence" || a.revealedIndex === index) return a;
  a.revealedIndex = index;
  saveAttempt(a);
  return a;
}
function markAnswered(a,index,answer) {
  a.answers.push(answer);
  a.gradedAt ??= [];
  lastGradeTime = Math.max(Date.now(),lastGradeTime + 1);
  a.gradedAt[index] = lastGradeTime;
}
export function noteHint(id,index) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.answers[index] !== undefined || a.revealedIndex === index || a.hints?.[index]) return;
  (a.hints ??= {})[index] = true;
  saveAttempt(a);
}

export function choosePath(id,path) {
  const a = getAttempt(id);
  if (!a || a.kind !== "roleplay" || a.finished || a.index !== 0 || a.revealedIndex !== 0 || ![0,1].includes(path)) return;
  a.path = path;
  a.deck = storyDeck(a.sourceId,path);
  saveAttempt(a);
}

export function rateSentence(id,index,comfortable,independent=false) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.revealedIndex !== index || a.answers[index] !== undefined ||
      a.deck[index].form !== "sentence" || typeof comfortable !== "boolean") return a;
  if (a.kind === "roleplay" && index === 0 && !Number.isInteger(a.path)) return a;
  if (comfortable && independent && !a.deck[index].shadow && !a.hints?.[index]) (a.independent ??= {})[index] = true;
  a.written[index] = (a.draft || "").trim();
  markAnswered(a,index,comfortable ? 0 : 1);
  return advanceRecord(a,index);
}
export function checkAnswer(id, index, skip = false) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.answers[index] !== undefined) return a;
  const item = a.deck[index];
  if (item.form === "sentence" || (isListening(item.form) && !a.listenVia?.[index])) return a;
  if (item.form === "recall") {
    const text = skip ? "" : (a.draft || "").trim();
    if (!text && !skip) return a;
    a.written[index] = text;
    markAnswered(a,index,matchesRecall(text,item.translate ? byId[item.id].term : inContext(byId[item.id],item.sample).surface) ? 0 : 1);
  } else {
    if (!item.order.includes(a.selected)) return a;
    markAnswered(a,index,a.selected);
  }
  if (isAssessment(a.kind)) return advanceRecord(a,index);
  saveAttempt(a);
  return a;
}

export function advance(id, index) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.answers[index] === undefined) return a;
  return advanceRecord(a,index);
}
function advanceRecord(a,index) {
  if (index + 1 === a.deck.length) {
    a.finished = Date.now();
    a.completedDay = dateKey();
  } else {
    a.index += 1;
    a.selected = null;
    a.draft = "";
    delete a.revealedIndex;
    delete a.transcriptIndex;
  }
  saveAttempt(a);
  return a;
}

const reviewIntervals = [1,3,7,14,30,60];
const flashDecks = new Map();
export function getFlashSet(id) {
  const record = read("flash." + id);
  if (!record || record.id !== id || !Array.isArray(record.ratings)) return null;
  const cards = record.cards || flashDecks.get(id) || read("flashdeck." + id);
  if (!Array.isArray(cards) || !cards.length || record.ratings.length > cards.length || !cards.every(key => byId[key])) return null;
  return {...record,cards};
}
export function flashSets() {
  return keys("flash.").map(key => getFlashSet(key.slice(6))).filter(Boolean).sort((a,b) => b.started - a.started);
}
export function pausedCards() { return flashSets().filter(s => !s.finished); }
export function completedCardSets() { return flashSets().filter(s => s.finished); }

function saveFlash(record) {
  if (record.cards.length < 50) { write("flash." + record.id,record); return; }
  const {cards,...progress} = record;
  if (!flashDecks.has(record.id)) {
    // A resumed deck already on disk is immutable.
    if (!read("flashdeck." + record.id)) write("flashdeck." + record.id,cards);
    flashDecks.set(record.id,cards);
  }
  write("flash." + record.id,progress,profile.volatile("flashdeck." + record.id));
}
export function getCardRatings() {
  if (cachedRatings) return cachedRatings;
  const events = new Map();
  for (const s of flashSets()) s.ratings.forEach((time,index) => {
    const id = canonicalId(s.cards[index]);
    if (!events.has(id)) events.set(id,[]);
    events.get(id).push(time);
  });
  const ratings = new Map();
  cardDays = new Map();
  for (const [id,times] of events) {
    times.sort((a,b) => Math.abs(a) - Math.abs(b));
    let streak = 0, previousDay, due = 0, state;
    for (const time of times) {
      // All practice dates use Seoul time (UTC+9).
      const day = koreanStudyDay(Math.abs(time));
      cardDays.set(day,(cardDays.get(day) || 0) + 1);
      state = time < 0 ? "learning" : "known";
      if (state === "learning") { streak = 0; due = day; }
      else {
        if (day !== previousDay || !streak) streak = Math.min(streak + 1,reviewIntervals.length);
        due = day + reviewIntervals[streak - 1];
      }
      previousDay = day;
    }
    ratings.set(id,{state,due,streak,reviews:times.length});
  }
  cachedRatings = ratings;
  return ratings;
}
export function flashActivity() {
  getCardRatings();
  return cardDays;
}
export function flashCounts() {
  const counts = {learning:0,due:0,known:0};
  const today = dayNumber(dateKey());
  for (const rating of getCardRatings().values()) {
    counts[rating.state]++;
    if (rating.due <= today) counts.due++;
  }
  return counts;
}
export function startCards(area = "cards", collection, collectionKey = "", repeatFrom) {
  const prefs = preferences(), config = prefs[area] || prefs.cards;
  let pool = matchingEntries(config,collection || questions,false);
  const requested = area === "cards" || activityFor(area) === "cards" ? [] : config.forms.filter(id => optionIds.fronts.includes(id));
  const fronts = requested.length ? requested : prefs.cards.fronts.length ? prefs.cards.fronts : optionIds.fronts;
  const scope = JSON.stringify([area,configScope(config),fronts,collectionKey,repeatFrom || null]);
  const ratings = getCardRatings();
  if (repeatFrom) {
    const previous = getFlashSet(repeatFrom);
    if (!previous?.finished) return null;
    const missed = previous.cards.filter((id,i) => previous.ratings[i] < 0 && ratings.get(canonicalId(id))?.state === "learning");
    pool = [...new Set(missed.map(canonicalId))].map(id => byId[id]);
  }
  const valid = new Set(pool.map(q => q.id));
  const draft = pausedCards().find(s => s.scope === scope && s.cards.slice(s.ratings.length).every(id => valid.has(id)));
  if (draft) return draft;
  const limit = repeatFrom ? pool.length : setSize(config.length,pool.length);
  if (!limit) return null;
  const tiers = [[],[],[],[]], today = dayNumber(dateKey());
  for (const q of pool) {
    const rating = ratings.get(q.id);
    const priority = !rating ? 2 : rating.state === "learning" ? 0 : rating.due <= today ? 1 : 3;
    tiers[priority].push(q);
  }
  const cards = [];
  for (const entries of tiers) {
    if (cards.length === limit) break;
    const chosen = balancedEntries(entries,{...config,length:limit - cards.length},id => (ratings.get(id)?.reviews || 0) + Math.random());
    cards.push(...chosen.map(q => q.id));
  }
  const id = globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
  const record = {id,area,scope,cards,fronts,ratings:[],revealed:false,started:Date.now(),finished:null};
  saveFlash(record);
  return record;
}
export function flipCard(id,index) {
  const s = getFlashSet(id);
  if (!s || s.finished || s.ratings.length !== index) return s;
  s.revealed = !s.revealed;
  saveFlash(s);
  return s;
}
export function rateCard(id,index,known) {
  const s = getFlashSet(id);
  if (!s || s.finished || s.ratings.length !== index || typeof known !== "boolean") return s;
  lastGradeTime = Math.max(Date.now(),lastGradeTime + 1);
  s.ratings.push(known ? lastGradeTime : -lastGradeTime);
  s.revealed = false;
  if (s.ratings.length === s.cards.length) s.finished = lastGradeTime;
  saveFlash(s);
  return s;
}

export const score = a => a.answers.filter(answer => answer === 0).length;
export function currentStreak(records = history(), today = dateKey()) {
  const days = new Set([...records.map(a => dayNumber(a.completedDay)),...flashActivity().keys()]);
  let cursor = dayNumber(today);
  if (!days.has(cursor)) cursor -= 1;
  let streak = 0;
  while (days.has(cursor)) { streak++; cursor--; }
  return streak;
}
