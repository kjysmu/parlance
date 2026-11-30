import { byId, formats, groupKey, groups, levels, modes, normalize, topics } from "./catalog.mjs";

export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function seeded(text) {
  let n = 2166136261;
  for (const c of String(text)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return () => {
    n += 0x6D2B79F5;
    let t = Math.imul(n ^ n >>> 15, n | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const formIds = Object.keys(formats).filter(f => f !== "mixed");
export function makeItem(entry, format = "mixed", random = Math.random, sampleIndex) {
  const order = shuffle([0,1,2,3],random);
  if (!entry.surface) return {id:entry.id,order};
  const peers = groups.get(groupKey(entry.topic,entry.level,entry.mode)).filter(q => q.id !== entry.id);
  const form = format === "mixed" ? formIds[Math.floor(random()*formIds.length)] : format;
  const distractors = shuffle(peers,random).slice(0,3);
  return {id:entry.id, form, sample:sampleIndex ?? Math.floor(random()*entry.samples.length),
    peers:distractors.map(q => q.id), peerSamples:distractors.map(q => Math.floor(random()*q.samples.length)),order};
}

// A level has a fixed tour of its topics. Each topic interleaves three skills,
// so every core item gets a turn before a new pass changes its exercise format.
const topicIds = Object.keys(topics);
const epoch = Date.UTC(2026,11,1) / 86400000;
const modulo = (n,m) => ((n % m) + m) % m;
const dayOffset = key => Date.parse(key + "T00:00:00Z") / 86400000 - epoch;
export function topicOfDay(key) { return topicIds[modulo(dayOffset(key),topicIds.length)]; }
export function dailyItems(key, level = "advanced") {
  if (!Object.hasOwn(levels,level)) level = "advanced";
  const topic = topicOfDay(key);
  const visit = Math.floor(dayOffset(key) / topicIds.length);
  const skillLines = Object.keys(modes).map(mode => {
    const k = groupKey(topic,level,mode);
    return shuffle(groups.get(k),seeded("tour-v1/" + k));
  });
  const queue = [];
  const longest = Math.max(...skillLines.map(line => line.length));
  for (let i = 0; i < longest; i++) {
    for (const line of skillLines) if (line[i]) queue.push(line[i]);
  }
  const generation = seeded("daily-v1/" + key + "/" + level);
  const steps = shuffle(formIds,seeded("forms-v1/" + topic + "/" + level));
  return shuffle(Array.from({length:5}, (_,i) => {
    const position = visit * 5 + i;
    const lap = Math.floor(position / queue.length);
    const entry = queue[modulo(position,queue.length)];
    const form = steps[modulo(position + lap,steps.length)];
    return makeItem(entry,form,generation,modulo(lap + i,entry.samples.length));
  }),generation);
}

export function inContext(entry, index = 0) {
  const sample = entry.samples?.[index];
  return sample ? {...entry,...sample,ko:{...entry.ko,example:sample.translation}} : entry;
}

export function questionFor(item) {
  const q = inContext(byId[item.id],item.sample);
  if (!item.form) return q;
  const group = [q,...item.peers.map((id,i) => inContext(byId[id],item.peerSamples?.[i]))];
  const ko = {...q.ko};
  let scene, ask, options, hint;
  let note = q.usage || q.meaning;
  if (item.form === "meaning") {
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
