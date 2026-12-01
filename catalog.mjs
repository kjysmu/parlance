import { questions as scenarios, modes } from "./lessons.mjs";
import everyday from "./content-everyday.mjs?v=5";
import outside from "./content-outside.mjs?v=5";
import people from "./content-people.mjs?v=5";
import scenarioKorean from "./legacy-ko.mjs?v=5";
import moreEveryday from "./more-everyday.mjs?v=5";
import moreOutside from "./more-outside.mjs?v=5";
import morePeople from "./more-people.mjs?v=5";
import moreConversation from "./more-conversation.mjs?v=5";

import wardrobeHosting from "./wardrobe-hosting.mjs?v=5";
import talkOpinions from "./talk-opinions.mjs?v=5";
import drivingDeliveries from "./driving-deliveries.mjs?v=5";

import realLifeEveryday from "./real-life-everyday.mjs?v=6";
import realLifeOutside from "./real-life-outside.mjs?v=6";
import realLifePeople from "./real-life-people.mjs?v=6";
import usageFrequency from "./usage-frequency.mjs?v=6";

export { modes };
export const levels = {
  beginner: ["Beginner", "초급"], intermediate: ["Intermediate", "중급"],
  upper: ["Upper intermediate", "중상급"], advanced: ["Advanced", "고급"]
};
export const topics = {
  friends: ["Friends & catch-ups", "친구와 근황", "Catching up"],
  dining: ["Cafés & restaurants", "카페와 외식", "A table for two"],
  transport: ["Getting around", "교통과 길 찾기", "Getting from A to B"],
  home: ["Home & housemates", "집과 공동생활", "Under one roof"],
  work: ["At work", "직장 생활", "Talking shop"],
  outdoors: ["Weather & outdoors", "날씨와 야외 활동", "In the open air"],
  shopping: ["Shopping & returns", "쇼핑과 반품", "At the counter"],
  family: ["Family & relationships", "가족과 관계", "Around the family table"],
  digital: ["Digital life", "디지털 생활", "Keeping in touch"],
  food: ["Cooking & groceries", "요리와 장보기", "In the kitchen"],
  study: ["Classes & learning", "수업과 학습", "Learning together"],
  travel: ["Travel & stays", "여행과 숙박", "Away from home"],
  money: ["Everyday money", "일상 속 돈 이야기", "Splitting the bill"],
  culture: ["Books, film & music", "책·영화·음악", "After the show"],
  neighborhood: ["Neighborhood life", "이웃과 동네 생활", "Around the neighborhood"],
  services: ["Appointments & repairs", "예약과 수리", "Sorting things out"],
  plans: ["Invitations & plans", "초대와 약속", "Making plans"],
  wellbeing: ["Wellbeing & exercise", "컨디션과 운동", "Finding a routine"],
  stories: ["Stories & reactions", "이야기와 반응", "Telling the story"],
  games: ["Sports & games", "스포츠와 게임", "Game night"],
  pets: ["Pets & animals", "반려동물과 동물", "Out with the dog"],
  smalltalk: ["Small talk & introductions","가벼운 대화와 첫인사","Breaking the ice"],
  opinions: ["Opinions & disagreements","의견과 이견","Seeing it differently"],
  clothes: ["Clothes & personal style","옷과 스타일","Finding your style"],
  hosting: ["Celebrations & hosting","축하와 손님맞이","Having people over"],
  driving: ["Driving & parking","운전과 주차","Behind the wheel"],
  deliveries: ["Mail & deliveries","우편과 배송","Waiting for a parcel"]
};
export const frequencies = {
  everyday:["Very common","매우 자주 쓰임"], common:["Common","자주 쓰임"], situational:["Situational","특정 상황에서 주로 쓰임"]
};
export const wordFormats = {
  definition: ["English definitions", "영어 뜻 고르기"],
  "en-ko": ["English → 한국어"],
  "ko-en": ["한국어 → English"],
  both: ["Both directions", "양방향 번역"]
};
export const formats = {
  ...wordFormats,
  mixed: ["Mixed formats", "여러 유형"], meaning: ["Meaning in context", "문맥 속 뜻"],
  gap: ["Fill the gap", "빈칸 채우기"], use: ["Choose the right line", "알맞은 문장"],
  contrast: ["Compare two lines", "두 문장 비교"], recall: ["Type from memory", "직접 입력"],
  sentence: ["Speak & write", "말하기·쓰기"]
};
export const questionForms = Object.keys(formats).filter(id => id !== "mixed" && id !== "both");
export const isTranslation = form => form === "en-ko" || form === "ko-en";
export const skillKorean = {vocabulary:"어휘", expressions:"표현", conversation:"회화"};
const skillCodes = { v:"vocabulary", e:"expressions", c:"conversation" };
export const normalize = value => String(value).normalize("NFKC").toLowerCase().replace(/[‘’]/g,"'").replace(/\s+/g," ").trim();

function sample(marked, translation, term) {
  const match = marked?.match(/^([^\[\]]*)\[([^\[\]]+)\]([^\[\]]*)$/);
  if (!match || !translation) throw Error("Incomplete example: " + term);
  const [,before,surface,after] = match;
  const example = before + surface + after;
  const turn = /^A: (.+?) B: (.+)$/u;
  const en = turn.exec(example), ko = turn.exec(translation);
  if (Boolean(en) !== Boolean(ko)) throw Error("Unpaired dialogue: " + term);
  const dialogue = en ? {partner:en[1],reply:en[2],partnerKo:ko[1],replyKo:ko[2]} : undefined;
  return {before,surface,after,example,translation,dialogue};
}
function entryData(line) {
  const fields = line.split("|").map(s => s.trim());
  if (fields.length === 5) {
    const [term,termKo,meaning,marked,translation] = fields;
    return {term,termKo,meaning,gloss:termKo,samples:[sample(marked,translation,term)]};
  }
  if (fields.length !== 8 && fields.length !== 10) throw Error("Incomplete entry: " + fields[0]);
  const termKo = fields.pop();
  const [term,meaning,gloss,first,firstKo,second,secondKo,usage,usageKo] = fields;
  return {term,termKo,meaning,gloss,samples:[sample(first,firstKo,term),sample(second,secondKo,term)],usage,usageKo};
}
function parsePack(source) {
  let topic, level, short;
  const entries = [];
  for (const raw of source.trim().split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) {
      [topic, level, short] = line.slice(1).trim().split(/\s+/);
      if (!topics[topic] || !levels[level] || !skillCodes[short]) throw Error("Unknown content category: " + line);
      continue;
    }
    const {term,termKo,meaning,gloss,samples,usage,usageKo} = entryData(line);
    if (!term || !termKo || !gloss || !meaning) throw Error("Incomplete language entry: " + term);
    const slug = normalize(term).replace(/'/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    const id = ["lex",topic,level,short,slug].join("-");
    entries.push({id,topic,level,mode:skillCodes[short],term,meaning,...samples[0],samples,usage,
      ko:{term:termKo,meaning:gloss,example:samples[0].translation,usage:usageKo}});
  }
  return entries;
}

const translated = new Map(scenarioKorean.trim().split("\n").map(line => {
  const [id, meaning, example, scene, ask, alternatives, note, term] = line.split("|");
  return [id, {term, meaning, example, scene, ask, options:alternatives.split("~"), note}];
}));
const scenarioTopics = {room:"friends",plans:"plans",repair:"family",favor:"neighborhood",catchup:"friends",compromise:"plans"};
const subtlerScenarios = new Set(("qualified-endorsement guarded pointed noncommittal faint-praise go-that-far hesitation leeway hold-you-to-it " +
  "conciliatory dismissive take-on-board rubbed-wrong-way see-how-that-sounded presumptuous discretionary imposition " +
  "want-to-impose forthcoming nostalgic candid funny-you-should proviso concession sticking sake-of-argument stretch-to").split(" "));

const originalPacks = [everyday,outside,people,moreEveryday,moreOutside,morePeople,moreConversation,wardrobeHosting,talkOpinions,drivingDeliveries];
const latest = [realLifeEveryday,realLifeOutside,realLifePeople].flatMap(parsePack);
export const lexicon = originalPacks.flatMap(parsePack).concat(latest);
export const latestIds = new Set(latest.map(q => q.id));
export const questions = [...lexicon, ...scenarios.map(q => ({
  ...q, topic:scenarioTopics[q.theme], level:subtlerScenarios.has(q.id) ? "advanced" : "upper", ko:translated.get(q.id)
}))];
const useLabels = {E:"everyday",C:"common",S:"situational"};
const usage = new Map(usageFrequency.trim().split("\n").map(line => line.split("|")));
for (const entry of questions) {
  const value = usage.get(entry.term);
  if (value === undefined) throw Error("Missing usage classification for " + entry.term);
  if (Object.hasOwn(useLabels,value)) entry.frequency = useLabels[value];
  else {
    const rank = Number(value);
    entry.frequencyRank = rank;
    entry.frequency = rank && rank <= 2000 ? "everyday" : rank && rank <= 8000 ? "common" : "situational";
  }
}
export const byId = Object.fromEntries(questions.map(q => [q.id,q]));
export const groups = new Map();
export function groupKey(topic, level, mode) { return [topic,level,mode].join("/"); }
for (const entry of lexicon) {
  const key = groupKey(entry.topic, entry.level, entry.mode);
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(entry);
}
