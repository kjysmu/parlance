import {equivalentGroup} from "./word-senses.mjs?v=25";
import {nuanceQuestion} from "./nuances.mjs?v=25";
import { byId, groupKey, groups, isListening, isTranslation, levels, lexicon, modes, normalize, questionForms, tones, topics, wordFormats } from "./catalog.mjs?v=25";

import {speakingPrompt} from "./scenes.mjs?v=22";
import {adaptiveEntries} from "./adaptive.mjs?v=25";

export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function seeded(text) {
  let n = 2166136261;
  for (const c of String(text)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return () => {
    n += 0x6D2B79F5;
    let t = Math.imul(n ^ n >>> 15, n | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export function directionAt(format, index) {
  return format === "both" ? (index % 2 === 0 ? "en-ko" : "ko-en") : format;
}
const koreanKey = term => normalize(term).replace(/[\s.,!?…]/g,"");
export function supportsForm(entry,form) {
  if (isListening(form)) return Boolean(entry.term && entry.ko?.term && entry.example && entry.ko.example);
  if (form === "tone") return Boolean(entry.tone);
  return Boolean(entry.surface) || form === "sentence" || Object.hasOwn(wordFormats,form);
}
export function listeningText(entry,form) {
  if (form === "listen-word") return {lines:[entry.term],meaning:entry.ko.term};
  const d = entry.dialogue;
  return d ? {lines:[d.partner,d.reply],meaning:d.replyKo} : {lines:[entry.example],meaning:entry.ko.example};
}

const peersByType = new Map();
for (const entry of lexicon) {
  for (const key of [entry.type,entry.level + "/" + entry.type]) {
    if (!peersByType.has(key)) peersByType.set(key,[]);
    peersByType.get(key).push(entry);
  }
}

function choiceKeys(q,form) {
  if (isListening(form)) return [koreanKey(listeningText(q,form).meaning)];
  if (isTranslation(form)) return [koreanKey(q.ko.term),normalize(q.term)];
  if (form === "use") return [normalize(q.example),koreanKey(q.ko.example)];
  if (form === "gap" || form === "recall") return [normalize(q.surface),koreanKey(q.ko.meaning)];
  return [normalize(q.meaning),koreanKey(q.ko.meaning)];
}

// Match the kind of headword on both sides of a quiz. A small topic can borrow
// distractors of the same kind from other topics without exposing a second valid answer.
function multipleChoice(entry,form,random,sampleIndex) {
  const variant = q => Math.floor(random() * (q.samples?.length || 1));
  const sample = sampleIndex ?? variant(entry), target = inContext(entry,sample);
  const seen = choiceKeys(target,form).map(key => new Set([key]));
  const ids = new Set([entry.id]), peers = [], peerSamples = [];
  const equivalents=new Set([equivalentGroup(entry)]);
  function consider(other) {
    if (ids.has(other.id)) return;
    const group=equivalentGroup(other);
    if (group!==undefined && equivalents.has(group)) return;
    ids.add(other.id);
    const index = variant(other), keys = choiceKeys(inContext(other,index),form);
    if (keys.some((key,i) => seen[i].has(key))) return;
    keys.forEach((key,i) => seen[i].add(key));
    equivalents.add(group);
    peers.push(other.id); peerSamples.push(index);
  }
  const local = groups.get(groupKey(entry.topic,entry.level,entry.mode)).filter(q => q.type === entry.type);
  const nearby = shuffle(local,random);
  if (form === "listen-line") nearby.sort((a,b) => Number(Boolean(b.dialogue)===Boolean(target.dialogue)) - Number(Boolean(a.dialogue)===Boolean(target.dialogue)));
  for (const q of nearby) { consider(q); if (peers.length === 3) break; }
  const sameBand=entry.level + "/" + entry.type;
  for (const key of entry.mode==="vocabulary" ? [sameBand] : [sameBand,entry.type]) {
    if (peers.length === 3) break;
    const pool = peersByType.get(key), start = Math.floor(random()*pool.length);
    for (let i=0; i<pool.length && peers.length<3; i++) consider(pool[(start+i)%pool.length]);
  }
  if (peers.length !== 3) throw Error("Missing distinct choices for " + entry.id);
  return {id:entry.id,form,sample,peers,peerSamples,order:shuffle([0,1,2,3],random)};
}

export function makeItem(entry, format = "definition", random = Math.random, sampleIndex) {
  let form = format;
  if (form === "mixed") {
    const available = questionForms.filter(id => supportsForm(entry,id));
    form = available[Math.floor(random()*available.length)];
  }
  if (form === "tone" && entry.tone) return {id:entry.id,form,sample:0,peers:[],peerSamples:[],order:shuffle([0,1],random)};
  if (form === "tone") form = "definition";
  if (!supportsForm(entry,form)) return {id:entry.id,order:shuffle([0,1,2,3],random)};
  if (form === "sentence") return {id:entry.id,form,sample:sampleIndex ?? Math.floor(random()*(entry.samples?.length || 1)),order:shuffle([0,1,2,3],random),peers:[],peerSamples:[]};
  if (form === "both") form = directionAt(form,Math.floor(random()*2));
  return multipleChoice(entry,form,random,sampleIndex);
}

// A level has a fixed tour of its topics. Each topic interleaves the three skills
// and uses every item before the next pass changes the feedback example.
const topicIds = Object.keys(topics);
const epoch = Date.UTC(2026,11,1) / 86400000;
const modulo = (n,m) => ((n % m) + m) % m;
const dayOffset = key => Date.parse(key + "T00:00:00Z") / 86400000 - epoch;
export function topicOfDay(key) { return topicIds[modulo(dayOffset(key),topicIds.length)]; }
const frequencyQueues = new Map();
const topicTours = new Map();

function topicTour(topic,level) {
  const key = topic + "/" + level;
  if (topicTours.has(key)) return topicTours.get(key);
  const lanes = Object.keys(modes).map(mode => {
    const id = groupKey(topic,level,mode);
    return shuffle(groups.get(id),seeded("tour-v2/" + id));
  });
  const size = lanes.reduce((n,lane) => n + lane.length,0);
  let roundCount = Math.ceil(size / 5);
  const needsRepeats = lanes.some(lane => lane.length < roundCount);
  const rotation = lanes.map(lane => [...lane].reverse());
  // Short lanes rotate after their unique entries run out. Leave enough space
  // for every word and expression alongside the conversation in each round.
  while (lanes.reduce((n,lane) => n + Math.max(lane.length,roundCount),0) > roundCount * 5) roundCount++;
  const rounds = Array.from({length:roundCount},(_,i) => {
    const slots = needsRepeats ? lanes.length : Math.min(5,size-i*5);
    return lanes.slice(0,slots).map((lane,j) => lane.pop() ?? rotation[j][i % rotation[j].length]).filter(Boolean);
  });
  const rest = shuffle(lanes.flat(),seeded("extra/" + key));
  for (const [i,round] of rounds.entries()) {
    const slots = needsRepeats ? 5 : Math.min(5,size-i*5);
    while (round.length < slots && rest.length) round.push(rest.pop());
  }
  const candidates = rounds.flat();
  for (const [i,round] of rounds.entries()) {
    if (round.length === 5) continue;
    const seen = new Set(round.map(q => q.id));
    const present = new Set(round.map(q => q.mode));
    for (const mode of Object.keys(modes)) {
      if (!present.has(mode)) {
        const item = candidates.find(q => q.mode === mode);
        round.push(item);
        seen.add(item.id);
      }
    }
    const exhausted = needsRepeats ? rotation.filter(lane => lane.length <= i + 1).flat() : [];
    for (const entry of [...exhausted,...candidates]) {
      if (round.length === 5) break;
      if (!seen.has(entry.id)) {
        round.push(entry);
        seen.add(entry.id);
      }
    }
  }
  const queue = rounds.flat();
  topicTours.set(key,queue);
  return queue;
}
function frequencyPool(level,bands) {
  const id = [level,...bands].join("/");
  if (!frequencyQueues.has(id)) {
    const entries = [...groups.values()].flat().filter(q => q.level === level && bands.includes(q.frequency));
    frequencyQueues.set(id,shuffle(entries,seeded("frequency-tour/" + id)));
  }
  return frequencyQueues.get(id);
}
function frequencyTargets(key,level,bands) {
  const queue = frequencyPool(level,bands), count = Math.min(5,queue.length);
  return Array.from({length:count},(_,i) => {
    const pos = dayOffset(key)*count + i, entry = queue[modulo(pos,queue.length)];
    return {entry,sample:modulo(Math.floor(pos / queue.length),entry.samples.length)};
  });
}
function dailyTargets(key,level) {
  const topic = topicOfDay(key);
  const visit = Math.floor(dayOffset(key) / topicIds.length);
  const queue = topicTour(topic,level);
  return shuffle(Array.from({length:5}, (_,i) => {
    const position = visit * 5 + i;
    const lap = Math.floor(position / queue.length);
    const entry = queue[modulo(position,queue.length)];
    return {entry,sample:modulo(lap + i,entry.samples.length)};
  }),seeded("daily-v1/" + key + "/" + level));
}

function dailySelection(key,level,frequencies,memory) {
  const tour = frequencies.length ? frequencyTargets(key,level,frequencies) : dailyTargets(key,level);
  if (!memory?.size) return tour;
  const topic = topicOfDay(key);
  const pool = frequencies.length ? frequencyPool(level,frequencies) : Object.keys(modes).flatMap(mode => groups.get(groupKey(topic,level,mode)));
  if (!pool.some(q => memory.has(q.id))) return tour;
  const random = seeded(["personal-daily",key,level,...frequencies].join("/"));
  const config = {length:tour.length,skills:Object.keys(modes)};
  const selected = adaptiveEntries(pool,config,memory,dayOffset(key) + epoch,random);
  return selected.map(entry => ({entry,sample:Math.floor(random() * entry.samples.length)}));
}

export function dailyItems(key, level = "advanced", format = "definition", priorDeck = [], frequencies = [], memory) {
  const bands = Array.isArray(level) ? level : [level];
  const requested = Array.isArray(format) ? format : format === "both" ? ["en-ko","ko-en"] : [format];
  const styles = requested.filter(id => id !== "both" && Object.hasOwn(wordFormats,id));
  if (!styles.length) styles.push("definition");
  const selected = Object.keys(levels).filter(id => bands.includes(id));
  if (!selected.length) selected.push("advanced");
  const sets = selected.map(band => {
    const previous = priorDeck.filter(item => byId[item.id]?.level === band);
    if (previous.length) return previous.map(item => ({entry:byId[item.id],sample:item.sample}));
    return dailySelection(key,band,frequencies,memory);
  });
  const slots = Array.from({length:Math.max(...sets.map(s => s.length))},(_,i) => sets.flatMap(set => set[i] ? [set[i]] : [])).flat();
  const label = styles.join("+") === "en-ko+ko-en" ? "both" : styles.join("+");
  const random = seeded(["choices-v3",key,selected.join("+"),label].join("/"));
  return slots.map(({entry,sample},i) => makeItem(entry,styles[modulo(i + dayOffset(key),styles.length)],random,sample));
}

export function inContext(entry, index = 0) {
  const sample = entry.samples?.[index];
  return sample ? {...entry,...sample,ko:{...entry.ko,example:sample.translation}} : entry;
}

const wordPrompts = {
  definition:["What does this mean?","어떤 뜻인가요?"],
  "en-ko":["Choose the matching Korean word or expression.","뜻이 같은 한국어 단어나 표현을 고르세요."],
  "ko-en":["Choose the matching English word or expression.","뜻이 같은 영어 단어나 표현을 고르세요."]
};
export function questionFor(item) {
  const entry = inContext(byId[item.id],item.sample);
  const q = item.form === "sentence" ? speakingPrompt(entry,item) : entry;
  if (!item.form) return q;
  if (item.form==="nuance") return nuanceQuestion(q);
  if (item.form === "recall" && item.translate) {
    return {...q,form:item.form,translate:true,scene:q.ko.term,surface:q.term,options:[q.term],note:q.meaning,
      ask:"Type the English word or expression from the Phrasebook.",
      ko:{...q.ko,ask:"표현집에서 배운 영어 단어나 표현을 입력해 보세요.",scene:"",options:[q.ko.term],note:q.ko.meaning}};
  }
  if (item.form === "sentence") {
    return {...q,form:item.form,scene:q.dialogue?.replyKo ?? q.ko.example,model:q.dialogue?.reply ?? q.example,
      ask:"How would you say this in English?",note:q.usage || q.meaning,options:[],
      ko:{...q.ko,scene:"",ask:"영어로 어떻게 말할 수 있을까요?",note:q.ko.usage || q.ko.meaning,options:[]}};
  }
  if (item.form === "tone") {
    const {key,reply,replyKo,note,noteKo} = q.tone;
    const [,,ask,askKo] = tones[key];
    return {...q,form:item.form,scene:q.dialogue.partner,ask,options:[reply,q.dialogue.reply],note,
      ko:{...q.ko,scene:q.dialogue.partnerKo,ask:askKo,options:[replyKo,q.dialogue.replyKo],note:noteKo}};
  }
  const group = [q,...item.peers.map((id,i) => inContext(byId[id],item.peerSamples?.[i]))];
  const ko = {...q.ko};
  let scene, ask, options, hint;
  let note = q.usage || q.meaning;
  if (isListening(item.form)) {
    const target = listeningText(q,item.form), reply = target.lines.length > 1;
    const [ask,askKo] = item.form === "listen-word" ? ["Which Korean meaning matches what you heard?","들은 단어나 표현과 뜻이 같은 것을 고르세요."] :
      reply ? ["What does the second speaker say?","두 번째 사람이 한 말과 뜻이 같은 것을 고르세요."] : ["Which Korean sentence matches what you heard?","들은 문장과 뜻이 같은 것을 고르세요."];
    return {...q,form:item.form,lines:target.lines,scene:target.lines.join("\n"),ask,options:group.map(e => listeningText(e,item.form).meaning),note,
      ko:{...ko,scene:"",ask:askKo,options:[],note:q.ko.usage || q.ko.meaning}};
  }
  if (Object.hasOwn(wordFormats,item.form)) {
    const fromKorean = item.form === "ko-en";
    const toKorean = item.form === "en-ko";
    [ask,ko.ask] = wordPrompts[item.form];
    scene = fromKorean ? q.ko.term : q.term;
    options = group.map(e => fromKorean ? e.term : toKorean ? e.ko.term : e.meaning);
    ko.scene = "";
    ko.options = item.form === "definition" ? group.map(e => e.ko.meaning) : [];
    ko.note = q.ko.usage || q.ko.meaning;
  } else if (item.form === "meaning") {
    scene = q.example; ko.scene = q.ko.example;
    ask = `What does “${q.surface}” communicate here?`;
    ko.ask = `이 문장에서 “${q.surface}”는 어떤 뜻이나 의도를 전하나요?`;
    options = group.map(e => e.meaning); ko.options = group.map(e => e.ko.meaning);
  } else if (item.form === "use") {
    scene = q.meaning; ko.scene = q.ko.meaning;
    ask = "Which line expresses this idea?"; ko.ask = "이 뜻이나 의도를 나타내는 문장은 무엇인가요?";
    options = group.map(e => e.example); ko.options = group.map(e => e.ko.example);
  } else if (item.form === "contrast") {
    const [a,b,c,d] = group;
    scene = `1. ${a.example}\n2. ${b.example}`;
    ko.scene = `1. ${a.ko.example}\n2. ${b.ko.example}`;
    ask = `Which meanings match “${a.surface}” and “${b.surface}”, in that order?`;
    ko.ask = `“${a.surface}”와 “${b.surface}”의 뜻을 순서대로 바르게 짝지은 것은 무엇인가요?`;
    const pairs = [[a,b],[b,a],[a,c],[d,b]];
    options = pairs.map(([x,y]) => `① ${x.meaning}\n② ${y.meaning}`);
    ko.options = pairs.map(([x,y]) => `① ${x.ko.meaning}\n② ${y.ko.meaning}`);
    note = `“${a.surface}” — ${a.meaning} “${b.surface}” — ${b.meaning}`;
    ko.note = `“${a.surface}” — ${a.ko.meaning} “${b.surface}” — ${b.ko.meaning}`;
  } else {
    scene = q.before + "____" + q.after; ko.scene = q.ko.example;
    ask = item.form === "recall" ? "Recall the English wording that fits the gap." : "Which words complete the line?";
    ko.ask = item.form === "recall" ? "뜻과 문맥을 보고 빈칸에 들어갈 영어 표현을 떠올려 입력하세요." : "빈칸에 들어갈 말은 무엇인가요?";
    options = group.map(e => e.surface); ko.options = group.map(e => e.ko.meaning);
    hint = q.meaning; ko.hint = q.ko.meaning;
  }
  ko.note ??= q.ko.usage || q.ko.meaning;
  return {...q,scene,ask,options,note,hint,ko,form:item.form};
}

const contractions = {
  "i'm":"i am", "you're":"you are", "we're":"we are", "they're":"they are", "i've":"i have",
  "you've":"you have", "we've":"we have", "they've":"they have", "i'll":"i will", "you'll":"you will",
  "we'll":"we will", "he'll":"he will", "she'll":"she will", "they'll":"they will", "it'll":"it will",
  "don't":"do not", "doesn't":"does not", "didn't":"did not", "won't":"will not", "can't":"cannot",
  "isn't":"is not", "aren't":"are not", "wasn't":"was not", "weren't":"were not", "couldn't":"could not",
  "wouldn't":"would not", "shouldn't":"should not", "haven't":"have not", "hasn't":"has not", "hadn't":"had not",
  "mustn't":"must not", "needn't":"need not", "let's":"let us"
};
const spellings = {
  cancelled:"canceled", cancelling:"canceling", flavour:"flavor", flavours:"flavors", labour:"labor",
  neighbour:"neighbor", neighbours:"neighbors", neighbourhood:"neighborhood", organiser:"organizer"
};
function recallWords(text) {
  const words = normalize(text).normalize("NFKD").replace(/\p{M}/gu,"").replace(/[-‐‑–—]/g," ").replace(/[^a-z0-9' ]/g," ").split(/\s+/).filter(Boolean);
  return words.map((word,i) => {
    if (Object.hasOwn(contractions,word)) return contractions[word];
    if (Object.hasOwn(spellings,word)) return spellings[word];
    const next = words[i+1] || "";
    if (word === "dinner's" && next === "ready") return "dinner is";
    const contraction = word.match(/^(i|you|he|she|it|we|they|that|there|what|who|how|where|when|why)'([sd])$/);
    if (!contraction) return word;
    if (contraction[2] === "d") return contraction[1] + (/^(better|been|seen|gone|known|forgotten)$/.test(next) ? " had" : " would");
    return contraction[1] + (/^(been|got|gotten|become|had)$/.test(next) ? " has" : " is");
  }).join(" ").replace(/\bcan not\b/g,"cannot");
}
export function matchesRecall(text, expected) {
  const answer = recallWords(text), target = recallWords(expected);
  return Boolean(target) && answer === target;
}
