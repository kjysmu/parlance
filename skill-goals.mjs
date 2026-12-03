import {byId,canonicalId,levels,lexicon} from "./catalog.mjs?v=24";
import {inContext,makeItem} from "./exercises.mjs?v=24";
import {assessmentPicker,examResult,examSkillAt,isAssessment,testedLevel} from "./journey.mjs?v=24";
import {adaptiveEntries} from "./adaptive.mjs?v=24";
import {buildQuizMemory,koreanStudyDay} from "./retention.mjs?v=24";
import {recordedIds} from "./listening-lessons.mjs?v=24";

export const skillTracks = {
  overall:{label:["Overall","종합"],icon:"progress"},
  vocabulary:{label:["Vocabulary","어휘"],icon:"book",forms:["en-ko","ko-en","definition"]},
  expressions:{label:["Expressions","표현"],icon:"quotes",forms:["meaning","gap","use"]},
  conversation:{label:["Conversation","대화 이해"],icon:"chat",forms:["use","meaning","gap"]},
  listening:{label:["Listening","듣기"],icon:"headphones",forms:["listen-line"]},
  recall:{label:["Phrase recall","표현 떠올리기"],icon:"cards",forms:["recall"]}
};
export const trackIds = Object.keys(skillTracks);
const bands = Object.keys(levels);
export const validTrack = id => Object.hasOwn(skillTracks,id);
export const validScore = n => Number.isInteger(n) && n >= 1 && n <= 100;

export function readTargets(raw) {
  const scores = {};
  for (const key of trackIds) if (validScore(raw?.scores?.[key])) scores[key] = raw.scores[key];
  const weeklyScore=raw?.weeklyScore;
  return {scores,...(Number.isInteger(weeklyScore) && weeklyScore>=40 && weeklyScore<=1000 && weeklyScore%40===0 ? {weeklyScore} : {}),band:bands.includes(raw?.band) ? raw.band : null,
    weeklyDays:Number.isInteger(raw?.weeklyDays) && raw.weeklyDays >= 1 && raw.weeklyDays <= 7 ? raw.weeklyDays : 3};
}

const trackPools = new Map();
function poolFor(track) {
  if (!trackPools.has(track)) {
    const list = lexicon.filter(q => {
      if (track === "listening") return recordedIds.has(q.id) && q.dialogue;
      if (track === "recall") return q.mode !== "conversation" && q.samples.every(s => s.surface.split(/\s+/).length <= 7);
      return q.mode === track && (track !== "conversation" || q.dialogue);
    });
    trackPools.set(track,list);
  }
  return trackPools.get(track);
}

export function checkpointDeck(track,previous,random = Math.random) {
  if (!validTrack(track) || track === "overall") return [];
  const pick = assessmentPicker(poolFor(track),previous.filter(a => isAssessment(a.kind)),random);
  const forms = skillTracks[track].forms, deck = [];
  for (const level of bands) {
    for (let i=0;i<3;i++) deck.push(makeItem(pick(level),forms[i % forms.length],random,track === "listening" ? 0 : undefined));
  }
  return deck;
}

function tally(a,indices,band) {
  const byLevel = Object.fromEntries(bands.map(key => [key,{right:0,total:0}]));
  let correct = 0;
  for (const index of indices) {
    const group = byLevel[testedLevel(a,index)];
    group.total++;
    if (a.answers[index] === 0) { group.right++; correct++; }
  }
  return {id:a.id,time:a.finished,kind:a.kind,correct,total:indices.length,percent:Math.round(correct / indices.length * 100),byLevel,band};
}

// Only completed, balanced assessments contribute to the score history. A full
// exam supplies three eight-item subscores to learners with earlier records.
export function skillHistory(attempts) {
  const history = Object.fromEntries(trackIds.map(key => [key,[]]));
  for (const a of attempts) {
    if (!a.finished || !isAssessment(a.kind) || a.answers.length !== a.deck.length) continue;
    const indices = a.deck.map((_,i) => i);
    if (a.kind === "exam") {
      const result = examResult(a);
      if (!result) continue;
      history.overall.push(tally(a,indices,result.band));
      for (const track of ["vocabulary","expressions","conversation"]) {
        const matches = indices.filter(i => examSkillAt(i) === track);
        if (matches.length === 8) history[track].push(tally(a,matches));
      }
    } else {
      const track = a.sourceId;
      if (!validTrack(track) || track === "overall" || a.deck.length !== 12) continue;
      if (track === "listening" && indices.some(i => a.listenVia?.[i] !== "audio")) continue;
      const score = tally(a,indices);
      if (Object.values(score.byLevel).every(row => row.total === 3)) history[track].push(score);
    }
  }
  for (const rows of Object.values(history)) rows.sort((a,b) => b.time - a.time || a.id.localeCompare(b.id));
  return history;
}

export function speakingFollowup(attempt) {
  if (!attempt?.finished || !isAssessment(attempt.kind)) return {items:[],missed:false};
  const spoken = [], missed = [];
  attempt.deck.forEach((item,i) => {
    if (!inContext(byId[item.id],item.sample).dialogue) return;
    spoken.push(item);
    if (attempt.answers[i] !== 0) missed.push(item);
  });
  return {items:missed.length ? missed : spoken,missed:Boolean(missed.length)};
}

export function practiceTrack(item) {
  if (!item || item.form === "sentence") return null;
  if (item.form === "listen-word" || item.form === "listen-line") return "listening";
  return item.form === "recall" ? "recall" : byId[item.id]?.mode;
}

export function recentPractice(attempts) {
  const seen = Object.fromEntries(trackIds.map(key => [key,new Map()]));
  for (const a of attempts) {
    if (isAssessment(a.kind)) continue;
    a.answers.forEach((choice,i) => {
      const item = a.deck[i], track = practiceTrack(item);
      if (!track || (track === "listening" && a.listenVia?.[i] !== "audio")) return;
      const time = a.gradedAt?.[i] ?? a.finished ?? a.started;
      for (const key of ["overall",track]) {
        const prior = seen[key].get(item.id);
        if (!prior || time >= prior.time) seen[key].set(item.id,{time,correct:choice===0});
      }
    });
  }
  return Object.fromEntries(trackIds.map(key => {
    const latest = [...seen[key].values()].sort((a,b)=>b.time-a.time).slice(0,20);
    return [key,{total:latest.length,right:latest.filter(row=>row.correct).length}];
  }));
}

export function personalBest(records) {
  return records.reduce((best,row) => !best || row.percent > best.percent ? row : best,null);
}
export function bestBand(records) {
  return records.reduce((best,row) => bands.indexOf(row.band) > bands.indexOf(best) ? row.band : best,null);
}
export function targetStatus(history,targets,track) {
  const rows = history[track], goal = targets.scores[track], band = track === "overall" ? targets.band : null;
  const points = personalBest(rows)?.percent ?? null;
  return {goal,band,points,scoreMet:Boolean(goal && points !== null && points >= goal),
    bandMet:Boolean(band && bands.indexOf(bestBand(rows)) >= bands.indexOf(band))};
}
export function nextTarget(history,targets) {
  const unmet = trackIds.map(track => ({track,...targetStatus(history,targets,track)})).filter(s => (s.goal && !s.scoreMet) || (s.band && !s.bandMet));
  if (unmet.length) {
    // Establish a baseline first, then work on the largest gap to a chosen goal.
    const gap = s => s.points === null ? Infinity : Math.max(s.goal ? s.goal-s.points : 0,
      s.band ? 25*(bands.indexOf(s.band)-bands.indexOf(bestBand(history.overall))) : 0);
    return unmet.reduce((a,b) => gap(b)>gap(a) ? b : a).track;
  }
  const missing = trackIds.find(track=>!history[track].length);
  if (missing) return missing;
  return trackIds.slice(1).reduce((a,b)=>history[a][0].percent <= history[b][0].percent ? a : b);
}

// Use the same whole-point rounding as the score display.
export function hitsForTarget(points,length) {
  return Math.ceil((2*points-1)*length/200);
}

export function trainingFocus(track,records,fallback = "advanced") {
  const scores = records[track], last = scores[0];
  const level = last ? bands.find(key => last.byLevel[key].right * 3 < last.byLevel[key].total * 2) || "advanced" : fallback;
  let skill = track;
  if (track === "overall") {
    const aspects = ["vocabulary","expressions","conversation"];
    skill = last ? aspects.reduce((left,right) => {
      const scoreInExam = id => records[id].find(r => r.id === last.id)?.correct ?? 0;
      return scoreInExam(left) <= scoreInExam(right) ? left : right;
    }) : "vocabulary";
  }
  return {skill,level};
}

export function trainingDeck(track,previous,fallback,random = Math.random,memory = buildQuizMemory(previous),today = koreanStudyDay(Date.now())) {
  if (!validTrack(track)) return [];
  const history = skillHistory(previous);
  const {skill,level} = trainingFocus(track,history,fallback), forms = skillTracks[skill].forms;
  const assessment = previous.find(a => a.id === history[track][0]?.id);
  const justTested = new Set(assessment?.deck.map(item => canonicalId(item.id)));
  const pool = poolFor(skill).filter(q => q.level === level);
  const fresh = pool.filter(q => !justTested.has(q.id));
  const selected = adaptiveEntries(fresh.length >= 6 ? fresh : pool,{length:6},memory,today,random);
  return selected.map((q,i) => makeItem(q,forms[i % forms.length],random,skill === "listening" ? 0 : undefined));
}
