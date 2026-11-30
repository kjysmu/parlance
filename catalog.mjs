import { questions as scenarios, modes } from "./lessons.mjs";
import everyday from "./content-everyday.mjs";
import outside from "./content-outside.mjs";
import people from "./content-people.mjs";
import scenarioKorean from "./legacy-ko.mjs";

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
  wellbeing: ["Wellbeing & exercise", "컨디션과 운동", "Finding a routine"]
};
export const formats = {
  mixed: ["Mixed formats", "여러 유형"], meaning: ["Meaning in context", "문맥 속 뜻"],
  gap: ["Fill the gap", "빈칸 채우기"], use: ["Choose the right line", "알맞은 문장"],
  contrast: ["Compare two lines", "두 문장 비교"], recall: ["Type from memory", "직접 입력"]
};
export const skillKorean = {vocabulary:"어휘", expressions:"표현", conversation:"회화"};
const skillCodes = { v:"vocabulary", e:"expressions", c:"conversation" };
export const normalize = value => String(value).normalize("NFKC").toLowerCase().replace(/[‘’]/g,"'").replace(/\s+/g," ").trim();

function sample(marked, translation, term) {
  const match = marked?.match(/^([^\[\]]*)\[([^\[\]]+)\]([^\[\]]*)$/);
  if (!match || !translation) throw Error("Incomplete example: " + term);
  const [,before,surface,after] = match;
  return {before,surface,after,example:before + surface + after,translation};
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
    const [term, meaning, gloss, marked, translation, other, otherKo, usage, usageKo] = line.split("|").map(s => s.trim());
    if (!term || !gloss || !meaning) throw Error("Incomplete language entry: " + term);
    const samples = [sample(marked,translation,term)];
    if (other) samples.push(sample(other,otherKo,term));
    const slug = normalize(term).replace(/'/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    const id = ["lex",topic,level,short,slug].join("-");
    entries.push({id,topic,level,mode:skillCodes[short],term,meaning,...samples[0],samples,usage,
      ko:{meaning:gloss,example:translation,usage:usageKo}});
  }
  return entries;
}

const translated = new Map(scenarioKorean.trim().split("\n").map(line => {
  const [id, meaning, example, scene, ask, alternatives, note] = line.split("|");
  return [id, {meaning, example, scene, ask, options:alternatives.split("~"), note}];
}));
const scenarioTopics = {room:"friends",plans:"plans",repair:"family",favor:"neighborhood",catchup:"friends",compromise:"plans"};
const subtlerScenarios = new Set(("qualified-endorsement guarded pointed noncommittal faint-praise go-that-far hesitation leeway hold-you-to-it " +
  "conciliatory dismissive take-on-board rubbed-wrong-way see-how-that-sounded presumptuous discretionary imposition " +
  "want-to-impose forthcoming nostalgic candid funny-you-should proviso concession sticking sake-of-argument stretch-to").split(" "));

export const lexicon = [everyday, outside, people].flatMap(parsePack);
export const questions = [...lexicon, ...scenarios.map(q => ({
  ...q, topic:scenarioTopics[q.theme], level:subtlerScenarios.has(q.id) ? "advanced" : "upper", ko:translated.get(q.id)
}))];
export const byId = Object.fromEntries(questions.map(q => [q.id,q]));
export const groups = new Map();
export function groupKey(topic, level, mode) { return [topic,level,mode].join("/"); }
for (const entry of lexicon) {
  const key = groupKey(entry.topic, entry.level, entry.mode);
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(entry);
}
