import { byId, levels, lexicon, modes } from "./catalog.mjs?v=25";
import { makeItem, shuffle } from "./exercises.mjs?v=25";

export const dailyGoal = 5;
const bands = Object.keys(levels), skills = Object.keys(modes);
const examForms = {vocabulary:["en-ko","ko-en"],expressions:["meaning","gap"],conversation:["use","meaning"]};

export function assessmentPicker(entries,previous,random) {
  const used = new Map(), topicCounts = new Map(), chosen = new Set();
  for (const attempt of previous) for (const item of attempt.deck) used.set(item.id,(used.get(item.id) || 0) + 1);
  const pool = shuffle(entries,random);
  return (level,mode) => {
    let best, leastUses = Infinity, leastTopics = Infinity;
    for (const entry of pool) {
      if (entry.level !== level || (mode && entry.mode !== mode) || chosen.has(entry.id)) continue;
      const uses = used.get(entry.id) || 0, count = topicCounts.get(entry.topic) || 0;
      if (uses < leastUses || (uses === leastUses && count < leastTopics)) {
        best = entry; leastUses = uses; leastTopics = count;
        if (!uses && !count) break;
      }
    }
    if (!best) throw Error("Incomplete assessment pool");
    chosen.add(best.id); topicCounts.set(best.topic,leastTopics + 1);
    return best;
  };
}

export const isAssessment = kind => kind === "exam" || kind === "checkpoint" || kind === "weekly";

export function buildExam(previous = [], random = Math.random) {
  const pick = assessmentPicker(lexicon.filter(q => q.mode !== "conversation" || q.dialogue),previous,random);
  const deck = [];
  for (const band of bands) for (let round = 0; round < 2; round++) for (const skill of skills) {
    deck.push(makeItem(pick(band,skill),examForms[skill][round],random));
  }
  return deck;
}

// Each historical exam cycles through the three skills in this order at every level.
export const examSkillAt = index => skills[index % skills.length];

// Tests are stored in four equal level blocks. Score against the band tested
// at the time, even if an individual headword is reclassified later.
export function testedLevel(attempt,index) {
  if (attempt.kind === "exam" || attempt.kind === "checkpoint") {
    return bands[Math.floor(index * bands.length / attempt.deck.length)];
  }
  return byId[attempt.deck[index].id].level;
}

export function examResult(attempt) {
  if (attempt?.kind !== "exam" || !attempt.finished || attempt.deck.length !== 24 || attempt.answers.length !== 24) return null;
  const byLevel = Object.fromEntries(bands.map(key => [key,0])), bySkill = Object.fromEntries(skills.map(key => [key,0]));
  let correct = 0, band = null;
  attempt.answers.forEach((answer,index) => {
    if (answer !== 0) return;
    byLevel[testedLevel(attempt,index)]++; bySkill[examSkillAt(index)]++; correct++;
  });
  for (const key of bands) { if (byLevel[key] < 4) break; band = key; }
  return {correct,percent:Math.round(correct / 24 * 100),band,byLevel,bySkill};
}

export function examFocus(result) {
  const skill = result.correct === 24 ? "conversation" : skills.reduce((least,id) => result.bySkill[id] < result.bySkill[least] ? id : least);
  const level = bands.find(id => result.byLevel[id] < 4) || "advanced";
  return {skill,level,forms:examForms[skill]};
}

export function levelForXP(xp) {
  let level = 1, floor = 0, cost = 100;
  while (xp >= floor + cost) { floor += cost; level++; cost += 50; }
  return {level,floor,next:floor + cost,remaining:floor + cost - xp};
}

export function practiceJourney(attempts,cardSets,today,dayOf) {
  const days = new Map();
  function earn(day,id,points) {
    if (!day || !id) return;
    let items = days.get(day);
    if (!items) days.set(day,items = new Map());
    items.set(id,Math.max(items.get(id) || 0,points));
  }
  const dayCache = new Map();
  function dayAt(ms) {
    if (!Number.isFinite(ms) || ms === 0) return;
    const hour = Math.floor(ms / 3600000);
    if (!dayCache.has(hour)) dayCache.set(hour,dayOf(new Date(ms)));
    return dayCache.get(hour);
  }
  for (const a of attempts) {
    if (isAssessment(a.kind) && !a.finished) continue;
    a.answers.forEach((answer,i) => {
      const item = a.deck[i];
      if (item) earn(dayAt(a.gradedAt?.[i]) || a.completedDay || a.day,item.id,answer === 0 ? (item.form === "sentence" ? 8 : 10) : 4);
    });
  }
  for (const set of cardSets) set.ratings.forEach((rating,i) => {
    earn(dayAt(Math.abs(rating)) || dayAt(set.finished || set.started),set.cards[i],rating > 0 ? 6 : 4);
  });
  let xp = 0;
  for (const items of days.values()) {
    for (const points of items.values()) xp += points;
    if (items.size >= dailyGoal) xp += 20;
  }
  const date = new Date(today + "T00:00:00Z");
  const monday = date.getTime() - (date.getUTCDay() + 6) % 7 * 86400000;
  const week = Array.from({length:7},(_,i) => {
    const day = new Date(monday + i * 86400000).toISOString().slice(0,10);
    return {day,items:days.get(day)?.size || 0};
  });
  return {xp,...levelForXP(xp),today:days.get(today)?.size || 0,week};
}
