import {questions} from "./catalog.mjs?v=23";

// Each trio contrasts three intentions. The prompt describes an intention without giving away the word.
const rows = `
sleepy|You keep yawning and could fall asleep right here.|자꾸 하품이 나고 여기서도 잠들 것 같다.|Ready to fall asleep.|잠이 오는 상태예요.
drained|After that difficult conversation, you have no emotional energy left.|힘든 대화를 끝내고 기운이 쏙 빠졌다.|Out of physical or emotional energy.|몸이나 마음의 에너지가 바닥났어요.
sore|Your legs hurt when you walk after yesterday’s hike.|어제 등산해서 걸을 때 다리가 아프다.|Tender or aching after strain.|무리한 뒤 욱신거리거나 뻐근해요.

awkward|Nobody knows what to say when the two exes arrive together. Describe the silence.|헤어진 두 사람이 함께 나타나 모두 말문이 막혔다. 그 침묵을 묘사한다.|An uncomfortable social situation.|상황이나 분위기가 어색해요.
embarrassed|You blush a little when you forget a neighbor’s name. Keep it mild.|이웃 이름이 생각나지 않아 살짝 얼굴이 붉어졌다.|Self-conscious about a slip.|실수로 남의 시선이 신경 쓰이고 부끄러워요.
mortified|You accidentally shared your private diary on screen. You wanted to disappear. Use the strongest word.|개인 일기를 화면에 띄워 버려서 숨고 싶었다. 가장 강한 표현을 고른다.|Intensely embarrassed.|쥐구멍에라도 들어가고 싶을 만큼 창피해요.

blunt|He said exactly what he thought, with no softening. Describe his directness without judging his manners.|말을 돌리지 않고 생각을 그대로 말했다. 예의에 대한 판단은 빼고 말한다.|Very direct, sometimes painfully so.|직설적이라 듣는 사람이 불편할 수도 있어요.
rude|He mocked the waiter. You want to criticize his lack of manners.|웨이터를 비웃은 행동이 무례했다고 지적한다.|Shows disrespect or bad manners.|상대에 대한 예의가 없다는 비판이에요.
tactful|She pointed out the mistake privately and spared his feelings.|상대가 상처받지 않게 따로 실수를 알려 줬다.|Careful with sensitive subjects.|민감한 얘기를 배려해서 꺼내요.

cheap|Describe the price of the tickets. They cost very little.|표 가격 자체가 아주 낮다고 한다.|Low in price. Applied to a person it can sound insulting.|물건은 값이 싸다는 뜻이고 사람에게 쓰면 인색하다는 비난이 될 수 있어요.
frugal|Praise a friend for making thoughtful choices and avoiding waste.|낭비하지 않고 알뜰하게 소비하는 친구를 칭찬한다.|Careful with money, usually approving.|계획적으로 아껴 쓰는 태도를 좋게 봐요.
stingy|He never contributes to a shared gift despite being able to afford it. Stress his lack of generosity.|여유가 있는데도 공동 선물에 돈을 안 보태는 인색함을 지적한다.|Unwilling to give or share enough.|남에게 베푸는 데 인색하다는 비판이에요.

skeptical|You want evidence before believing the new app actually works.|새 앱이 효과가 있다는 말을 믿기 전에 근거를 보고 싶다.|Doubting a claim until you see evidence.|주장 자체가 사실인지 의심해요.
cynical|You suspect the company only donated for the publicity.|회사가 홍보 때문에 기부했을 거라고 의심한다.|Distrustful of people’s motives.|겉으로 내세운 좋은 의도 뒤에 속셈이 있다고 봐요.
pessimistic|You expect the project to fail even though everyone means well.|다들 선의를 가졌지만 일이 실패할 거라고 예상한다.|Expecting an unfavorable outcome.|앞으로의 결과를 어둡게 봐요.

quiet|He hardly spoke during lunch. You have no idea why.|점심 내내 거의 말이 없었다. 이유는 모른다.|Simply describes how little someone speaks.|말수가 적다는 관찰이에요.
reserved|She’s confident with strangers but keeps personal feelings to herself.|낯선 사람 앞에서도 자신 있지만 속마음은 잘 안 드러낸다.|Private about thoughts or feelings.|생각이나 감정을 쉽게 드러내지 않아요.
shy|He wants to introduce himself but feels too nervous around new people.|처음 보는 사람 앞에서 긴장해서 자기소개를 망설인다.|Nervous about interacting with others.|사람을 대할 때 수줍거나 긴장해요.

stale|The bread sat out for days and has lost its freshness.|빵을 며칠 내놔서 신선함이 사라졌다.|No longer fresh.|시간이 지나 신선함이 떨어졌어요.
soggy|The fries absorbed steam in the bag and went limp.|감자튀김이 봉지 안에서 습기를 먹어 축 늘어졌다.|Unpleasantly wet and soft.|물기를 먹어 눅눅해졌어요.
bland|The soup needs seasoning. It barely tastes of anything.|국에 간이 더 필요하다. 맛이 거의 안 난다.|Lacking flavor or character.|맛이 밍밍하거나 개성이 약해요.

refund|You returned a faulty charger and got your money back.|고장 난 충전기를 반품하고 돈을 돌려받았다.|Money returned for a purchase.|결제한 돈을 돌려받는 환불이에요.
discount|The cashier takes ten percent off before you pay.|결제 전에 직원이 가격을 10퍼센트 깎아 준다.|A reduction in the price.|파는 가격을 낮춰 주는 할인이에요.
rebate|You pay full price, then send the receipt to the manufacturer for a promotional payment.|정가로 사고 제조사에 영수증을 보내 행사 금액을 돌려받는다.|Part of a payment returned as an incentive.|구매 조건을 충족하면 금액 일부를 돌려주는 혜택이에요.

borrow|You need your friend’s umbrella for an hour. Name what you want to do.|친구 우산을 한 시간 쓰고 돌려주려는 내 행동을 말한다.|Receive something temporarily, often from someone.|빌려 쓰는 쪽이에요. 상대 앞에 from을 써요.
lend|Your friend needs an umbrella. You offer yours until tomorrow.|우산이 필요한 친구에게 내 것을 내일까지 쓰라고 한다.|Give someone temporary use of something.|빌려주는 쪽이에요.
owe|Your friend covered dinner and you still need to pay them back. Describe your current obligation.|친구가 저녁값을 냈고 아직 갚을 돈이 있다.|Have an outstanding obligation.|아직 갚아야 할 돈이나 빚진 마음이 있어요.

imply|As the speaker, you hint that dinner is too expensive without saying it directly.|말하는 사람이 저녁값이 비싸다는 뜻을 넌지시 내비친다.|Suggest indirectly through what you say.|말하는 쪽이 뜻을 암시해요.
infer|As the listener, you draw a conclusion from several clues in her reply.|듣는 사람이 대답 속 단서들로 결론을 내린다.|Work something out from evidence.|듣는 쪽이 단서에서 뜻을 추론해요.
assume|You take it for granted that the venue is open without checking.|확인 없이 장소가 당연히 열려 있을 거라고 여긴다.|Accept something as true without verifying it.|따로 확인하지 않고 그렇다고 여겨요.

eavesdrop|You deliberately lean closer to listen to a private conversation.|남의 사적인 대화를 들으려고 일부러 가까이 다가간다.|Listen secretly and deliberately.|몰래 들으려는 의도가 있어요.
overhear|You catch part of a conversation on the bus entirely by accident.|버스에서 우연히 남의 대화 일부가 들렸다.|Hear something meant for someone else, often by chance.|나에게 한 말이 우연히 들린 경우에 잘 써요.
interrupt|You cut in while someone is still speaking.|상대가 말하는 도중에 끼어든다.|Break into someone’s speech or activity.|진행 중인 말이나 일을 끊어요.

sensitive|She notices even tiny changes in people’s moods.|다른 사람의 미세한 기분 변화도 알아챈다.|Quick to notice or react to something.|변화를 잘 느끼거나 쉽게 반응해요.
sensible|Taking a cab in this storm sounds like a practical decision.|폭풍 속에 택시를 타는 게 현실적이고 현명한 선택 같다.|Shows practical judgment.|판단이 현실적이고 합리적이에요.
sentimental|You keep an old train ticket because it reminds you of your first date.|첫 데이트가 떠올라 오래된 기차표를 간직한다.|Attached to something for emotional reasons.|추억이나 감정 때문에 애착을 느껴요.

temporary|The replacement bridge is only meant to last a month.|임시로 놓은 다리를 한 달만 쓸 예정이다.|Limited in duration.|쓸 수 있는 기간이 한정돼 있어요.
tentative|Tuesday is penciled in, but nobody has confirmed the date.|일단 화요일로 적어 두었지만 확정되지는 않았다.|Proposed and still open to change.|잠정적이라 확정 전에 바뀔 수 있어요.
optional|Guests can skip the tour if they like.|참석자가 원하면 투어를 건너뛰어도 된다.|Left up to your choice.|해도 되고 안 해도 돼요.

efficient|Praise the team for using very little time and money to finish the job.|적은 시간과 비용으로 일을 끝낸 점을 칭찬한다.|Uses resources with little waste.|자원을 얼마나 아꼈는지에 초점을 둬요.
effective|The treatment worked exactly as intended, even though it was expensive and slow.|시간과 비용은 많이 들었지만 의도한 효과를 봤다.|Achieves the intended result.|원한 결과를 얻었는지가 핵심이에요.
productive|You wrote three reports and cleared your inbox. Stress how much you accomplished.|보고서 세 개를 쓰고 메일도 정리했다. 해낸 일의 양을 강조한다.|Gets a lot of useful work done.|해낸 일이나 성과가 많아요.

accurate|The estimate was very close to the actual cost. Stress how right it was.|견적이 실제 비용과 거의 일치했다. 사실과 얼마나 맞았는지 강조한다.|Close to the truth or correct value.|실제 값이나 사실에 잘 맞아요.
precise|The estimate gave an amount down to the last cent. Stress the level of detail.|견적에 센트 단위까지 적혔다. 세밀함을 강조한다.|Exact in detail or sharply defined.|세세하고 구체적이에요. 실제로 맞는지는 별개예요.
consistent|The scale shows the same reading every time, even though it’s off by a kilo.|저울이 1킬로씩 틀리지만 매번 같은 수치를 보여 준다.|Stays the same across occasions.|여러 번 비교했을 때 일관돼요.

ambiguous|“I saw her duck” has two distinct readings. Describe that problem.|한 문장이 서로 다른 두 뜻으로 읽힌다.|Allows more than one interpretation.|여러 뜻으로 해석될 여지가 있어요.
vague|“Meet somewhere downtown later” lacks enough detail to make a plan.|시내 어딘가에서 나중에 보자니 약속을 잡기엔 정보가 부족하다.|Missing specifics or clear boundaries.|구체적인 정보가 부족해 막연해요.
misleading|The ad gives a false impression even though every number is technically true.|광고 속 숫자는 맞지만 잘못된 인상을 준다.|Leads someone toward a wrong conclusion.|잘못 이해하도록 만들어요.

barely|You caught the train with one second to spare. Stress how close you came to missing it.|1초 차로 간신히 기차를 탔다.|Only just succeeds or meets a threshold.|아슬아슬하게 기준을 넘거나 겨우 해냈어요.
nearly|You came close to catching the train, but the doors shut first.|거의 탈 뻔했지만 먼저 문이 닫혔다.|Comes close to reaching a point.|거의 도달했지만 여기서는 결국 못 탔어요.
roughly|The ride takes about forty minutes, give or take a few.|몇 분 차이는 있지만 대략 40분이 걸린다.|Gives an approximate amount.|정확한 수치 대신 어림값을 말해요.

take a rain check|Decline tonight’s invitation but signal you’d like to go another time.|오늘 초대는 사양하면서 다음에 가고 싶다는 뜻을 전한다.|Postpone accepting an invitation.|초대를 다음 기회로 미뤄요.
play it by ear|Leave tomorrow’s plans open and decide depending on the weather.|내일 계획은 날씨를 봐 가며 정하자고 한다.|Decide as things unfold.|상황에 맞춰 그때그때 결정해요.
call it a day|Suggest stopping work for today after a long shift.|오래 일했으니 오늘은 그만하자고 한다.|Stop the current activity for the day.|오늘 할 일을 이쯤에서 마무리해요.

on the fence|Both apartments look good and you still haven’t picked one.|두 집이 다 좋아서 아직 못 골랐다.|Undecided between options.|결정을 못 하고 양쪽 사이에서 망설여요.
on edge|Every little noise makes you jump while waiting for news.|소식을 기다리며 작은 소리에도 깜짝 놀란다.|Tense and easily startled or irritated.|신경이 곤두서 있어요.
on the mend|You’re finally recovering after a week in bed.|일주일 앓고 이제 몸이 좀 나아지고 있다.|Recovering after illness or injury.|아프거나 다친 뒤 회복 중이에요.

break the ice|You tell a joke to help people relax at their first meeting.|처음 만난 사람들의 긴장을 풀려고 농담한다.|Make a first interaction less awkward.|첫 만남의 어색함을 풀어요.
clear the air|You want to talk openly about yesterday’s argument to settle the tension.|어제 다툰 일을 솔직히 얘기해서 앙금을 풀고 싶다.|Resolve tension by discussing it.|껄끄러운 일을 터놓고 얘기해서 풀어요.
change the subject|You steer the conversation from politics to weekend plans.|정치 얘기에서 주말 계획으로 화제를 돌린다.|Move the conversation to a different topic.|대화 주제 자체를 바꿔요.

read between the lines|You work out an unspoken concern from the way a message is worded.|메시지의 말투에서 직접 쓰지 않은 걱정을 읽어 낸다.|Notice meaning that isn’t stated outright.|겉으로 드러나지 않은 속뜻을 읽어요.
miss the point|Someone focuses on a typo and fails to grasp the main argument.|오타에만 집중해 핵심 주장을 놓친다.|Fail to understand the central idea.|얘기의 핵심을 이해하지 못해요.
jump to conclusions|You decide your friend is angry based on one short text, with too little evidence.|짧은 문자 하나만 보고 친구가 화났다고 섣불리 판단한다.|Decide too quickly without enough evidence.|근거가 부족한데 성급하게 단정해요.

cut corners|The builder skipped necessary steps to save money, hurting quality.|시공사가 비용을 아끼려고 필요한 절차를 생략해서 품질이 떨어졌다.|Save effort at the expense of standards.|돈이나 수고를 아끼려고 해야 할 일을 대충 넘겨요.
cut to the chase|Ask a storyteller to skip the background and get to the main point.|배경 설명은 생략하고 바로 본론으로 가 달라고 한다.|Get straight to the main point.|군더더기를 빼고 본론으로 들어가요.
cut your losses|Abandon a failing project before you waste any more money.|돈을 더 잃기 전에 가망 없는 일을 그만둔다.|Accept an existing loss to prevent a larger one.|이미 본 손해를 감수하고 더 큰 손실을 막아요.

take it easy|Tell an exhausted friend to rest and avoid overdoing things.|지친 친구에게 무리하지 말고 쉬라고 한다.|Relax or reduce your effort.|몸이나 마음에 힘을 빼라는 말이에요.
take your time|Reassure a friend choosing from a menu that there’s no rush.|메뉴를 고르는 친구에게 서두를 필요 없다고 한다.|Use as much time as you need.|필요한 만큼 시간을 써도 된다고 안심시켜요.
take five|Suggest a short break during rehearsal before starting again.|리허설 중 잠깐 쉬었다 다시 하자고 한다.|Pause briefly, often for about five minutes.|하던 일을 잠깐 멈추고 쉬자는 말이에요.

a long shot|Winning is possible, but the odds are very low.|이길 가능성이 있긴 하지만 확률은 아주 낮다.|An unlikely success worth considering.|성공 가능성이 희박한 시도나 후보예요.
a safe bet|The usual café is almost certain to please everyone.|늘 가는 카페라면 다들 좋아할 게 거의 확실하다.|A reliable choice or prediction.|실패할 가능성이 낮은 무난한 선택이에요.
a toss-up|Both teams have about the same chance of winning.|두 팀이 이길 확률이 거의 같다.|Two outcomes look equally likely.|어느 쪽이 될지 반반이에요.

tired|You need some rest after work. Use the most neutral everyday description.|퇴근 후 좀 쉬고 싶다. 가장 무난한 말로 표현한다.|A general need for rest, mild or strong depending on context.|강도를 정하지 않고 두루 쓰는 ‘피곤한’이에요.
exhausted|Tell a colleague you have absolutely no energy left. Use a strong, straightforward adjective.|기운이 완전히 빠졌다고 동료에게 강한 형용사로 말한다.|Extremely tired physically or mentally.|기진맥진했다는 강한 형용사예요. 편한 자리와 격식 있는 자리 모두 어울려요.
run on fumes|Use a casual metaphor for still working despite having almost no energy left.|힘이 바닥났는데도 계속 일하는 상황을 일상적인 비유로 표현한다.|Keep going on the last of your energy.|연료가 거의 없는데도 겨우 굴러가는 모습에 빗댄 말이에요.

fair enough|You accept a friend’s reason for declining, even if you’re disappointed.|아쉽지만 친구가 거절한 이유는 수긍한다고 답한다.|Acknowledges a reasonable point without necessarily agreeing fully.|‘그럴 만하네’ 정도로 상대 입장을 인정해요. 말투에 따라 시큰둥하게 들리기도 해요.
same here|A friend says they miss home. You want to say you feel exactly the same.|친구가 집이 그립다기에 나도 그렇다고 답한다.|Casually shares the same feeling or experience.|친한 사이에서 ‘나도 그래’라고 공감해요.
you can say that again|Someone says the rent is outrageous. You want to agree emphatically.|집세가 터무니없다는 말에 아주 강하게 동의한다.|Signals emphatic agreement in conversation.|‘내 말이 그 말이야’라는 강한 맞장구예요. 반복을 부탁하는 뜻은 아니에요.

my bad|You sent a friend the wrong link. Own the small mistake casually.|친구에게 링크를 잘못 보내서 가볍게 내 실수라고 인정한다.|An informal admission of a minor mistake.|‘아, 내 실수야’예요. 심각한 일에는 너무 가볍게 들려요.
no harm done|Someone apologizes for spilling water, but nothing was damaged. Reassure them.|상대가 물을 쏟고 사과한다. 피해가 없으니 괜찮다고 안심시킨다.|Reassures someone that a mistake had no bad consequences.|실제 피해가 없으니 괜찮다고 말해요.
water under the bridge|An old disagreement comes up. Say you’ve moved on and it no longer matters.|예전 다툼 이야기가 나와서 이미 지나간 일이라고 말한다.|An issue from the past that no longer matters.|‘다 지난 일이야’라며 오래된 일을 털어냈다는 뜻이에요.

to be fair|Before criticizing the delay, acknowledge that the team was short-staffed.|지연을 비판하기 전에 인력이 부족했던 사정도 인정한다.|Introduces a balancing consideration.|‘공평하게 보자면’이라는 뜻으로 다른 쪽 사정도 짚어요.
for what it's worth|Offer your opinion modestly, leaving its usefulness up to the listener.|내 의견이 도움이 될지는 모르겠다는 태도로 조심스럽게 덧붙인다.|Softens an opinion or a piece of advice.|‘도움이 될지 모르겠지만’이라며 의견의 무게를 낮춰요.
to put it mildly|You call a disastrous dinner “disappointing” and signal that this is an understatement.|최악의 저녁 식사를 ‘아쉬웠다’고 하며 그나마 약하게 표현한 것임을 알린다.|Signals that the reality is stronger than your wording.|‘좋게 말해서 그 정도’라는 뜻으로 실제로는 더 심했다는 뉘앙스예요.

back off|Someone keeps pressing you for details. Tell them firmly to give you space.|상대가 계속 캐물어서 그만 압박하라고 단호하게 말한다.|Stop applying pressure or move away. A direct command can sound sharp.|압박을 멈추라는 뜻이에요. 명령형은 꽤 날카롭게 들려요.
back down|After a heated dispute, the manager withdraws a public demand. Describe that retreat.|논쟁 끝에 관리자가 공개적으로 내세운 요구를 거둔다.|Withdraw from a previously firm position in a dispute.|맞서던 입장에서 한발 물러나요.
stand your ground|Despite pressure to change your decision, you refuse to budge.|결정을 바꾸라는 압박에도 물러서지 않는다.|Maintain your position under pressure.|압박을 받아도 자기 입장을 굳게 지켜요.

be my guest|A friend asks to use your charger. Give friendly, informal permission, as a host might.|친구가 충전기를 써도 되냐고 한다. 손님을 맞는 듯한 편한 표현으로 허락한다.|Invites someone to go ahead. A flat tone can sound sarcastic.|흔쾌히 ‘얼마든지’라고 해요. 퉁명스럽게 말하면 ‘그러시든가’처럼 들려요.
by all means|A visitor asks to take notes. Give emphatic permission in a slightly formal register.|방문객이 필기를 해도 되는지 묻는다. 조금 격식 있게 흔쾌히 허락한다.|A readily affirmative response, often slightly formal.|정중하면서도 적극적으로 ‘물론 그러셔도 됩니다’라고 해요.
after you|At a narrow doorway, politely invite the other person to go first.|좁은 출입구에서 상대가 먼저 지나가도록 양보한다.|Politely lets someone take the first turn.|순서를 양보하며 ‘먼저 하세요’라고 말해요.
`;
const targets = new Set(rows.trim().split("\n").map(line=>line.split("|")[0]));
const entries = new Map(questions.filter(q=>targets.has(q.term)).map(q=>[q.term,q]));
export const trios = rows.trim().split("\n\n").map(block=>block.split("\n").map(line=>{
  const [term,scene,ko,note,why] = line.split("|");
  const id = entries.get(term)?.id;
  if (!id) throw Error("Missing comparison term " + term);
  return {id,term,scene,ko,note,why};
}));
export const trioFor = new Map(trios.flatMap(group=>group.map(row=>[row.id,group])));
export function nuanceQuestion(q) {
  const group = trioFor.get(q.id);
  const row = group.find(r=>r.id===q.id);
  const choices = [row,...group.filter(r=>r!==row)];
  return {...q,form:"nuance",scene:row.scene,ask:"Which choice best fits the intended meaning?",note:row.note,options:choices.map(r=>r.term),
    ko:{...q.ko,scene:row.ko,ask:"이 상황에서 의도한 뜻에 가장 잘 맞는 표현은 무엇인가요?",note:row.why,options:[]}};
}
