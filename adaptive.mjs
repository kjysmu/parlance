import {groupKey} from "./catalog.mjs?v=20";

export function setSize(length,count) {
  return length === "all" ? count : Math.min(length,count);
}

export function practiceStage(memory) {
  if (!memory) return "new";
  if (memory.streak < 0) return "retry";
  return memory.streak < 3 ? "learning" : "familiar";
}

function drawWeight(record,today) {
  if (!record) return 6;
  if (record.streak < 0) return 10 + Math.min(4,-record.streak) * 2;
  const base = [3,1.6,.8,.4][Math.min(record.streak,4) - 1];
  const daysSince = Math.max(0,today - record.day);
  return base * (1 + Math.min(1,daysSince / 30));
}

// Sampling keys are drawn once per entry, so a set cannot contain duplicate targets.
// A few extra draws from recent mistakes keep a small notebook useful in a large library.
export function adaptiveEntries(pool,config,memory,today,random = Math.random) {
  const length = setSize(config.length,pool.length);
  const ranks = new Map(), missed = [];
  for (const {id} of pool) {
    const record = memory.get(id);
    ranks.set(id,-Math.log1p(-random()) / drawWeight(record,today));
    if (record?.streak < 0) missed.push(id);
  }
  if (missed.length) {
    const expected = Math.min(length / 4,missed.length * .65);
    const slots = Math.floor(expected) + Number(random() < expected % 1);
    missed.sort((left,right) => ranks.get(left) - ranks.get(right));
    for (const id of missed.slice(0,slots)) ranks.set(id,-1 / (1 + ranks.get(id)));
  }
  return balancedEntries(pool,config,id => ranks.get(id));
}

export function balancedEntries(pool,config,priority) {
  const dimensions = [["level",config.levels],["mode",config.skills],["topic",config.topics]];
  if (config.types?.length > 1) dimensions.push(["type",config.types]);
  const buckets = new Map();
  for (const entry of pool) {
    let key = groupKey(entry.topic,entry.level,entry.mode);
    if (config.types?.length > 1) key += "/" + entry.type;
    if (!buckets.has(key)) buckets.set(key,{entry,items:[]});
    buckets.get(key).items.push({entry,rank:priority(entry.id)});
  }
  const lanes = [...buckets.values()];
  for (const lane of lanes) lane.items.sort((a,b) => b.rank - a.rank);
  const counters = dimensions.map(([field,selected]) => ({field,weight:selected?.length > 1 ? 4 : 1,visits:new Map()}));
  const deck = [], length = setSize(config.length,pool.length);
  while (deck.length < length) {
    let chosen = 0, bestBalance = Infinity, bestRank = Infinity;
    for (let i = 0; i < lanes.length; i++) {
      const lane = lanes[i];
      let balance = 0;
      for (const {field,weight,visits} of counters) balance += (visits.get(lane.entry[field]) || 0) * weight;
      const rank = lane.items.at(-1).rank;
      if (balance < bestBalance || (balance === bestBalance && rank < bestRank)) {
        chosen = i; bestBalance = balance; bestRank = rank;
      }
    }
    const lane = lanes[chosen], {entry} = lane.items.pop();
    if (!lane.items.length) lanes.splice(chosen,1);
    for (const {field,visits} of counters) visits.set(entry[field],(visits.get(entry[field]) || 0) + 1);
    deck.push(entry);
  }
  return deck;
}
