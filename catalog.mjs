import { questions as scenarios, modes } from "./lessons.mjs";
import everyday from "./content-everyday.mjs?v=24";
import outside from "./content-outside.mjs?v=5";
import people from "./content-people.mjs?v=24";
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
import rentingHobbies from "./renting-hobbies.mjs?v=7";
import favorsMisunderstandings from "./favors-misunderstandings.mjs?v=7";
import callsNews from "./calls-news.mjs?v=7";
import careersFeedback from "./careers-feedback.mjs?v=8";
import ticketsShortbreaks from "./tickets-shortbreaks.mjs?v=8";
import volunteeringGroups from "./volunteering-groups.mjs?v=8";
import childcareSubscriptions from "./childcare-subscriptions.mjs?v=9";
import airportsSalons from "./airports-salons.mjs?v=9";
import datingPhotos from "./dating-photos.mjs?v=9";
import laundryRecycling from "./laundry-recycling.mjs?v=10";
import trainsLibraries from "./trains-libraries.mjs?v=10";
import weddingsRehearsals from "./weddings-rehearsals.mjs?v=10";
import bakeriesMarkets from "./bakeries-markets.mjs?v=11";
import lostpropertyPools from "./lostproperty-pools.mjs?v=11";
import housesittingSecondhand from "./housesitting-secondhand.mjs?v=11";
import usageFrequency from "./usage-frequency.mjs?v=6";

import {entryTypes,entryType} from "./entry-types.mjs?v=12";
import essentialsPack from "./everyday-essentials.mjs?v=12";
import dailyWordbank from "./daily-wordbank.mjs?v=13";
import phrasebookWordbank from "./phrasebook-wordbank.mjs?v=14";
import conversationWordbank from "./conversation-wordbank.mjs?v=15";
import advancedWordbank from "./advanced-wordbank.mjs?v=16";
import situationWordbank, {situationVariants} from "./situation-wordbank.mjs?v=17";
import conversationSkills from "./conversation-skills.mjs?v=18";
import everydayRoleplay from "./everyday-roleplay.mjs?v=19";
import naturalReplies from "./natural-replies.mjs?v=20";
import {headword,vocabularyLevel} from "./vocabulary-levels.mjs?v=25";
import advancedDaily from "./advanced-daily.mjs?v=25";
import realLifeTalk from "./real-life-talk.mjs?v=23";
import activeWords from "./active-words.mjs?v=22";
import everydaySpeaking from "./everyday-speaking.mjs?v=21";
import {corePack,mergedHeads} from "./core-idioms.mjs?v=12";

export { modes,entryTypes };
export const levels = {
  beginner: ["Beginner", "초급"], intermediate: ["Intermediate", "중급"],
  upper: ["Upper intermediate", "중상급"], advanced: ["Advanced", "고급"]
};
export const topics = {
  friends: ["Friends & catch-ups", "친구와 근황", "Catching up"],
  boundaries: ["Favors & boundaries","부탁과 선 긋기","Asking a favor"],
  dining: ["Cafés & restaurants", "카페와 외식", "A table for two"],
  transport: ["Getting around", "교통과 길 찾기", "Getting from A to B"],
  home: ["Home & housemates", "집과 공동생활", "Under one roof"],
  housing: ["Renting & moving","집 구하기와 이사","Finding a place"],
  work: ["At work", "직장 생활", "Talking shop"],
  interviews: ["Jobs & interviews","취업과 면접","Talking about your work"],
  outdoors: ["Weather & outdoors", "날씨와 야외 활동", "In the open air"],
  shopping: ["Shopping & returns", "쇼핑과 반품", "At the counter"],
  family: ["Family & relationships", "가족과 관계", "Around the family table"],
  digital: ["Digital life", "디지털 생활", "Keeping in touch"],
  groupchats: ["Group chats & texting","단체 채팅과 문자","Catching up on the chat"],
  phone: ["Phone calls & voicemail","전화와 음성 메시지","On the phone"],
  food: ["Cooking & groceries", "요리와 장보기", "In the kitchen"],
  study: ["Classes & learning", "수업과 학습", "Learning together"],
  travel: ["Travel & stays", "여행과 숙박", "Away from home"],
  shortbreaks: ["Day trips & short breaks","당일치기와 짧은 여행","Getting away for a day"],
  money: ["Everyday money", "일상 속 돈 이야기", "Splitting the bill"],
  culture: ["Books, film & music", "책·영화·음악", "After the show"],
  tickets: ["Tickets & live events","티켓과 공연 관람","Going to a live show"],
  hobbies: ["Hobbies & making things","취미와 만들기","Making something together"],
  neighborhood: ["Neighborhood life", "이웃과 동네 생활", "Around the neighborhood"],
  volunteering: ["Volunteering & community work","봉사와 지역 활동","Lending a hand"],
  services: ["Appointments & repairs", "예약과 수리", "Sorting things out"],
  plans: ["Invitations & plans", "초대와 약속", "Making plans"],
  wellbeing: ["Wellbeing & exercise", "컨디션과 운동", "Finding a routine"],
  stories: ["Stories & reactions", "이야기와 반응", "Telling the story"],
  misunderstandings: ["Apologies & misunderstandings","사과와 오해 풀기","Clearing the air"],
  games: ["Sports & games", "스포츠와 게임", "Game night"],
  pets: ["Pets & animals", "반려동물과 동물", "Out with the dog"],
  smalltalk: ["Small talk & introductions","가벼운 대화와 첫인사","Breaking the ice"],
  opinions: ["Opinions & disagreements","의견과 이견","Seeing it differently"],
  feedback: ["Feedback & encouragement","피드백과 격려","Giving someone feedback"],
  news: ["Talking about the news","뉴스 이야기","Did you hear about it?"],
  clothes: ["Clothes & personal style","옷과 스타일","Finding your style"],
  hosting: ["Celebrations & hosting","축하와 손님맞이","Having people over"],
  driving: ["Driving & parking","운전과 주차","Behind the wheel"],
  deliveries: ["Mail & deliveries","우편과 배송","Waiting for a parcel"],
  childcare: ["Childcare & school runs","돌봄과 등하원","Picking up the kids"],
  subscriptions: ["Bills & subscriptions","청구서와 구독","Checking a renewal"],
  airports: ["Airports & flying","공항과 비행","At the departure gate"],
  salons: ["Haircuts & salons","미용실과 헤어스타일","In the salon chair"],
  dating: ["Dating & first dates","데이트와 첫 만남","Getting to know each other"],
  photos: ["Taking & sharing photos","사진 찍기와 공유","Taking a picture"],
  laundry: ["Laundry & dry cleaning","빨래와 세탁소","At the laundromat"],
  recycling: ["Recycling & reuse","분리배출과 재사용","Sorting the recycling"],
  trains: ["Trains & stations","기차와 기차역","Catching a train"],
  libraries: ["Libraries & borrowing","도서관과 대출","At the library desk"],
  weddings: ["Weddings & ceremonies","결혼식과 예식","At a wedding"],
  rehearsals: ["Music & rehearsals","연주와 합주","At band practice"],
  bakeries: ["Bakeries & pastry counters","빵집과 제과점","At the bakery counter"],
  markets: ["Produce markets & stalls","채소·과일 시장","At the produce stall"],
  lostproperty: ["Lost & found","분실물 찾기","At the lost-property desk"],
  pools: ["Swimming pools & lanes","수영장과 레인 이용","At the swimming pool"],
  housesitting: ["House-sitting & plant care","집 돌봄과 식물 관리","Looking after the house"],
  secondhand: ["Secondhand buying & selling","중고 거래","Buying something secondhand"]
};
export const frequencies = {
  everyday:["Very common","매우 자주 쓰임"], common:["Common","자주 쓰임"], situational:["Situational","특정 상황에서 주로 쓰임"]
};
export const situations = {
  sleep:["Sleep & waking up","잠들기와 기상"],
  cleaning:["Cleaning & tidying","청소와 정리"],
  supermarket:["At the supermarket","마트에서 장보기"],
  takeout:["Takeout & leftovers","포장 주문과 남은 음식"],
  plans:["Making plans","약속 조율"],
  repairs:["Fixing things","고장과 수리"],
  meetings:["Meetings & teamwork","회의와 협업"],
  feelings:["Talking about feelings","감정 표현"]
};
export const conversationMoves = {
  clarify:["Check what someone means","뜻 다시 확인하기"],
  stories:["Keep a story going","이야기 이어 가기"],
  stance:["Discuss different views","서로 다른 의견 나누기"],
  favors:["Exchange favors","부탁과 호의 주고받기"]
};
export const roleplayScenes = {
  reschedule:["Changing plans","약속 바꾸기"], transit:["When travel goes wrong","이동 중 차질 해결하기"],
  counter:["Returns & service issues","교환·서비스 문의"], repairs:["Getting things fixed","수리 맡기기"],
  support:["Supporting a friend","친구의 고민에 답하기"], tension:["Awkward conversations","불편한 이야기 꺼내기"],
  workload:["Sharing the workload","함께 일 나누기"], expenses:["Talking about costs","생활비 조율하기"]
};
const replySituations = {
  flow:["Keeping a conversation going","자연스럽게 말 이어 가기"],
  hedging:["How sure are you?","확신의 정도 표현하기"],
  repairing:["Correcting yourself","말을 고쳐서 설명하기"],
  inclusion:["Including others","모임에서 어울리기"],
  tact:["Saying no tactfully","부드럽게 선 긋기"],
  reactions:["Reacting to news","소식에 반응하기"],
  updates:["Catching up","근황 주고받기"],
  household:["Sharing a home","같이 사는 생활"],
  errands:["Running errands","일상 볼일 보기"]
};
const speakingSituations = {
  energy:["Energy and mood","컨디션과 기분"],
  choices:["Making a tough choice","어려운 결정 내리기"],
  messages:["Calls and messages","전화와 메시지"],
  meals:["Eating together","같이 식사하기"],
  renting:["Homes and neighbors","집과 이웃"],
  road:["Getting around","운전과 이동"],
  trust:["Trust and gossip","신뢰와 소문"],
  apologies:["Making things right","사과하고 관계 풀기"],
  praise:["Giving credit","칭찬과 공로 인정"],
  worktalk:["Work priorities","업무 우선순위"],
  spending:["Deciding what to buy","소비와 예산"],
  downtime:["Time off","취미와 여가"]
};
const realLifeTopics = {
  "real-character":["Describing people","성격과 사람 묘사"],
  "real-feelings":["Emotions and support","감정과 위로"],
  "real-social":["Relationships","친구·연애·가족"],
  "real-household":["Around the house","집안일과 이웃"],
  "real-eating":["Food and hosting","음식과 손님맞이"],
  "real-transit":["Getting around","여행과 이동"],
  "real-teamwork":["Working together","직장과 협업"],
  "real-money":["Shopping and money","소비와 돈"],
  "real-stories":["Stories and hobbies","이야기와 취미"],
  "real-judgment":["Expressing an opinion","의견과 판단"],
  "real-timing":["Timing and plans","시간과 일정"]
};
const advancedDailyTopics = {
  "fluent-people":["Reading people","성격과 태도"],
  "fluent-feelings":["Putting feelings into words","미묘한 감정"],
  "fluent-conflict":["Handling disagreements","의견 충돌"],
  "fluent-talk":["How something sounded","말투와 반응"],
  "fluent-judgment":["Weighing an argument","의견과 근거"],
  "fluent-work":["Decisions at work","직장과 의사 결정"],
  "fluent-money":["Costs and agreements","돈과 계약"],
  "fluent-life":["Everyday mishaps","일상의 돌발 상황"],
  "fluent-social":["Social dynamics","인간관계"],
  "fluent-health":["Energy and recovery","몸 상태와 회복"],
  "fluent-change":["Plans and setbacks","계획과 차질"],
  "fluent-opinions":["Describing experiences","경험과 감상"]
};
export const conversationSets = {
  "advanced-daily":advancedDailyTopics,
  "real-life-talk":realLifeTopics,
  "everyday-speaking":speakingSituations,
  "natural-replies":replySituations, "everyday-roleplay":roleplayScenes, "conversation-skills":conversationMoves
};
export const conversationGoals = {...conversationMoves,...roleplayScenes,...replySituations,...speakingSituations,...realLifeTopics,...advancedDailyTopics};
export const hasDialoguePair = q => Boolean(q.samples?.[0]?.dialogue && q.samples[1]?.dialogue);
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
  sentence: ["Speak & write", "말하기·쓰기"], tone: ["Choose the tone","말투 고르기"]
};
export const tones = {
  softer:["Softer","더 완곡하게","Which reply sounds softer?","어느 쪽이 더 완곡하게 들리나요?"],
  direct:["More direct","더 직접적으로","Which reply is more direct?","어느 쪽이 의사를 더 직접적으로 전하나요?"],
  casual:["More casual","더 편하게","Which reply sounds more casual?","어느 쪽이 더 편한 말투인가요?"],
  formal:["More formal","더 격식 있게","Which reply sounds more formal?","어느 쪽이 더 격식 있는 말투인가요?"],
  warmer:["Warmer","더 다정하게","Which reply sounds warmer?","어느 쪽이 더 다정하게 들리나요?"]
};
export const listeningFormats = {
  "listen-word":["Words & expressions","단어와 표현"],
  "listen-line":["Sentences & replies","문장과 대답"]
};
export const isListening = form => Object.hasOwn(listeningFormats,form);
export const questionForms = Object.keys(formats).filter(id => id !== "mixed" && id !== "both");
export const isTranslation = form => form === "en-ko" || form === "ko-en";
export const skillKorean = {vocabulary:"어휘", expressions:"표현", conversation:"회화"};
const skillCodes = { v:"vocabulary", e:"expressions", c:"conversation" };
export const normalize = value => String(value).normalize("NFKC").toLowerCase().replace(/[‘’]/g,"'").replace(/\s+/g," ").trim();

// Fold typing variations for search while keeping displayed text and durable IDs untouched.
export function searchKey(value) {
  return normalize(value).normalize("NFD").replace(/\p{M}+/gu,"").normalize("NFC").replace(/'/g,"")
    .replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/([가-힣]) +(?=[가-힣])/g,"$1");
}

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
  if ([5,6,11].includes(fields.length)) {
    const [term,termKo,meaning,marked,translation,usageCode,key,reply,replyKo,note,noteKo] = fields;
    const context = sample(marked,translation,term);
    const result = {term,termKo,meaning,gloss:termKo,samples:[context],usageCode};
    if (fields.length === 11) {
      if (!Object.hasOwn(tones,key) || !context.dialogue || !reply || !replyKo || !note || !noteKo) throw Error("Incomplete tone comparison: " + term);
      result.tone = {key,reply,replyKo,note,noteKo};
    }
    return result;
  }
  if (fields.length !== 8 && fields.length !== 10) throw Error("Incomplete entry: " + fields[0]);
  const termKo = fields.pop();
  const [term,meaning,gloss,first,firstKo,second,secondKo,usage,usageKo] = fields;
  return {term,termKo,meaning,gloss,samples:[sample(first,firstKo,term),sample(second,secondKo,term)],usage,usageKo};
}
function parsePack(source, category = "situation") {
  const labels = category === "move" ? conversationGoals : situations;
  let topic, level, short, type, tag, lastEntry;
  const entries = [];
  for (const raw of source.trim().split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) {
      lastEntry = undefined;
      [topic, level, short, type, tag] = line.slice(1).trim().split(/\s+/);
      if (!topics[topic] || !levels[level] || !skillCodes[short]) throw Error("Unknown content category: " + line);
      if ((type || tag) && (entryTypes[type]?.mode !== skillCodes[short] || !Object.hasOwn(labels,tag))) throw Error("Invalid lesson or entry type: " + line);
      continue;
    }
    if (line.startsWith("+ ")) {
      const [marked,translation,usage,usageKo] = line.slice(2).split("|");
      if (!lastEntry?.dialogue || lastEntry.samples.length !== 1 || !usage || !usageKo) throw Error("Incomplete alternate dialogue: " + line);
      const other = sample(marked,translation,lastEntry.term);
      if (!other.dialogue) throw Error("Expected two speakers: " + marked);
      lastEntry.samples.push(other);
      lastEntry.usage = usage;
      lastEntry.ko.usage = usageKo;
      continue;
    }
    const {term,termKo,meaning,gloss,samples,usage,usageKo,usageCode,tone} = entryData(line);
    if (!term || !termKo || !gloss || !meaning) throw Error("Incomplete language entry: " + term);
    const slug = normalize(term).replace(/'/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    const id = ["lex",topic,level,short,slug].join("-");
    lastEntry = {id,topic,level,mode:skillCodes[short],term,meaning,...samples[0],samples,usage,usageCode,tone,...(tag ? {type,[category]:tag} : {}),
      ko:{term:termKo,meaning:gloss,example:samples[0].translation,usage:usageKo}};
    entries.push(lastEntry);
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

const originalPacks = [everyday,outside,people,moreEveryday,moreOutside,morePeople,moreConversation,wardrobeHosting,talkOpinions,drivingDeliveries,
  realLifeEveryday,realLifeOutside,realLifePeople,rentingHobbies,favorsMisunderstandings,callsNews,careersFeedback,ticketsShortbreaks,volunteeringGroups,
  childcareSubscriptions,airportsSalons,datingPhotos,laundryRecycling,trainsLibraries,weddingsRehearsals];
const latest = [bakeriesMarkets,lostpropertyPools,housesittingSecondhand].flatMap(source => parsePack(source));
const essentials = parsePack(essentialsPack);
const core = parsePack(corePack);
const additions = parsePack(dailyWordbank);
const thisUpdate = parsePack(phrasebookWordbank);
const newArrivals = parsePack(conversationWordbank);
const advancedUpdate = parsePack(advancedWordbank);
const situationEntries = parsePack(situationWordbank);
const conversationEntries = parsePack(conversationSkills,"move");
const roleplayEntries = parsePack(everydayRoleplay,"move");
const replyEntries = parsePack(naturalReplies,"move");
const fluentEntries = parsePack(advancedDaily,"move");
export const fluentIds = new Set(fluentEntries.map(q=>q.id));
const realEntries = parsePack(realLifeTalk,"move");
export const realTalkIds = new Set(realEntries.map(q=>q.id));
const activeEntries = parsePack(activeWords,"move");
export const activeWordIds = new Set(activeEntries.map(q => q.id));
const speakingEntries = [...parsePack(everydaySpeaking,"move"),...activeEntries];
export const everydaySpeakingIds = new Set(speakingEntries.map(q => q.id));
export const naturalReplyIds = new Set(replyEntries.map(q => q.id));
export const roleplayIds = new Set(roleplayEntries.map(q => q.id));
export const conversationSkillIds = new Set(conversationEntries.map(q => q.id));
export const everydaySituationIds = new Set(situationEntries.map(q => q.id));
export const situationDecks = Object.fromEntries(Object.keys(situations).map(id => [id,situationEntries.filter(q => q.situation === id).map(q => q.id)]));
const recentEntries = [...additions,...thisUpdate,...newArrivals,...advancedUpdate,...situationEntries,...conversationEntries,...roleplayEntries,...replyEntries,...speakingEntries,...realEntries,...fluentEntries];
const packed = [...originalPacks.flatMap(source => parsePack(source)),...latest,...essentials,...core,...recentEntries];
export const advancedUpdateIds = new Set(advancedUpdate.map(q => q.id));
export const newArrivalIds = new Set(newArrivals.map(q => q.id));
export const thisUpdateIds = new Set(thisUpdate.map(q => q.id));
export const newWordsIds = new Set(additions.map(q => q.id));
export const essentialsIds = new Set(essentials.map(q => q.id));
const newIdioms = new Set([...essentials,...additions,...thisUpdate,...newArrivals,...advancedUpdate].filter(q => q.mode === "expressions").map(q => q.id));
export const latestTopics = [...new Set(latest.map(q => q.topic))];
const allEntries = [...packed, ...scenarios.map(q => ({
  ...q, topic:scenarioTopics[q.theme], level:subtlerScenarios.has(q.id) ? "advanced" : "upper", ko:translated.get(q.id)
}))];
const useLabels = {E:"everyday",C:"common",S:"situational"};
const usage = new Map(usageFrequency.trim().split("\n").map(line => line.split("|")));
for (const entry of allEntries) {
  entry.type ??= newIdioms.has(entry.id) ? "idiom" : entryType(entry);
  entry.mode = entryTypes[entry.type].mode;
  // The original pack band is part of the permanent ID. Regrade before building
  // any pools, without changing bookmarks, audio keys or historical decks.
  entry.packLevel = entry.level;
  if (entry.mode === "vocabulary") {
    entry.level = vocabularyLevel(entry.term) ?? (entry.packLevel === "advanced" ? "upper" : entry.packLevel);
  }
  // All numeric grades, including those embedded in newer packs, use the same
  // CC BY-SA 4.0 OpenSubtitles ranks credited in usage-frequency.mjs.
  const value = entry.usageCode ?? usage.get(entry.term);
  if (value === undefined) throw Error("Missing usage classification for " + entry.term);
  if (Object.hasOwn(useLabels,value)) entry.frequency = useLabels[value];
  else {
    if (!/^\d+$/.test(value)) throw Error("Invalid usage classification for " + entry.term);
    const rank = Number(value);
    entry.frequencyRank = rank;
    entry.frequency = rank && rank <= 2000 ? "everyday" : rank && rank <= 8000 ? "common" : "situational";
  }
}
// Old decks must still resolve their original prompts and distractors exactly.
export const byId = Object.fromEntries(allEntries.map(q => [q.id,q]));
const merged = new Map();
for (const row of [mergedHeads,situationVariants].join("\n").trim().split("\n").filter(Boolean)) {
  const [head,...uses] = row.trim().split(/\s+/);
  if (!byId[head] || byId[head].contexts) throw Error("Invalid core headword: " + head);
  byId[head].contexts = uses;
  for (const id of uses) {
    if (!byId[id] || id === head || merged.has(id)) throw Error("Invalid contextual variant: " + id);
    merged.set(id,head);
  }
}
export const canonicalId = id => merged.get(id) ?? id;
export const lexicon = packed.filter(q => !merged.has(q.id));
export const questions = allEntries.filter(q => !merged.has(q.id));

// A practical starting set across packs. Select for conversational usefulness,
// then check for attestation in speech or subtitles (see vocabulary-levels tests).
const conversationPicks = new Set(`
feasible rapport understatement resentment culprit banter lapse hindsight temperament tact
ambivalent recoup expedite defer cumbersome wary versatile replenish erratic strenuous
accountability discreet plausible adamant resourceful restraint waive remorse patronizing evasive
repercussion rectify alienate reconcile scapegoat credibility tangible apprehensive salvage meticulous
elaborate abrasive lenient poignant viable lethargic resonate resent reminisce exorbitant
undermine susceptible resilient pertinent fabricate conscientious pretentious alleviate compelling impeccable
superficial provoke oblivious detrimental belittle prudent gullible tedious gauge dubious
contemplate obnoxious smug uncanny prone conclusive presume mundane convoluted demeanor
aggravate backlash callous complacent ludicrous qualms loophole riveting quandary unnerving
knack fickle skewed hypocritical dwindle sabotage overstate flabbergasted leery exacerbate
stigma debacle mayhem shortchange preposterous self-serving overcompensate euphemism connotation leeway
disgruntled apathy ostracized sedentary incremental hypocrisy blatant cynical irate dismal
`.trim().split(/\s+/));
export const everydayAdvancedIds = new Set(questions.filter(q =>
  q.type === "word" && q.level === "advanced" && conversationPicks.has(headword(q.term))
).map(q => q.id));
export const latestIds = new Set([...latest,...essentials,...recentEntries].map(q => canonicalId(q.id)));
export const toneIds = new Set(lexicon.filter(q => q.tone).map(q => q.id));
export const groups = new Map();
export function groupKey(topic, level, mode) { return [topic,level,mode].join("/"); }
for (const entry of lexicon) {
  const key = groupKey(entry.topic, entry.level, entry.mode);
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(entry);
}
