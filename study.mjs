import { byId, formats, groupKey, groups, levels, modes, questions, topics } from "./catalog.mjs";
import { dailyItems, inContext, makeItem, matchesRecall, shuffle, topicOfDay } from "./exercises.mjs";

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

const defaultPrefs = {level:"advanced", dailyLevel:"advanced", topic:"all", length:6, format:"mixed", korean:false};
export function preferences() {
  const value = {...defaultPrefs, ...read("preferences")};
  if (!Object.hasOwn(levels,value.level)) value.level = defaultPrefs.level;
  if (!Object.hasOwn(levels,value.dailyLevel)) value.dailyLevel = defaultPrefs.dailyLevel;
  if (!Object.hasOwn(topics,value.topic)) value.topic = "all";
  if (!drillLengths.includes(value.length)) value.length = defaultPrefs.length;
  if (!Object.hasOwn(formats,value.format)) value.format = "mixed";
  value.korean = value.korean === true;
  return value;
}
export function setPreference(key,value) {
  if (!Object.hasOwn(defaultPrefs,key)) return;
  write("preferences",{...preferences(),[key]:value});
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
    (kind === "mix" || q.mode === kind) && (settings.format === "mixed" || q.surface));
}
function drillScope(prefs) { return [prefs.level,prefs.topic,prefs.length,prefs.format].join("/"); }

export function getAttempt(id) {
  const record = read("attempt." + id);
  if (!record || record.id !== id || !Array.isArray(record.deck) || !record.deck.length ||
      !Array.isArray(record.answers) || !Number.isInteger(record.index) || record.index < 0 ||
      record.index >= record.deck.length || !record.deck.every(q => byId[q.id] && Array.isArray(q.order) && q.order.length === 4 &&
        (!q.form || (Object.hasOwn(formats,q.form) && q.form !== "mixed" && Array.isArray(q.peers) && q.peers.length === 3 && q.peers.every(id => byId[id]))))) return null;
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
    if (kind === "daily") return a.day === dateKey() && a.edition === 2 && a.level === prefs.dailyLevel;
    if (a.finished) return false;
    if (kind === "review" || kind === "collection") return a.sourceId === sourceId;
    if (kind === "saved") return true;
    return (a.scope || drillScope(defaultPrefs)) === drillScope(prefs);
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
  const styles = shuffle(Object.keys(formats).filter(key => key !== "mixed"));
  let fresh = 0;
  return sorted.slice(0,prefs.length).map(q => makeItem(q, prefs.format === "mixed" && q.surface ? styles[fresh++ % styles.length] : prefs.format));
}

export function newAttempt(kind, sourceId, collection) {
  const day = dateKey();
  const prefs = preferences();
  let deck, title;
  let level = prefs.level;
  let id;
  if (kind === "daily") {
    level = prefs.dailyLevel;
    id = ["daily2",day,level].join("-");
    const existing = getAttempt(id);
    if (existing) return existing;
    deck = dailyItems(day,level);
    title = dailyTheme(day).title;
  } else if (kind === "review") {
    const original = getAttempt(sourceId);
    if (!original?.finished) return null;
    deck = original.deck.filter((_,i) => original.answers[i] !== 0).map(item => ({...item, order:shuffle(item.order)}));
    title = "Review missed questions";
    level = original.level;
  } else if (kind === "saved" || kind === "collection") {
    const pool = kind === "saved" ? getSaved() : collection || [];
    deck = balancedDeck(pool,{...prefs,format:"mixed"});
    title = kind === "saved" ? "Saved phrases" : "Phrasebook practice";
    const bands = new Set(deck.map(item => byId[item.id].level));
    level = bands.size === 1 ? [...bands][0] : undefined;
  } else if (kind === "mix" || Object.hasOwn(modes,kind)) {
    deck = balancedDeck(practicePool(kind,prefs),prefs);
    title = kind === "mix" ? (topics[prefs.topic]?.[0] || "Mixed practice") : modes[kind].title;
  } else return null;
  if (!deck.length) return null;
  id ??= globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
  const record = {id,kind,title,level,day,started:Date.now(),deck,answers:[],index:0,selected:null,finished:null,edition:2,
    scope:drillScope(prefs),written:{},draft:""};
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
