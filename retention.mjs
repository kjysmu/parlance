import {byId,canonicalId,questions} from "./catalog.mjs?v=25";
import {makeItem} from "./exercises.mjs?v=25";
import {isAssessment} from "./journey.mjs?v=25";

const dayMs = 86400000;
export const koreanStudyDay = time => Math.floor((time + 9 * 3600000) / dayMs);
const intervals = [1,3,7,14,30];
const directions = ["both","en-ko","ko-en"];

export function reviewSettings(raw) {
  return {
    length:raw?.length === "all" || (Number.isInteger(raw?.length) && raw.length >= 1 && raw.length <= questions.length) ? raw.length : 10,
    direction:directions.includes(raw?.direction) ? raw.direction : "both",
    weekTarget:Number.isInteger(raw?.weekTarget) && raw.weekTarget >= 1 && raw.weekTarget <= questions.length ? raw.weekTarget : 10,
    bookmarks:raw?.bookmarks !== false
  };
}

export function learningEvents(attempts,sets) {
  const events = [];
  for (const a of attempts) {
    if (isAssessment(a.kind) && !a.finished) continue;
    a.answers.forEach((answer,i) => {
      const item = a.deck[i];
      const time = a.gradedAt?.[i] || a.finished || a.started || Date.parse((a.completedDay || a.day) + "T12:00:00+09:00");
      if (!item || !Number.isFinite(time) || !Number.isInteger(answer) || answer < 0 || answer > 3) return;
      const assisted = item.form === "sentence" || a.listenVia?.[i] === "text";
      const scheduled = a.kind === "memory-review" || (a.kind === "training" && item.scheduled);
      const type = scheduled ? "check" : answer !== 0 && !assisted ? "mistake" : "exposure";
      events.push({id:item.id,time,type,assisted,correct:answer === 0,form:item.form,session:a.id,index:i,item,hinted:Boolean(a.hints?.[i]),independent:Boolean(a.independent?.[i])});
    });
  }
  for (const set of sets) set.ratings.forEach((rating,i) => {
    if (!Number.isFinite(rating) || !rating) return;
    events.push({id:set.cards[i],time:Math.abs(rating),type:rating < 0 ? "card" : "exposure",session:set.id,index:i});
  });
  // Older imports can put several answers at the same timestamp.
  return events.sort((a,b) => a.time-b.time || Number(a.type==="check")-Number(b.type==="check") ||
    a.session.localeCompare(b.session) || a.index-b.index);
}

// Positive streaks count consecutive independent successes. A miss immediately resets one.
export function buildQuizMemory(attempts) {
  const memory = new Map();
  for (const event of learningEvents(attempts,[])) {
    if (event.assisted) continue;
    const id = canonicalId(event.id), previous = memory.get(id)?.streak || 0;
    const streak = event.correct ? Math.max(0,previous) + 1 : Math.min(0,previous) - 1;
    memory.set(id,{streak,day:koreanStudyDay(event.time)});
  }
  return memory;
}

// Rebuild from the same account records as quizzes and flashcards, including older sessions.
export function buildReviewPlan(attempts,sets,saved,today,includeBookmarks=true) {
  const rows = new Map(), sessions = new Map(), weekRecall = new Set();
  let delayedChecks = 0, delayedCorrect = 0;
  function rowFor(originalId) {
    const id = canonicalId(originalId);
    if (!rows.has(id)) rows.set(id,{id,step:0,due:null,lastSeen:null,lastCheck:null,lastDirection:null,missed:false,unknown:false,bookmark:false});
    return rows.get(id);
  }
  for (const entry of saved) rowFor(entry.id).bookmark = true;
  for (const event of learningEvents(attempts,sets)) {
    const day = koreanStudyDay(event.time);
    if (day > today) continue;
    const row = rowFor(event.id);
    if (event.type === "mistake" || event.type === "card") {
      if (event.type === "mistake") row.missed = true;
      else row.unknown = true;
      row.step = 0;
      row.due = day + 1;
    } else if (event.type === "check") {
      // Scheduling follows Korean dates. The seven-day milestone measures elapsed time.
      const gap = row.lastSeen === null ? 0 : Math.floor((event.time-row.lastSeen)/dayMs);
      const scheduled = row.due !== null && day >= row.due && row.lastCheck !== day;
      const delayed = scheduled && row.lastSeen !== null && koreanStudyDay(row.lastSeen) < day;
      const firstWeekRecall = delayed && event.correct && gap >= 7 && !weekRecall.has(row.id);
      if (!event.correct) {
        row.missed = true;
        row.step = 0;
        row.due = day + 1;
      } else if (delayed) {
        row.step = Math.min(row.step+1,intervals.length-1);
        row.due = day + intervals[row.step];
        if (firstWeekRecall) weekRecall.add(row.id);
      } else if (row.due === null || row.due <= day) {
        row.due = day + 1;
      }
      if (delayed && today-day < 30) {
        delayedChecks++;
        if (event.correct) delayedCorrect++;
      }
      if (!sessions.has(event.session)) sessions.set(event.session,[]);
      sessions.get(event.session).push({id:row.id,index:event.index,day,nextDay:row.due,delayed,correct:event.correct,firstWeekRecall});
      row.lastCheck = day;
      row.lastDirection = event.form;
    }
    row.lastSeen = event.time;
  }
  const active = [...rows.values()].filter(row => row.missed || row.unknown || (includeBookmarks && row.bookmark));
  const due = active.filter(row => row.due === null || row.due <= today).sort((a,b) =>
    (a.due ?? Number.MAX_SAFE_INTEGER)-(b.due ?? Number.MAX_SAFE_INTEGER) || Number(b.missed)-Number(a.missed) || a.id.localeCompare(b.id));
  const upcoming = new Map();
  for (const row of active) if (row.due > today) {
    if (!upcoming.has(row.due)) upcoming.set(row.due,[]);
    upcoming.get(row.due).push(row.id);
  }
  for (const ids of upcoming.values()) ids.sort((a,b)=>byId[a].term.localeCompare(byId[b].term,"en"));
  const nextDay = upcoming.size ? [...upcoming.keys()].reduce((a,b)=>Math.min(a,b)) : null;
  const practicedIds = new Set();
  for (const row of rows.values()) if (row.lastSeen !== null) practicedIds.add(row.id);
  return {today,due,upcoming,nextDay,total:active.length,weekRecall:weekRecall.size,delayedChecks,delayedCorrect,sessions,practicedIds};
}

export function reviewDeck(plan,settings,random=Math.random) {
  return plan.due.slice(0,settings.length === "all" ? plan.due.length : settings.length).map((row,i) => {
    let form = settings.direction;
    if (form === "both") {
      if (row.lastDirection) form = row.lastDirection === "en-ko" ? "ko-en" : "en-ko";
      else form = i % 2 ? "ko-en" : "en-ko";
    }
    return makeItem(byId[row.id],form,random);
  });
}
