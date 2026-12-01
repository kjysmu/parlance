import reviewed from "./reviewed-types.mjs?v=12";

export const entryTypes = {
  word: {mode:"vocabulary",label:["Single words","단일 단어"],badge:["Single word","단일 단어"],example:"a ticket",hint:["Count the headword on its own. This includes hyphenated words such as name-drop.","관사를 뺀 표제어가 한 단어예요. name-drop처럼 붙임표로 이은 단어도 포함해요."]},
  term: {mode:"vocabulary",label:["Multiword terms","복합 어휘"],badge:["Multiword term","복합 어휘"],example:"bus stop",hint:["Several words name one thing or concept.","여러 단어가 모여 하나의 대상이나 개념을 가리켜요."]},
  idiom: {mode:"expressions",label:["Idioms","숙어 · 관용구"],badge:["Idiom","숙어"],example:"read the room",hint:["The words together have a conventional figurative meaning.","단어들이 모여 ‘분위기를 읽다’처럼 관용적인 뜻을 내요."]},
  phrasal: {mode:"expressions",label:["Multiword verbs","구동사·전치사 동사"],badge:["Multiword verb","구동사·전치사 동사"],example:"look something up",hint:["A verb works with a particle (look something up) or a preposition (look for something).","look up처럼 동사에 부사가 붙거나 look for처럼 동사와 전치사가 짝을 이뤄요."]},
  phrase: {mode:"expressions",label:["Everyday phrases","일상 구문"],badge:["Everyday phrase","일상 구문"],example:"order lunch",hint:["A useful word combination or sentence pattern.","함께 자주 쓰는 말이나 응용할 수 있는 문장 틀이에요."]},
  line: {mode:"conversation",label:["Conversation lines","회화 문장"],badge:["Conversation line","회화 문장"],example:"Yes, please.",hint:["A complete turn you can use in a conversation.","대화에서 그대로 건넬 수 있는 한마디예요."]}
};
const byEntry = new Map();
for (const [type,list] of Object.entries(reviewed)) {
  for (const id of list.trim().split(/\s+/)) byEntry.set(id,type);
}
export function entryType(entry) {
  const reviewedType = byEntry.get(entry.id);
  if (reviewedType) return reviewedType;
  if (entry.mode === "conversation") return "line";
  const headword = entry.term.trim().replace(/^(?:a|an|the)\s+/i,"");
  if (!/\s/.test(headword)) return "word";
  return entry.mode === "vocabulary" ? "term" : "phrase";
}
