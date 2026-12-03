import {byId,canonicalId,isListening,questions} from "./catalog.mjs?v=24";
import {makeItem,seeded,shuffle} from "./exercises.mjs?v=24";
import {koreanStudyDay,learningEvents} from "./retention.mjs?v=24";
import {recordedIds} from "./listening-lessons.mjs?v=24";
import {trios,trioFor} from "./nuances.mjs?v=24";

export const labels = {
  coach:["AI writing coach","AI 문장 코치"],chat:["Free conversation","AI 자유 대화"],
  nuance:["Nuance quiz","뉘앙스 퀴즈"],shadowing:["Shadowing","섀도잉"],
  weaknesses:["My weak spots","약점 분석"],weekly:["Weekly test","주간 실력 테스트"],
  challenges:["Missions & badges","미션과 배지"]
};
export const areas = {
  vocabulary:["Vocabulary","단어"],expressions:["Expressions","숙어"],conversation:["Conversation","대화"],
  nuance:["Nuance","뉘앙스"],listening:["Listening","듣기"],recall:["Recall","직접 입력"],
  speaking:["Speaking · self-rated","말하기 · 자기 평가"],shadowing:["Shadowing · self-rated","섀도잉 · 자기 평가"]
};
export const monday = (time=Date.now()) => {
  const day=koreanStudyDay(time);
  return day-(day+3)%7;
};
export const isoDay = day=>new Date(day*86400000).toISOString().slice(0,10);
export const weeklyKey = time=>"weekly-"+isoDay(monday(time));
export function areaOf(item) {
  if (item.shadow) return "shadowing";
  if (item.form==="sentence") return "speaking";
  if (isListening(item.form)) return "listening";
  if (["nuance","recall"].includes(item.form)) return item.form;
  return byId[item.id]?.mode;
}
export function nuanceItem(id,random=Math.random) {
  return {id,form:"nuance",order:shuffle([0,1,2],random),sample:0,
    peers:trioFor.get(id).filter(row=>row.id!==id).map(row=>row.id),peerSamples:[0,0]};
}
export function nuanceDeck(source,random=Math.random) {
  const group=trioFor.get(source);
  const pool=group || trios.flat();
  const n=group ? 3 : [6,12,24].includes(+source) ? +source : 6;
  return shuffle(pool,random).slice(0,n).map(row=>nuanceItem(row.id,random));
}
export function shadowDeck(source,entries,limit=5,random=Math.random) {
  const pool=entries || (byId[source] ? [byId[source]] : [...recordedIds].map(id=>byId[id]));
  const count=entries ? (limit==="all" ? pool.length : limit) : [3,5,10,20].includes(+source) ? +source : 5;
  return shuffle(pool.filter(q=>q && recordedIds.has(q.id)),random).slice(0,count)
    .map(q=>({...makeItem(q,"sentence",random,0),shadow:true}));
}

// Five equally weighted sections, with different target entries within a sitting.
export function weeklyDeck(key) {
  const random=seeded(key), used=new Set(), deck=[];
  const pool=shuffle(questions.filter(q=>["upper","advanced"].includes(q.level) && q.surface),random);
  const groups=shuffle(trios,random).slice(0,5);
  const comparisons=groups.map(group=>shuffle(group,random)[0].id);
  comparisons.forEach(id=>used.add(id));
  function pick(test,form) {
    const q=pool.find(q=>!used.has(q.id) && test(q));
    used.add(q.id);
    return makeItem(q,form,random,0);
  }
  for (const id of comparisons) {
    deck.push(pick(q=>q.type==="word","en-ko"),pick(q=>["idiom","phrasal"].includes(q.type) && q.term.split(/\s+/).length<=5,"gap"),
      nuanceItem(id,random),pick(q=>recordedIds.has(q.id),"listen-line"),pick(q=>["word","idiom","phrasal"].includes(q.type) && q.surface.split(/\s+/).length<=5,"recall"));
  }
  return deck;
}
function tally(rows,key,ok) {
  const row=rows[key] ??= {right:0,total:0};
  row.total++;
  if (ok) row.right++;
  row.score=Math.round(1000*row.right/row.total);
}
export function weeklyHistory(attempts) {
  return attempts.filter(a=>a.kind==="weekly" && a.finished && a.answers.length===a.deck.length)
    .map(a=>{
      const scores={};
      a.deck.forEach((item,i)=>{
        const ok=a.answers[i]===0;
        tally(scores,"overall",ok);
        tally(scores,areaOf(item),ok);
      });
      return {id:a.id,date:a.id.slice(7),scores};
    }).sort((a,b)=>b.date.localeCompare(a.date));
}
export function practiceReport(attempts,sets,time=Date.now()) {
  const today=koreanStudyDay(time), week=monday(time), days=new Set(), terms=new Set(), daily=new Set(), nuance=new Set(), shadow=new Set();
  const latest=new Map(), skills=Object.create(null), topics=Object.create(null);
  const misses=new Map();
  let echoes=0,comparisons=0;
  for (const e of learningEvents(attempts,sets)) {
    const day=koreanStudyDay(e.time), id=canonicalId(e.id);
    if (day>today || !byId[id]) continue;
    terms.add(id);
    if (day>=week) days.add(day);
    if (day===today) daily.add(id);
    if (!e.item) continue;
    const area=areaOf(e.item);
    if (area==="shadowing") { echoes++; if(day===today) shadow.add(id); }
    if (area==="nuance") { comparisons++; if(day===today) nuance.add(id); }
    if (day>=today-29 && (!e.assisted || e.form==="sentence")) {
      latest.set(area+"/"+id,{area,id,ok:e.correct});
      if (!e.correct) misses.set(id,(misses.get(id)||0)+1);
    }
  }
  for (const {area,id,ok} of latest.values()) {
    tally(skills,area,ok);
    if (!["speaking","shadowing"].includes(area)) tally(topics,byId[id].topic,ok);
  }
  const tests=weeklyHistory(attempts);
  const recurring=[...misses].filter(([,count])=>count>=2).sort((a,b)=>b[1]-a[1]);
  return {skills,topics,recurring,days:days.size,daily:daily.size,nuance:nuance.size,shadow:shadow.size,
    terms:terms.size,echoes,comparisons,tests:tests.length,best:tests.length?Math.max(...tests.map(x=>x.scores.overall.score)):null};
}
export function targetedItems(mistakes,filter) {
  return [...mistakes.values()].flatMap(m=>m.pendingItems).filter(item=>
    filter==="all" || filter==="skill-"+areaOf(item) || filter==="topic-"+byId[item.id].topic);
}
