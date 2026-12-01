import { byId, formats, groupKey, groups, levels, modes, questionForms, questions, topics, wordFormats } from "./catalog.mjs?v=4";
import { dailyItems, directionAt, inContext, makeItem, matchesRecall, shuffle, topicOfDay } from "./exercises.mjs?v=4";

const prefix = "parlance.v1.";
const dayMs = 86400000;
const memory = new Map();
let cachedAttempts;
let storage;
try {
  storage = globalThis.localStorage;
} catch { /* Practice still works for this visit when storage is restricted. */ }

function write(key, value) {
  if (key.startsWith("attempt.")) cachedAttempts = undefined;
  if (storage) {
    try {
      storage.setItem(prefix + key, JSON.stringify(value));
      memory.delete(key);
      return;
    } catch { /* Keep this change in memory and retain access to previously saved work. */ }
  }
  memory.set(key, value);
}

function read(key) {
  if (memory.has(key)) return memory.get(key);
  if (storage) {
    try {
      const raw = storage.getItem(prefix + key);
      return raw === null ? undefined : JSON.parse(raw);
    } catch { return undefined; }
  }
}

function keys(group) {
  const matching = new Set([...memory.keys()].filter(key => key.startsWith(group)));
  if (storage) {
    try {
      for (const key of Object.keys(storage)) {
        if (key.startsWith(prefix + group)) matching.add(key.slice(prefix.length));
      }
    } catch { /* In-memory records remain available. */ }
  }
  return [...matching];
}

export const storageAvailable = () => Boolean(storage) && !memory.size;
export function isSaved(id) { return read("saved." + id) === true; }
export function getSaved() { return keys("saved.").filter(key => read(key) === true).map(key => byId[key.slice(6)]).filter(Boolean); }
export function toggleSaved(id) {
  if (!byId[id]) return false;
  const next = !isSaved(id);
  write("saved." + id, next);
  return next;
}

const koreanDate = new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"});
export function dateKey(date = new Date()) {
  const parts = Object.fromEntries(koreanDate.formatToParts(date).map(p => [p.type,p.value]));
  return [parts.year,parts.month,parts.day].join("-");
}
export const dayNumber = key => Date.parse(key + "T00:00:00Z") / dayMs;
export const drillLengths = [6, 12, 24];

const quizEdition = 3;
const defaultPrefs = {level:"advanced", dailyLevel:"advanced", topic:"all", length:6, format:"definition", wordFormat:"definition", korean:false};
export function preferences() {
  const value = {...defaultPrefs, ...read("preferences")};
  if (!Object.hasOwn(levels,value.level)) value.level = defaultPrefs.level;
  if (!Object.hasOwn(levels,value.dailyLevel)) value.dailyLevel = defaultPrefs.dailyLevel;
  if (!Object.hasOwn(topics,value.topic)) value.topic = "all";
  if (!drillLengths.includes(value.length)) value.length = defaultPrefs.length;
  if (value.edition !== quizEdition || !Object.hasOwn(formats,value.format)) value.format = defaultPrefs.format;
  if (!Object.hasOwn(wordFormats,value.wordFormat)) value.wordFormat = defaultPrefs.wordFormat;
  value.korean = value.korean === true;
  return value;
}
export function setPreference(key,value) {
  if (!Object.hasOwn(defaultPrefs,key)) return;
  const next = {...preferences(),[key]:value,edition:quizEdition};
  if (key === "wordFormat") next.format = value;
  if (key === "format" && Object.hasOwn(wordFormats,value)) next.wordFormat = value;
  write("preferences",next);
}

export function dailyTheme(key = dateKey()) {
  const topic = topicOfDay(key);
  return {topic, title:topics[topic][2]};
}
export function dailyExpression(key = dateKey(), level = preferences().dailyLevel) {
  const entries = groups.get(groupKey(topicOfDay(key),level,"expressions"));
  const visit = Math.floor(dayNumber(key) / Object.keys(topics).length);
  return entries[((visit % entries.length) + entries.length) % entries.length];
}
export function practicePool(kind, settings = preferences()) {
  return questions.filter(q => q.level === settings.level && (settings.topic === "all" || q.topic === settings.topic) &&
    (kind === "mix" || q.mode === kind) && (Object.hasOwn(wordFormats,settings.format) || settings.format === "mixed" || q.surface));
}
function drillScope(prefs) { return [prefs.level,prefs.topic,prefs.length,prefs.format].join("/"); }

export function getAttempt(id) {
  const record = read("attempt." + id);
  if (!record || record.id !== id || !Array.isArray(record.deck) || !record.deck.length ||
      !Array.isArray(record.answers) || !Number.isInteger(record.index) || record.index < 0 ||
      record.index >= record.deck.length || !record.deck.every(q => byId[q.id] && Array.isArray(q.order) && q.order.length === 4 &&
        (!q.form || (questionForms.includes(q.form) && Array.isArray(q.peers) && q.peers.length === 3 && q.peers.every(id => byId[id]))))) return null;
  return record;
}

export function attempts() {
  return cachedAttempts ??= keys("attempt.").map(key => getAttempt(key.slice(8))).filter(Boolean);
}
globalThis.addEventListener?.("storage", e => {
  if (e.key === null || e.key.startsWith(prefix + "attempt.")) cachedAttempts = undefined;
});

const timestamp = attempt => attempt.finished || attempt.started;
export function history() { return attempts().filter(a => a.finished).sort((a, b) => b.finished - a.finished); }
export function findAttempt(kind, sourceId, prefs = preferences()) {
  const candidates = attempts().filter(a => {
    if (a.kind !== kind) return false;
    if (kind === "review") return !a.finished && a.sourceId === sourceId;
    if (a.edition !== quizEdition) return false;
    if (kind === "daily") return a.day === dateKey() && a.level === prefs.dailyLevel && a.wordFormat === prefs.wordFormat;
    if (a.finished) return false;
    if (kind === "collection") return a.sourceId === sourceId && a.wordFormat === prefs.wordFormat;
    if (kind === "saved") return a.wordFormat === prefs.wordFormat;
    return a.scope === drillScope(prefs);
  });
  return candidates.sort((a,b) => timestamp(b) - timestamp(a))[0];
}

function balancedDeck(pool, prefs) {
  const counts = new Map();
  for (const a of attempts()) {
    a.answers.forEach((_, i) => {
      const id = a.deck[i]?.id;
      counts.set(id, (counts.get(id) || 0) + 1);
    });
  }
  const sorted = shuffle(pool).sort((a,b) => (counts.get(a.id) || 0) - (counts.get(b.id) || 0));
  const styles = shuffle(questionForms);
  let fresh = 0;
  return sorted.slice(0,prefs.length).map((q,i) => {
    const form = prefs.format === "mixed" && q.surface ? styles[fresh++ % styles.length] : directionAt(prefs.format,i);
    return makeItem(q,form);
  });
}

export function newAttempt(kind, sourceId, collection) {
  const day = dateKey();
  const prefs = preferences();
  let deck, title;
  let level = prefs.level;
  let id;
  if (kind === "daily") {
    level = prefs.dailyLevel;
    id = ["daily" + quizEdition,day,level,prefs.wordFormat].join("-");
    const existing = getAttempt(id);
    if (existing) return existing;
    const sameDay = attempts().find(a => a.kind === "daily" && a.edition === quizEdition && a.day === day && a.level === level);
    deck = dailyItems(day,level,prefs.wordFormat,sameDay?.deck);
    title = dailyTheme(day).title;
  } else if (kind === "review") {
    const original = getAttempt(sourceId);
    if (!original?.finished) return null;
    deck = original.deck.filter((_,i) => original.answers[i] !== 0).map(item => ({...item, order:shuffle(item.order)}));
    title = "Review missed questions";
    level = original.level;
  } else if (kind === "saved" || kind === "collection") {
    const pool = kind === "saved" ? getSaved() : collection || [];
    deck = balancedDeck(pool,{...prefs,format:prefs.wordFormat});
    title = kind === "saved" ? "Saved phrases" : "Phrasebook practice";
    const bands = new Set(deck.map(item => byId[item.id].level));
    level = bands.size === 1 ? [...bands][0] : undefined;
  } else if (kind === "mix" || Object.hasOwn(modes,kind)) {
    deck = balancedDeck(practicePool(kind,prefs),prefs);
    title = kind === "mix" ? (topics[prefs.topic]?.[0] || (Object.hasOwn(wordFormats,prefs.format) ? "Word practice" : "Mixed practice")) : modes[kind].title;
  } else return null;
  if (!deck.length) return null;
  id ??= globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
  const record = {id,kind,title,level,day,started:Date.now(),deck,answers:[],index:0,selected:null,finished:null,edition:quizEdition,
    scope:drillScope(prefs),wordFormat:prefs.wordFormat,written:{},draft:""};
  if (sourceId) record.sourceId = sourceId;
  write("attempt." + id,record);
  return record;
}

// Read the latest attempt before each change so a returning tab cannot submit a question twice.
export function selectAnswer(id, index, choice) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.answers[index] !== undefined || a.deck[index].form === "recall" || !a.deck[index].order.includes(choice)) return a;
  a.selected = choice;
  write("attempt." + id, a);
  return a;
}

export function typeAnswer(id,index,text) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.answers[index] !== undefined || a.deck[index].form !== "recall") return a;
  a.draft = String(text).slice(0,300);
  write("attempt." + id,a);
  return a;
}

export function checkAnswer(id, index, skip = false) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.answers[index] !== undefined) return a;
  const item = a.deck[index];
  if (item.form === "recall") {
    const text = skip ? "" : (a.draft || "").trim();
    if (!text && !skip) return a;
    a.written[index] = text;
    a.answers.push(matchesRecall(text,inContext(byId[item.id],item.sample).surface) ? 0 : 1);
  } else {
    if (!item.order.includes(a.selected)) return a;
    a.answers.push(a.selected);
  }
  write("attempt." + id,a);
  return a;
}

export function advance(id, index) {
  const a = getAttempt(id);
  if (!a || a.finished || a.index !== index || a.answers[index] === undefined) return a;
  if (index + 1 === a.deck.length) {
    a.finished = Date.now();
    a.completedDay = dateKey();
  } else {
    a.index += 1;
    a.selected = null;
    a.draft = "";
  }
  write("attempt." + id, a);
  return a;
}

export const score = a => a.answers.filter(answer => answer === 0).length;
export function currentStreak(records = history(), today = dateKey()) {
  const days = new Set(records.map(a => dayNumber(a.completedDay)));
  let cursor = dayNumber(today);
  if (!days.has(cursor)) cursor -= 1;
  let streak = 0;
  while (days.has(cursor)) { streak++; cursor--; }
  return streak;
}
