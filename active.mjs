import {byId,canonicalId,questions} from "./catalog.mjs?v=24";
import {makeItem,seeded,shuffle} from "./exercises.mjs?v=24";
import {learningEvents,koreanStudyDay} from "./retention.mjs?v=24";
import {recordedIds} from "./listening-lessons.mjs?v=24";
import {contextKey,situations,storyById,turns} from "./scenes.mjs?v=22";

export const stages = {
  new:["New","처음 보는 항목"],
  learning:["Learning","학습 중"],
  recognized:["Recognized","뜻을 알아요"],
  recalled:["Recalled","떠올릴 수 있어요"],
  mastered:["Mastered","직접 활용해요"]
};
export const stageFor = (map,id) => map.get(canonicalId(id))?.stage || "new";
export const trainingParts = {
  fresh:["New words & expressions","새 단어와 표현"],review:["Due & weak items","복습과 약점 보완"],
  refresh:["Extra practice","추가 연습"],recall:["Korean to English","한국어 보고 영어 떠올리기"],listen:["Listening","듣기"],speak:["Speak in context","상황에 맞게 말하기"]
};
export const planSizes = [8,20,40];

export function masteryFrom(attempts,sets) {
  const result = new Map();
  for (const e of learningEvents(attempts,sets)) {
    if (e.item?.shadow) continue;
    const id = canonicalId(e.id);
    const row = result.get(id) || {stage:"learning",uses:new Map()};
    result.set(id,row);
    row.last = e.time;
    if (e.type === "card" || e.correct === false) {
      row.stage = "learning";
      row.uses.clear();
      continue;
    }
    if (row.stage === "learning") row.stage = "recognized";
    if (row.stage === "mastered" || e.hinted) continue;
    const independent = e.form === "sentence" && e.independent;
    if (e.form === "recall" || independent) row.stage = "recalled";
    if (!independent) continue;
    const day = koreanStudyDay(e.time), key = contextKey(e.item);
    if ([...row.uses].some(([other,when]) => other !== key && when !== day)) row.stage = "mastered";
    if (!row.uses.has(key)) row.uses.set(key,day);
  }
  return result;
}

export function storyDeck(id,path=0) {
  const story = storyById.get(id);
  if (!story?.paths[path]) return [];
  return [id+"-open",id+"-"+path+"-0",id+"-"+path+"-1"].map(turn => {
    const entry = byId[turns.get(turn).id];
    return {...makeItem(entry,"sentence",Math.random,0),turn};
  });
}

export function personalItem(q,day,mastery,random=Math.random) {
  const used = mastery.get(q.id)?.uses;
  let personal = (day + q.id.length) % situations.length;
  for (let n=0;n<situations.length && used?.has("personal-"+personal);n++) personal = (personal+1)%situations.length;
  return {...makeItem(q,"sentence",random,0),personal};
}

// Reserve scheduled checks and recorded dialogues before filling the general vocabulary slots.
export function trainingDeck({key,day,length,bands,frequencies,mastery,due,mistakes,saved}) {
  const random = seeded(key), used = new Set();
  const pool = shuffle(questions.filter(q => bands.includes(q.level) && (!frequencies.length || frequencies.includes(q.frequency))),random);
  const dueOrder = new Map(due.map((row,i) => [row.id,i]));
  const weak = q => mistakes.get(q.id)?.status === "pending" || stageFor(mastery,q.id) === "learning";
  const priority = q => weak(q) ? 0 : saved.has(q.id) ? 1 : ({recognized:2,recalled:3,new:4,mastered:5})[stageFor(mastery,q.id)];
  const ranked = pool.slice().sort((a,b) => priority(a)-priority(b));
  const take = (list,n,build) => {
    const out = [];
    for (const q of list) {
      if (out.length >= n) break;
      if (used.has(q.id)) continue;
      used.add(q.id);
      out.push(build(q,out.length));
    }
    return out;
  };
  const choice = (q,i) => makeItem(q,i%2 ? "ko-en" : "en-ko",random);
  const quarter = length/4, audioCount = Math.floor(length/8);
  const reviews = ranked.filter(q => dueOrder.has(q.id) || weak(q))
    .sort((a,b) => (dueOrder.get(a.id) ?? Infinity)-(dueOrder.get(b.id) ?? Infinity));
  const review = take(reviews,quarter,(q,i) => {
    const previous = mistakes.get(q.id);
    if (dueOrder.has(q.id)) return {...choice(q,i),part:"review",scheduled:true};
    const missed = previous?.pendingItems?.[0];
    return {...(missed || choice(q,i)),part:"review"};
  });
  // Give recalled entries a chance to transfer to a different context on a later day.
  const speakingPool = ranked.filter(q => q.dialogue).sort((a,b) =>
    Number(stageFor(mastery,b.id)==="recalled") - Number(stageFor(mastery,a.id)==="recalled"));
  const speak = take(speakingPool,quarter-audioCount,q => {
    const uses = mastery.get(q.id)?.uses;
    const samples = q.samples.flatMap((s,i) => s.dialogue && !uses?.has("sample-"+i) ? [i] : []);
    if (!samples.length) return {...personalItem(q,day,mastery,random),part:"speak"};
    const sample = samples[Math.floor(random()*samples.length)];
    return {...makeItem(q,"sentence",random,sample),spontaneous:true,part:"speak"};
  });
  const listen = take(ranked.filter(q => recordedIds.has(q.id)),audioCount,q => ({...makeItem(q,"listen-line",random),part:"listen"}));
  const recall = take(ranked.filter(q => q.mode !== "conversation" && q.surface),quarter,q => ({
    id:q.id,form:"recall",translate:true,order:[0,1,2,3],peers:[],peerSamples:[],sample:0,part:"recall"
  }));
  const remaining = length-review.length-listen.length-speak.length-recall.length;
  const fresh = take(pool.filter(q => !mastery.has(q.id) && q.mode !== "conversation"),remaining,(q,i) => ({...choice(q,i),part:"fresh"}));
  const extra = take(ranked,remaining-fresh.length,(q,i) => ({...choice(q,i),part:"refresh"}));
  return [...fresh,...review,...extra,...recall,...listen,...speak];
}
