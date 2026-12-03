import {headword} from "./vocabulary-levels.mjs?v=24";

// Keep the original sense, examples and answers on existing cards. Supply a
// familiar meaning alongside that sense, and context before English prompts.
const meanings = new Map(`
can|be able to|~할 수 있다
well|in a good way|잘
see|notice with your eyes|보다
back|the rear, or toward the rear|뒤, 뒤로
tell|say something to someone|말하다, 알려 주다
should|used to give advice|~하는 게 좋다
give|hand something to someone|주다
even|used to emphasize something surprising|심지어, ~조차
still|continuing up to now|아직, 여전히
leave|go away from a place|떠나다
fine|well or all right|괜찮은
through|from one side to the other|~을 통과하여
dead|no longer alive|죽은
mind|the part of you that thinks|마음, 정신
room|a space inside a building|방
head|the top part of your body|머리
pretty|attractive|예쁜
since|from a particular time|~한 이래로
matter|a subject or issue|문제, 사안
run|move quickly on foot|달리다
hand|the body part at the end of your arm|손
part|a piece of a whole|부분
change|make or become different|바꾸다, 변하다
minutes|units of sixty seconds|분
deal|an agreement|거래, 합의
rest|time spent relaxing|휴식
side|one of the edges or surfaces of something|옆, 측면
cut|divide with a sharp edge|자르다
cool|slightly cold|시원한
buy|get something by paying for it|사다
line|a long narrow mark|선
save|keep someone safe from harm|구하다
order|the arrangement of things in a sequence|순서
`.trim().split("\n").map(line=>{const [word,en,ko]=line.split("|");return [word,{en,ko}];}));
export const familiarMeaning = q => q.type==="word" ? meanings.get(headword(q.term)) : undefined;
export const needsContext = q => q.type==="word" && (Boolean(familiarMeaning(q)) ||
  (["beginner","intermediate"].includes(q.level) && ["upper","advanced"].includes(q.packLevel)));

// These pairs can share the same translation in the sense taught here.
const equivalents = new Map(["attic loft","exam test","handset receiver","cheap inexpensive","affection fondness","pot flowerpot"]
  .flatMap((pair,index)=>pair.split(" ").map(word=>[word,index])));
export const equivalentGroup = q => q.type==="word" ? equivalents.get(headword(q.term)) : undefined;
