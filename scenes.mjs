import scripts from "./dialogues.mjs?v=22";

export const stories = scripts;
export const storyById = new Map(stories.map(story => [story.id,story]));
export const turns = new Map();
for (const story of stories) {
  turns.set(story.id + "-open",{...story.first,setup:story.setup});
  story.paths.forEach((path,p) => path.turns.forEach((turn,i) => turns.set(story.id + "-" + p + "-" + i,{...turn,setup:story.setup})));
}

// Rotate the task as well as the word so that a learner can demonstrate transfer.
export const situations = [
  ["Tell a friend about something that happened recently.","친구에게 최근에 있었던 일을 이야기해 보세요."],
  ["Give someone advice about a decision.","결정을 앞둔 사람에게 조언해 보세요."],
  ["Explain a change of plans to someone you know.","아는 사람에게 계획이 바뀐 이유를 설명해 보세요."],
  ["Describe someone or something that surprised you.","뜻밖이었던 사람이나 일을 묘사해 보세요."],
  ["Tell a short story about a day out.","밖에서 하루를 보낸 이야기를 짧게 해 보세요."],
  ["Share an opinion and give a reason.","의견을 말하고 이유를 덧붙여 보세요."],
  ["Imagine a misunderstanding and clear it up.","오해가 생겼다고 가정하고 풀어 보세요."]
];
export const contextKey = item => item.turn || (Number.isInteger(item.personal) ? "personal-" + item.personal : "sample-" + (item.sample ?? 0));

export function speakingPrompt(q,item) {
  const turn = turns.get(item.turn);
  if (turn) {
    const [partner,partnerKo] = turn.partner, [reply,replyKo] = turn.reply;
    return {...q,dialogue:{partner,partnerKo,reply,replyKo},goal:turn.goal,setup:turn.setup,tip:turn.tip,turn:item.turn};
  }
  if (item.spontaneous) return {...q,goal:["Reply naturally. Try to use the expression suggested below.","자연스럽게 대답해 보세요. 아래 뜻에 맞는 표현을 떠올려 보세요."]};
  if (situations[item.personal]) return {...q,personal:true,goal:situations[item.personal]};
  return q;
}
