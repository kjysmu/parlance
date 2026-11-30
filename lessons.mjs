// The first option is the teaching answer. The study engine shuffles options for display.
export const modes = {
  vocabulary: { title: "Vocabulary", focus: "Word choice", description: "Tell near-synonyms apart and choose the word that fits.", icon: "cards" },
  expressions: { title: "Expressions", focus: "Idioms & collocations", description: "Get a feel for the phrases people reach for in daily life.", icon: "quotes" },
  conversation: { title: "Conversation", focus: "Tone & intent", description: "Read the subtext and decide what to say next.", icon: "chat" }
};

export const themes = [
  { id: "room", title: "Reading the room", description: "Catch the hesitation behind a polite reply and pick up on what goes unsaid." },
  { id: "plans", title: "A change of plans", description: "Soften a cancellation, suggest another time, and leave an invitation open." },
  { id: "repair", title: "Clearing the air", description: "Untangle a misunderstanding and find the words to put things right." },
  { id: "favor", title: "Asking a favor", description: "Ask for a hand, set a limit, and give someone a graceful way to say no." },
  { id: "catchup", title: "Catching up", description: "Reconnect with an old friend and follow the cues in a conversation after time apart." },
  { id: "compromise", title: "Finding middle ground", description: "Weigh a trade-off and find a compromise that everyone can live with." }
];

const bank = [];
function add(theme, mode, entries) {
  for (const [id, entry] of Object.entries(entries)) bank.push({ id, theme, mode, ...entry });
}

add("room", "vocabulary", {
  "qualified-endorsement": {
    term: "a qualified endorsement", meaning: "An expression of support that comes with limits or reservations.", example: "Her review was a qualified endorsement. She loved the food and had doubts about the service.",
    scene: "A friend asks whether you recommend a café. You say, “Absolutely for a quiet lunch. For a big dinner, I’d look elsewhere.” You’re certain of both judgments.",
    ask: "What kind of endorsement have you given?", options: ["Qualified", "Grudging", "Provisional", "Tacit"],
    note: "Qualified limits the scope of your praise. Grudging would suggest reluctance to give it, provisional would leave the verdict open to revision, and tacit would leave it unspoken."
  },
  guarded: {
    term: "guarded", meaning: "Careful about how much you reveal.", example: "She was friendly but guarded when I asked about the move.",
    scene: "Nina answers every question politely. She chooses each word carefully and gives away very little about how she feels.",
    ask: "Which word most precisely describes her manner?", options: ["Guarded", "Indifferent", "Curt", "Distracted"],
    note: "A guarded person controls what they reveal. Nina’s careful replies suggest restraint. A curt reply would sound noticeably short or abrupt."
  },
  pointed: {
    term: "a pointed remark", meaning: "A comment that carries a deliberate, often critical message.", example: "His pointed remark about punctuality was clearly meant for me.",
    scene: "As the last guest arrives forty minutes late, the host looks straight at him and says, “Some people have a very flexible idea of seven o’clock.”",
    ask: "How would you describe the host’s remark?", options: ["Pointed", "Offhand", "Candid", "Cryptic"],
    note: "A pointed remark has a target. The host’s glance makes the criticism deliberate, even though he never names the guest. An offhand remark would sound casual or unplanned."
  },
  noncommittal: {
    term: "noncommittal", meaning: "Giving no firm indication of agreement, refusal, or intent.", example: "His ‘we’ll see’ was deliberately noncommittal.",
    scene: "You suggest making the dinner a monthly event. Pat smiles and says, “It’s an idea,” without indicating whether she likes it.",
    ask: "Which description stays closest to what Pat actually said?", options: ["Noncommittal", "Reluctant", "Receptive", "Resigned"],
    note: "Noncommittal describes the absence of a clear position. Reluctant would imply that Pat has reservations, which her words alone don’t establish."
  }
});

add("room", "expressions", {
  "faint-praise": {
    term: "damn with faint praise", meaning: "Imply a poor opinion by praising only something minor.", example: "Asked about the play, he said the seats were comfortable. Talk about damning it with faint praise.",
    scene: "You ask whether a friend enjoyed a singer’s performance. After a long pause she says, “Well, his suit was very nicely pressed.” That’s all the praise she offers.",
    ask: "What is the effect of her answer?", options: ["She damns the performance with faint praise.", "She gives the singer the benefit of the doubt.", "She takes the performance at face value.", "She gives an unreserved compliment."],
    note: "Praising a detail unrelated to the performance invites you to notice the praise she is withholding. The implication comes from the mismatch between the question and her answer."
  },
  "read-room": {
    term: "read the room", meaning: "Notice a group’s mood and adjust what you say or do.", example: "I was going to make a joke, but I read the room and held off.",
    scene: "Leo is about to tell a loud joke. He notices everyone speaking quietly after some difficult news and changes tack.",
    ask: "Which expression captures what Leo did?", options: ["He read the room.", "He broke the ice.", "He cleared the air.", "He took the floor."],
    note: "Reading the room means responding to social cues. Breaking the ice would mean doing something to help people feel more relaxed with one another."
  },
  "take-at-face-value": {
    term: "take something at face value", meaning: "Accept what is said as it appears, without looking for another meaning.", example: "I took her offer at face value and said yes.",
    scene: "A friend says she’s fine. You accept that answer exactly as she gives it, though someone else suspects she’s upset.",
    ask: "Which phrase describes your interpretation?", options: ["You took her words at face value.", "You took her words to heart.", "You read between the lines.", "You gave her your word."],
    note: "At face value means according to the apparent meaning. Taking words to heart describes their emotional impact, while reading between the lines involves inferring something unstated."
  },
  "hit-a-nerve": {
    term: "hit a nerve", meaning: "Touch on a subject that provokes a strong emotional reaction.", example: "My question about the reunion seemed to hit a nerve.",
    scene: "You casually mention a friend’s old band. Her sudden, unusually sharp response suggests the subject is still painful.",
    ask: "How might you explain her reaction afterward?", options: ["I think I hit a nerve.", "I think I struck a deal.", "I think I got the hint.", "I think I drew a line."],
    note: "Hitting a nerve means touching a sensitive subject, often unintentionally. Getting the hint describes understanding an indirect message after it is given."
  }
});

add("room", "conversation", {
  "go-that-far": {
    term: "I wouldn’t go that far.", meaning: "Push back on the strength of a claim while leaving room for partial agreement.", example: "A good café, yes. The best in town? I wouldn’t go that far.",
    scene: "You say, “That was easily the best meal we’ve had all year.” Your friend replies, “I wouldn’t go that far.”",
    ask: "What part of your claim has your friend challenged?", options: ["The strength of the ranking.", "The fact that the meal was enjoyable.", "Your right to compare the restaurants.", "Whether the two of you ate the same meal."],
    note: "The phrase pushes back on how far you took the praise. Your friend can think the meal was excellent and still doubt that it was the best."
  },
  "sounds-like-a-lot": {
    term: "That sounds like a lot.", meaning: "Acknowledge a burden without assuming the person wants advice.", example: "Two moves in a month? That sounds like a lot. How are you holding up?",
    scene: "Over coffee, a friend describes juggling two family emergencies. She sighs, then says, “I don’t even know why I’m telling you all this.”",
    ask: "Which reply gives her space to keep talking?", options: ["That sounds like a lot. I’m glad you told me.", "I can tell you what worked for me.", "I’m sure it’ll all blow over soon.", "You’ve probably got it under control."],
    note: "Acknowledging the load and welcoming the disclosure lets her decide what to share next. Even well-meant reassurance can close the subject before she’s finished."
  },
  "leave-it-there": {
    term: "leave it there", meaning: "Bring a topic or discussion to a close.", example: "We can leave it there and talk about something else.",
    scene: "A friend gives a clipped answer about a breakup and starts asking about your weekend. You want to respect the change of subject.",
    ask: "Which response best follows their cue?", options: ["Of course, we can leave it there. My weekend was quiet.", "We can come back to the breakup after my weekend story.", "I take it you’re still pretty hurt, then?", "I’ll ask again when you’ve had time to think."],
    note: "Leave it there releases the other person from discussing it further. Promising to return to it keeps an expectation hanging over the conversation."
  },
  "hesitation": {
    term: "I get the sense…", meaning: "Frame an impression as something the other person can correct.", example: "I get the sense the timing is tricky. Have I read that right?",
    scene: "Your friend says “Sure, I suppose” when you suggest hosting eight people at her place. You want to check your impression without speaking for her.",
    ask: "Which reply leaves her room to disagree?", options: ["I get the sense you’re unsure. Am I reading that right?", "I knew you’d rather do something smaller.", "That’s settled, then. I’ll let everyone know.", "You could have just said you didn’t want to."],
    note: "I get the sense marks an interpretation as tentative. The follow-up invites correction instead of treating hesitation as proof of a particular feeling."
  }
});

add("plans", "vocabulary", {
  leeway: {
    term: "leeway", meaning: "Freedom to vary a decision within acceptable limits.", example: "We’ve got some leeway on the departure time, as long as we arrive by six.",
    scene: "The host says your arrival time can move fifteen minutes earlier or later. There is no official deadline or penalty.",
    ask: "Which word describes the freedom the host is giving you?", options: ["Leeway", "An extension", "A grace period", "A time limit"],
    note: "Leeway allows movement within a range. An extension moves an existing deadline later, and a grace period allows extra time after a deadline."
  },
  tentative: {
    term: "tentative", meaning: "Proposed for now, with confirmation still to come.", example: "Let’s put a tentative date in the calendar and confirm on Friday.",
    scene: "You’ve penciled in dinner for Thursday, but your sister needs to check her shifts before either of you books a table.",
    ask: "What kind of arrangement do you have?", options: ["Tentative", "Spontaneous", "Contingency", "Open-ended"],
    note: "A tentative arrangement already has a proposed time. An open-ended arrangement would leave the time or duration unspecified."
  },
  "short-notice": {
    term: "short notice", meaning: "Very little time between being told about something and its happening.", example: "Thanks for coming over at such short notice.",
    scene: "The caterer calls an hour before dinner to say the order is delayed. You want to describe how little warning you received.",
    ask: "Which wording captures the timing most precisely?", options: ["They gave us very little notice.", "They gave us a brief update.", "They sent us a late reminder.", "They kept the details vague."],
    note: "Little notice concerns the time available to react. A brief update concerns the length of the message, even if it arrives days ahead."
  },
  "fallback": {
    term: "a fallback", meaning: "An alternative kept ready in case the preferred plan fails.", example: "The covered market is our fallback if the picnic gets rained out.",
    scene: "You’re still committed to a picnic. You’ve also found an indoor market in case it pours.",
    ask: "Which word best describes the market in your plans?", options: ["A fallback", "A detour", "A trade-off", "A replacement"],
    note: "A fallback stays in reserve. Calling the market a replacement would suggest that you’ve already decided against the picnic."
  }
});

add("plans", "expressions", {
  "moving-target": {
    term: "a moving target", meaning: "An aim or requirement that keeps changing as you try to plan for it.", example: "With the guest list changing every day, the catering budget is a moving target.",
    scene: "You’re arranging a reunion. Each time you find a venue for the confirmed number, more people join and you have to start looking again.",
    ask: "Which phrase captures why the planning keeps unraveling?", options: ["The guest count is a moving target.", "The venue is a long shot.", "The dinner is a tight squeeze.", "The turnout is a foregone conclusion."],
    note: "A moving target keeps changing while you try to meet it. A long shot describes low odds of success, even when the target itself stays fixed."
  },
  "play-it-by-ear": {
    term: "play it by ear", meaning: "Decide what to do as the situation unfolds.", example: "Let’s meet for lunch and play the rest of the afternoon by ear.",
    scene: "Lunch is booked. You’d like to decide what happens afterward based on everyone’s energy.",
    ask: "How would you describe the afternoon plan?", options: ["Let’s play it by ear.", "Let’s call it a day.", "Let’s make a day of it.", "Let’s leave it at that."],
    note: "Play it by ear keeps future decisions open. Make a day of it already suggests spending a substantial part of the day together."
  },
  "rain-check": {
    term: "take a rain check", meaning: "Decline an invitation for now while expressing interest in another time.", example: "Could I take a rain check on lunch? I’d love to go next week.",
    scene: "A neighbor invites you to lunch today. You can’t go, but you genuinely want to accept a future invitation.",
    ask: "Which phrase keeps that door open?", options: ["Could I take a rain check?", "Could you give me a heads-up?", "Could we call it even?", "Could I keep you posted?"],
    note: "A rain check signals interest in another occasion. Suggesting a specific alternative makes that interest especially clear."
  },
  "up-in-the-air": {
    term: "up in the air", meaning: "Still unsettled or undecided.", example: "Saturday is still up in the air until we hear from the sitter.",
    scene: "No one has confirmed the venue, so you can’t tell a friend whether the party is happening.",
    ask: "Which expression describes its current status?", options: ["It’s still up in the air.", "It’s all but settled.", "It’s already off the table.", "It’s already in full swing."],
    note: "Up in the air leaves the outcome genuinely open. Off the table would rule the plan out entirely."
  }
});

add("plans", "conversation", {
  "hold-you-to-it": {
    term: "I’ll hold you to that.", meaning: "Signal that you expect someone to follow through on what they just promised.", example: "Next coffee’s on you? I’ll hold you to that!",
    scene: "After canceling lunch, Jo says, “Next time, dessert is on me.” You smile and reply, “I’ll hold you to that.”",
    ask: "What are you doing with that reply?", options: ["Playfully treating the offer as a promise.", "Reserving the right to decline dessert.", "Letting Jo off the hook for the offer.", "Asking Jo to choose a date immediately."],
    note: "Hold you to that picks up the specific promise just made. With a smile it can sound warmly teasing. In a serious tone the same words can insist on accountability."
  },
  "firm-up": {
    term: "firm up the details", meaning: "Turn a provisional arrangement into a definite one.", example: "Can we firm up the details once the train times are out?",
    scene: "A friend needs to buy train tickets. You’re free Saturday but don’t yet know which station you’ll be near. You can find out by noon.",
    ask: "Which answer is most useful for booking?", options: ["Saturday works. Can we firm up the station by noon?", "Saturday should be fine. We’ll see where we end up.", "I’d rather keep the whole weekend open.", "I’m sure either station would work for somebody."],
    note: "Confirming the day and giving a deadline separates what is settled from what is pending. That gives your friend something concrete to plan around."
  },
  "something-came-up": {
    term: "something’s come up", meaning: "An unexpected matter now needs your attention.", example: "Something’s come up at home. Could we move our call to Friday?",
    scene: "A private family matter means you need to cancel dinner tonight. You want to be considerate while keeping the reason private.",
    ask: "Which message best serves both aims?", options: ["I’m sorry for the short notice. Something’s come up. Would Thursday work?", "I won’t be there. The reason is private.", "Tonight isn’t ideal. Let’s keep our options open.", "I might be a little late. Go ahead without me."],
    note: "Something’s come up conveys a real change without disclosing its details. Acknowledging the late notice and offering another date helps repair the inconvenience."
  },
  "hold-off": {
    term: "hold off on something", meaning: "Delay an action until a more suitable time.", example: "Can you hold off on booking until I hear back?",
    scene: "A friend is about to buy nonrefundable tickets. You expect a work schedule in an hour and want them to wait, while keeping the outing alive.",
    ask: "Which wording communicates a temporary pause?", options: ["Could you hold off on booking until I hear back?", "Could you count me out when you book?", "Could you call the whole thing off?", "Could you go ahead and pencil me in for a ticket?"],
    note: "Hold off pauses the action that creates a commitment. Count me out removes you from the plan altogether."
  }
});

add("repair", "vocabulary", {
  conciliatory: {
    term: "conciliatory", meaning: "Intended to ease hostility and make agreement easier.", example: "Offering to meet on neutral ground was a conciliatory gesture.",
    scene: "Two neighbors disagree about a fence. One offers to talk over tea, while maintaining that her measurements are correct.",
    ask: "Which adjective describes the gesture without assuming an admission of fault?", options: ["Conciliatory", "Contrite", "Deferential", "Equivocal"],
    note: "Conciliatory describes an attempt to improve the relationship. Contrite would add remorse, and deferential would suggest yielding to the other person’s authority."
  },
  dismissive: {
    term: "dismissive", meaning: "Treating a concern or idea as unworthy of serious attention.", example: "Calling the problem ‘a little hiccup’ sounded dismissive.",
    scene: "You raise a recurring problem with a housemate. Without listening to the details, he waves it away as “nothing worth making a fuss about.”",
    ask: "Which word best captures his response?", options: ["Dismissive", "Skeptical", "Reserved", "Impartial"],
    note: "A dismissive response brushes the issue aside. A skeptical person might question the evidence while still giving the concern a hearing."
  },
  oversight: {
    term: "an oversight", meaning: "An unintentional omission or failure to notice something.", example: "Leaving your name off the invitation was an oversight.",
    scene: "You forgot to add one person to a group invitation while copying names. You want to acknowledge the omission accurately.",
    ask: "Which noun fits what happened?", options: ["An oversight", "A slight", "A concession", "A reversal"],
    note: "An oversight names the accidental omission. A slight focuses on the disrespect someone may feel, regardless of what you intended."
  },
  defensive: {
    term: "defensive", meaning: "Reacting as though you are being attacked or blamed.", example: "I got defensive and started explaining before she finished.",
    scene: "When asked where the spare key is, Dan immediately lists all the times other people have misplaced it. No one has accused him.",
    ask: "How does Dan’s reaction come across?", options: ["Defensive", "Assertive", "Detached", "Discreet"],
    note: "Dan seems to hear blame in a neutral question. Assertiveness would involve stating his position clearly, without the same impulse to fend off an accusation."
  }
});

add("repair", "expressions", {
  "take-on-board": {
    term: "take something on board", meaning: "Give a suggestion or criticism serious consideration.", example: "I hear what you’re saying about the noise. I’ll take that on board.",
    scene: "A neighbor listens to your suggestion about quiet hours and says, “I’ll take that on board.” There is no further promise.",
    ask: "What can you reasonably say the neighbor has agreed to do?", options: ["Consider the suggestion seriously.", "Put the suggestion into effect.", "Accept responsibility for every disturbance.", "Raise the issue on your behalf."],
    note: "Take it on board acknowledges the point and undertakes to consider it. You would need a more explicit answer before treating new quiet hours as agreed."
  },
  "crossed-wires": {
    term: "get our wires crossed", meaning: "Misunderstand each other, often about practical details.", example: "I thought you were bringing dessert. We must have got our wires crossed.",
    scene: "You waited at the north entrance while a friend waited at the south one. Each of you sincerely thought the other had agreed.",
    ask: "Which expression explains the mix-up without assigning blame?", options: ["We got our wires crossed.", "We got off on the wrong foot.", "We crossed a line.", "We drew a blank."],
    note: "Crossed wires describes a breakdown in communication. Getting off on the wrong foot describes an awkward start to a relationship or activity."
  },
  "clear-the-air": {
    term: "clear the air", meaning: "Discuss tension openly so it stops affecting a relationship.", example: "Things have been awkward since Sunday. Could we clear the air?",
    scene: "A disagreement is over, but dinner together still feels strained. You want to talk openly about the lingering tension.",
    ask: "What are you hoping to do?", options: ["Clear the air", "Test the waters", "Change the subject", "Let off steam"],
    note: "Clearing the air aims to resolve tension between people. Letting off steam primarily gives one person a way to release frustration."
  },
  "rubbed-wrong-way": {
    term: "rub someone the wrong way", meaning: "Irritate someone through your manner or something you say.", example: "The joke rubbed me the wrong way, even though I know he meant well.",
    scene: "A friend’s teasing bothered you. You want to describe your reaction without claiming that they intended to hurt you.",
    ask: "Which wording stays with how it felt?", options: ["That joke rubbed me the wrong way.", "That joke was a deliberate dig at me.", "You were trying to put me in my place.", "You knew exactly how that would land."],
    note: "Rubbed me the wrong way describes the effect on you. The other descriptions make stronger claims about the speaker’s intention."
  }
});

add("repair", "conversation", {
  "see-how-that-sounded": {
    term: "I can see how that sounded.", meaning: "Recognize the impression your words created.", example: "I can see how that sounded. I was surprised by the news and chose my words badly.",
    scene: "A friend thought your comment about her promotion was sarcastic. You meant it sincerely, and now understand why the wording stung.",
    ask: "Which opening acknowledges her interpretation while preserving your actual intent?", options: ["I can see how that sounded. I really am pleased for you.", "I can see that you’re sensitive about the promotion.", "I take it back. I shouldn’t have congratulated you.", "I was being sincere, so I think we can move on."],
    note: "Recognizing how the comment sounded validates her reading. You can then clarify your intention without assigning the misunderstanding to a flaw in her."
  },
  "came-out-wrong": {
    term: "That came out wrong.", meaning: "Signal that your words conveyed something different from what you meant.", example: "That came out wrong. I meant the timing was tricky, not that you shouldn’t come.",
    scene: "You tell a guest, “I wasn’t expecting you to stay.” Their face falls. You meant that you would have made up the spare bed.",
    ask: "Which reply best repairs the implication?", options: ["That came out wrong. I’d have got the spare room ready if I’d known.", "You took that the wrong way. I’m usually happy to have guests.", "I think we can agree that staying over was unexpected.", "Anyway, the spare room is down the hall."],
    note: "That came out wrong takes responsibility for the wording. Explaining the spare room then supplies the meaning that your first sentence left out."
  },
  "should-have-checked": {
    term: "I should have checked.", meaning: "Acknowledge a specific step you could have taken to prevent a mistake.", example: "I should have checked before I passed your number on.",
    scene: "You gave someone a friend’s phone number without asking. Your friend tells you she would have preferred to choose for herself.",
    ask: "Which response takes responsibility most directly?", options: ["I should have checked with you first. I’ll ask next time.", "I’d have been happy for you to share mine.", "I’m sorry you have such strong feelings about it.", "I thought you two would get along, though."],
    note: "Naming the action and offering a specific change addresses her concern. Explaining your good intentions leaves the question of permission unanswered."
  },
  "walk-me-through": {
    term: "walk me through it", meaning: "Explain how something happened or works, one step at a time.", example: "Could you walk me through what happened after I left?",
    scene: "You’ve heard two accounts of a mix-up. Before drawing a conclusion, you want a housemate’s firsthand sequence of events.",
    ask: "Which question invites that account most neutrally?", options: ["Could you walk me through what happened from your end?", "Why didn’t you mention that earlier?", "So you agree the handover went wrong?", "What made you think that would work?"],
    note: "Walk me through asks for a sequence and gives the speaker control of their account. The other questions smuggle in an assumption about fault or agreement."
  }
});

add("favor", "vocabulary", {
  presumptuous: {
    term: "presumptuous", meaning: "Taking a liberty by acting as though another person’s consent or welcome is assured.", example: "It was presumptuous of me to invite someone else to your dinner.",
    scene: "Before asking his housemate, Sam tells a visitor she can use the housemate’s room. The problem is the permission Sam has assumed.",
    ask: "Which adjective pinpoints that assumption?", options: ["Presumptuous", "Intrusive", "Overfamiliar", "Impulsive"],
    note: "Presumptuous identifies a liberty someone takes without first establishing their right to do so. Impulsive describes how quickly they acted and leaves the permission issue open."
  },
  imposition: {
    term: "an imposition", meaning: "A demand on someone’s time or effort that may be unwelcome.", example: "Would it be an imposition to ask for a lift that early?",
    scene: "Asking for a ride would add forty minutes to your neighbor’s trip. You’re concerned about the burden your request places on her.",
    ask: "Which noun names that burden?", options: ["An imposition", "An obligation", "An incentive", "A commitment"],
    note: "An imposition is a burden you place on someone. An obligation is a duty they already have or feel bound to fulfill."
  },
  accommodate: {
    term: "accommodate", meaning: "Adjust an arrangement to make room for someone’s needs.", example: "We moved dinner back an hour to accommodate her shift.",
    scene: "Your dinner group changes its usual time so a friend who works late can attend. Everyone still wants the same dinner.",
    ask: "Which verb best describes the group’s adjustment?", options: ["Accommodate her schedule", "Overlook her schedule", "Anticipate her schedule", "Endorse her schedule"],
    note: "Accommodate means adapting to a need. Anticipating the schedule means predicting it and does not itself imply making a change."
  },
  discretionary: {
    term: "at someone’s discretion", meaning: "Left to that person’s judgment or choice.", example: "A late checkout is at the manager’s discretion.",
    scene: "A hotel’s standard checkout is eleven. The manager can choose to allow a later departure after considering the day’s bookings.",
    ask: "How is the exception best described?", options: ["At the manager’s discretion", "At the manager’s expense", "At the manager’s insistence", "At the manager’s disposal"],
    note: "At someone’s discretion gives them the decision. At someone’s disposal describes a resource available for them to use."
  }
});

add("favor", "expressions", {
  "call-in-favor": {
    term: "call in a favor", meaning: "Ask for help by drawing on goodwill or an earlier favor.", example: "I helped Ben move last month. I might call in a favor when my sofa arrives.",
    scene: "After you helped a neighbor move, she said, “I owe you one.” Now you ask whether she could give you a lift to collect a parcel.",
    ask: "From your perspective, which phrase describes the request?", options: ["I’m calling in a favor.", "I’m returning the favor.", "I’m paying it forward.", "I’m putting in a good word."],
    note: "Calling in a favor draws on goodwill to ask for help. Returning the favor would put you on the giving side of repayment. Paying it forward usually benefits a third person."
  },
  "put-on-the-spot": {
    term: "put someone on the spot", meaning: "Pressure someone to answer or act in an uncomfortable moment.", example: "I didn’t want to put her on the spot in front of everyone.",
    scene: "At a party, someone asks a friend to lend them money in front of the whole group. Your friend suddenly feels obliged to answer.",
    ask: "Which expression describes the pressure?", options: ["They put her on the spot.", "They kept her in the loop.", "They took her up on it.", "They let her off the hook."],
    note: "Putting someone on the spot creates pressure for an immediate response. Letting someone off the hook releases them from an obligation."
  },
  "stretching-it": {
    term: "That’s a bit of a stretch.", meaning: "That pushes what is reasonable or feasible, given the circumstances.", example: "I can cover Friday, but the whole weekend is a bit of a stretch.",
    scene: "You can water a neighbor’s plants once. Doing it twice a day for a month would be difficult to manage.",
    ask: "Which phrase signals that the larger request exceeds your capacity?", options: ["Twice a day might be a bit of a stretch.", "Twice a day would be a close call.", "Twice a day could be a nice touch.", "Twice a day would be a safe bet."],
    note: "A bit of a stretch signals a practical limit while softening the refusal. A close call usually describes a narrow escape or a decision between closely matched options."
  },
  "take-up-on": {
    term: "take someone up on an offer", meaning: "Accept help or an invitation that someone has already offered.", example: "If the lift is still on offer, I’d love to take you up on it.",
    scene: "Last week a neighbor offered to lend you a ladder. Today you want to accept.",
    ask: "Which sentence accepts the earlier offer?", options: ["Could I take you up on the ladder offer?", "Could I get back to you about the ladder?", "Could we leave the ladder offer on the table?", "Could we hold off on the ladder for now?"],
    note: "Take you up on it means accept your existing offer. The phrase recognizes that your neighbor has already opened the door to the request."
  }
});

add("favor", "conversation", {
  "want-to-impose": {
    term: "I wouldn’t want to impose.", meaning: "Express concern that accepting an offer might burden the person making it.", example: "A lift would be lovely, but I wouldn’t want to impose.",
    scene: "You offer a guest a lift. She says, “That’s kind. I wouldn’t want to impose.” You have plenty of time and want her to choose.",
    ask: "Which reply answers her concern and leaves the decision with her?", options: ["It’s genuinely no trouble. Would a lift help?", "All right, I’ll take that as a no.", "Great, I’ll tell everyone you’re coming with me.", "You can always return the favor later."],
    note: "Her words raise the possible inconvenience. They can serve as a soft refusal or as hesitation before accepting. Reassurance followed by a question accommodates either reading."
  },
  "no-worries-if": {
    term: "No worries if that doesn’t work.", meaning: "Make a refusal easier by explicitly allowing for it.", example: "Could you give me a lift? No worries if that doesn’t work.",
    scene: "You’d appreciate a lift to a party but can easily take the train. You want the other person to feel free to decline.",
    ask: "Which ending makes that freedom most believable?", options: ["No worries if that doesn’t work. The train’s easy for me.", "I’d hate to be the only one arriving by train.", "You’re going that way anyway, aren’t you?", "Let me know if you really can’t manage it."],
    note: "Mentioning a workable alternative lowers the cost of saying no. Asking whether someone really can’t manage it invites them to justify a refusal."
  },
  "can-do-instead": {
    term: "What I can do is…", meaning: "Offer a specific, manageable alternative after setting a limit.", example: "I can’t help on moving day. What I can do is pack boxes on Friday.",
    scene: "A friend asks you to help move furniture all Saturday. You’re unavailable then, but you can help pack the evening before.",
    ask: "Which reply leaves the clearest agreement?", options: ["Saturday won’t work for me. What I can do is help pack on Friday.", "Saturday might be tricky. I’m better at packing anyway.", "I’ll see what I can do about the whole move.", "I wish you’d mentioned Friday as an option."],
    note: "A clear limit followed by a concrete offer prevents the friend from counting on help you cannot give."
  },
  "give-me-until": {
    term: "Can I get back to you by…?", meaning: "Ask for time while setting a clear point for a reply.", example: "Can I get back to you by six, once I’ve checked the bus times?",
    scene: "A neighbor needs an answer tonight about a dog-sitting favor. You need to check with your partner before committing.",
    ask: "Which response acknowledges both people’s timing?", options: ["Can I get back to you by seven? I’ll have checked by then.", "I’ll keep it in mind and let you know sometime.", "Assume I can unless you hear otherwise.", "I don’t want to promise, so maybe ask again later."],
    note: "Offering a reply time turns uncertainty into a usable arrangement and leaves the neighbor time to find someone else."
  }
});

add("catchup", "vocabulary", {
  forthcoming: {
    term: "forthcoming", meaning: "Ready and willing to share information.", example: "He was perfectly polite, though he wasn’t very forthcoming about the new job.",
    scene: "An old friend answers every question truthfully, but only in a few words. You mean that he volunteered very little.",
    ask: "Which description focuses on his willingness to share?", options: ["He wasn’t very forthcoming.", "He wasn’t entirely candid.", "He wasn’t particularly articulate.", "He wasn’t fully informed."],
    note: "Forthcoming concerns how readily someone gives information. Doubting his candor would question his openness or honesty, which goes beyond the shortness of his answers."
  },
  nostalgic: {
    term: "wistful", meaning: "Showing a gentle sadness or longing for something out of reach.", example: "He sounded wistful when he talked about their old Sunday lunches.",
    scene: "Remembering her old neighborhood, Jules smiles but says quietly, “I wish we could have one more of those evenings.”",
    ask: "Which word captures both the warmth and the longing?", options: ["Wistful", "Resentful", "Reflective", "Contented"],
    note: "Wistful adds an element of longing to the reflection. Reflective alone tells us she is thinking deeply, without specifying the feeling."
  },
  candid: {
    term: "candid", meaning: "Open and honest about what you think or have experienced.", example: "She gave me a candid account of how lonely the move had been.",
    scene: "Asked about his new city, Amir openly describes both the good parts and his recent loneliness. He speaks gently.",
    ask: "Which word emphasizes honesty without implying harshness?", options: ["Candid", "Blunt", "Tactless", "Brusque"],
    note: "Candid highlights openness. Blunt also suggests directness, but it can imply that the speaker pays little attention to softening the delivery."
  },
  drifted: {
    term: "drift apart", meaning: "Gradually become less close without a particular falling-out.", example: "We drifted apart after we moved to different cities.",
    scene: "Two former flatmates still like each other. Over several years, messages simply became less frequent.",
    ask: "Which description adds the fewest assumptions?", options: ["They drifted apart.", "They fell out.", "They cut ties.", "They avoided each other."],
    note: "Drift apart describes gradual distance. Fall out implies a disagreement, and cut ties suggests a deliberate break."
  }
});

add("catchup", "expressions", {
  "funny-you-should": {
    term: "Funny you should mention that.", meaning: "Introduce a coincidence or a relevant connection to what was just said.", example: "Funny you should mention Mara. I bumped into her yesterday.",
    scene: "A friend brings up a former neighbor. By coincidence, you saw that neighbor on the train this morning.",
    ask: "Which opener sets up the coincidence most naturally?", options: ["Funny you should mention her.", "Speaking on her behalf…", "That’s one way of putting it.", "On second thought…"],
    note: "Funny here signals an unexpected connection. The expression makes the timing of your friend’s remark relevant even when nothing amusing has happened."
  },
  "pick-up": {
    term: "pick up where we left off", meaning: "Resume a connection or activity from the point where it paused.", example: "After ten minutes together, it felt like we’d picked up where we left off.",
    scene: "After a year apart, two friends quickly return to the easy rhythm of their old conversations.",
    ask: "Which expression best captures that sense of continuity?", options: ["They picked up where they left off.", "They started from scratch.", "They let bygones be bygones.", "They got ahead of themselves."],
    note: "Pick up where we left off treats the gap as a pause. Let bygones be bygones would suggest that a past disagreement needed forgiving."
  },
  "fill-me-in": {
    term: "fill me in", meaning: "Tell me the details I’ve missed.", example: "I missed the reunion. Fill me in when you have a minute.",
    scene: "You couldn’t attend your old neighbors’ dinner. You want a friend to tell you what happened.",
    ask: "Which request naturally asks for the missing details?", options: ["Could you fill me in?", "Could you put in a word for me?", "Could you bring me along?", "Could you talk me into it?"],
    note: "Fill me in asks for information that would bring you up to date. Talk me into it asks for persuasion."
  },
  "out-of-the-loop": {
    term: "out of the loop", meaning: "Without the information or updates that other people share.", example: "I’ve been out of the loop since I left the choir. Who’s conducting now?",
    scene: "You’ve been away for six months and don’t know the group’s news. No one has excluded you socially.",
    ask: "Which description focuses on the information gap?", options: ["I’ve been out of the loop.", "I’ve been given the cold shoulder.", "I’ve been left in the lurch.", "I’ve been at loose ends."],
    note: "Out of the loop concerns access to updates. Given the cold shoulder would suggest a deliberately unfriendly reception."
  }
});

add("catchup", "conversation", {
  "pan-out": {
    term: "How did that pan out?", meaning: "Ask what eventually happened, without assuming a particular outcome.", example: "You were considering a flat swap last spring. How did that pan out?",
    scene: "Months ago, a friend was considering a flat swap. You don’t know whether it happened and want to ask about the outcome.",
    ask: "Which question leaves open whether the swap ever took place?", options: ["How did that pan out in the end?", "How are you settling into the new flat?", "What made you call the swap off?", "Was it worth all the hassle of moving?"],
    note: "Pan out asks how events unfolded. The other questions quietly assume a move or a cancellation before the friend has supplied that information."
  },
  "how-finding": {
    term: "How are you finding…?", meaning: "Ask for someone’s experience or impression of something new.", example: "How are you finding the new neighborhood now that you’ve settled in?",
    scene: "A former colleague has moved to the country. You’re curious about her experience and don’t want to assume it has been wonderful or difficult.",
    ask: "Which opener leaves the direction of her answer most open?", options: ["How are you finding life out there?", "You must love the peace and quiet, right?", "Has the isolation started to get to you?", "I imagine you don’t miss the city at all?"],
    note: "How are you finding asks for an evaluation without building one into the question. She can answer positively, negatively, or somewhere in between."
  },
  "no-pressure-talk": {
    term: "Only if you feel like talking about it.", meaning: "Let someone decide whether to share a personal detail.", example: "How have things been at home? Only if you feel like talking about it.",
    scene: "A friend briefly mentions a difficult year at home, then pauses. You want to show interest without pressing for details.",
    ask: "Which response makes disclosure optional?", options: ["I’m here to listen, only if you feel like talking about it.", "You can trust me, so what exactly happened?", "You’ll feel better once you tell me the whole story.", "I suppose you’d rather keep that to yourself."],
    note: "Making the invitation optional gives the friend control. Saying that sharing will make them feel better puts pressure on them to continue."
  },
  "hold-that-thought": {
    term: "hold that thought", meaning: "Pause a conversation briefly with the intention of returning to it.", example: "Hold that thought while I answer the door. I want to hear the rest.",
    scene: "Halfway through a friend’s story, your doorbell rings. You really do want to hear what happened next.",
    ask: "Which interruption signals you’ll return to the same point?", options: ["Hold that thought. I want to hear the rest when I’m back.", "Let’s leave it at that. Someone’s at the door.", "Anyway, I’d better get the door.", "Can we take a rain check on catching up?"],
    note: "Hold that thought asks the speaker to pause midstream. Leave it at that is more likely to close the subject."
  }
});

add("compromise", "vocabulary", {
  proviso: {
    term: "a proviso", meaning: "A specific condition attached to an agreement.", example: "I’ll swap shifts on the proviso that I get the following Friday off.",
    scene: "Mina agrees to lend her car provided it is back by eight. Eight o’clock is a requirement she has attached to the loan.",
    ask: "What is the most precise noun for that requirement?", options: ["A proviso", "A reservation", "A concession", "An assumption"],
    note: "A proviso is an explicit condition. A reservation is a doubt or concern that can exist without becoming a condition of the agreement."
  },
  concession: {
    term: "a concession", meaning: "Something you yield or agree to while negotiating.", example: "Agreeing to an earlier start was my one concession.",
    scene: "You’d prefer to leave at ten, but you agree to nine in order to reach an agreement with your travel companion.",
    ask: "What is your agreement to nine?", options: ["A concession", "A condition", "A reservation", "An incentive"],
    note: "A concession is something you give up or yield. A condition is something you require before you agree."
  },
  workable: {
    term: "workable", meaning: "Capable of succeeding in practice, even if imperfect.", example: "It isn’t my first choice, but taking two cars is workable.",
    scene: "The new carpool plan is inelegant, but everyone can get to work on time with the cars and drivers available.",
    ask: "Which word judges feasibility without promising convenience?", options: ["Workable", "Effortless", "Optimal", "Appealing"],
    note: "Workable makes a modest claim about feasibility. Optimal would claim it is the best option, which the facts do not establish."
  },
  sticking: {
    term: "a sticking point", meaning: "A particular issue that is holding up an agreement.", example: "We agree about the venue. The deposit is the only sticking point.",
    scene: "Everyone wants the same holiday cottage and dates, but nobody can agree on how to divide the deposit.",
    ask: "What is the deposit question in this discussion?", options: ["A sticking point", "A turning point", "A talking point", "A starting point"],
    note: "A sticking point obstructs agreement. A talking point is simply a subject or argument to raise and need not be contentious."
  }
});

add("compromise", "expressions", {
  "sake-of-argument": {
    term: "for the sake of argument", meaning: "Treat an idea as true temporarily to explore what would follow.", example: "For the sake of argument, say the flat is affordable. Would we actually enjoy the commute?",
    scene: "Two friends dispute whether a cottage fits their budget. One wants to set that dispute aside briefly to assess the remote location.",
    ask: "Which opener signals a temporary assumption?", options: ["For the sake of argument, let’s say we can afford it.", "By all accounts, we can afford it.", "On balance, I think we can afford it.", "For the record, we can afford it."],
    note: "For the sake of argument lets you explore a premise without committing to it. On balance presents a considered verdict, and by all accounts appeals to what others report."
  },
  "meet-halfway": {
    term: "meet someone halfway", meaning: "Make a concession in return for one from the other person.", example: "You want six nights and I want two. Could we meet halfway at four?",
    scene: "You prefer a four-hour hike. Your friend wants an hour. Both of you agree to a shorter trail that takes two and a half hours.",
    ask: "Which phrase captures the mutual adjustment?", options: ["We met each other halfway.", "We went our separate ways.", "We passed the buck.", "We stuck to our guns."],
    note: "Meet halfway emphasizes that both sides moved. The compromise does not always have to fall at the exact numerical midpoint."
  },
  "on-the-fence": {
    term: "on the fence", meaning: "Undecided between positions or options.", example: "I’m still on the fence about renewing the gym membership.",
    scene: "You see real merits in both flats and haven’t chosen one. Your hesitation is about the decision, rather than your ability to pay.",
    ask: "Which expression describes your position?", options: ["I’m on the fence.", "I’m on board.", "I’m on thin ice.", "I’m on the back foot."],
    note: "On the fence signals an unsettled choice. On the back foot describes being in a defensive or disadvantaged position."
  },
  "give-and-take": {
    term: "give and take", meaning: "Mutual flexibility that lets people with different preferences reach agreement.", example: "Sharing a kitchen takes a little give and take.",
    scene: "Two flatmates rotate the early shower and share the quieter desk on different days. Both adjust repeatedly.",
    ask: "Which phrase highlights their willingness to accommodate each other?", options: ["There’s give and take.", "They keep a running tally.", "They take it in stride.", "They’ve agreed to disagree."],
    note: "Give and take describes ongoing mutual flexibility. It can apply to a pattern of small adjustments as well as a single negotiation."
  }
});

add("compromise", "conversation", {
  "stretch-to": {
    term: "I could stretch to…", meaning: "Name an amount or commitment you could just about manage.", example: "I could stretch to eighty if delivery is included.",
    scene: "Looking at a secondhand table, your flatmate says, “I could stretch to eighty if they deliver.”",
    ask: "Which message to the seller would preserve both parts of that offer?", options: ["Eighty would be our upper limit with delivery included.", "Our starting offer is eighty, and we can pay for delivery.", "We can do eighty either way, though delivery would help.", "We’d prefer to spend eighty before discussing delivery."],
    note: "Stretch to frames eighty as the edge of what is manageable. The if-clause makes delivery a condition attached to that amount."
  },
  "could-live-with": {
    term: "I could live with that.", meaning: "Accept an option as tolerable while signaling limited enthusiasm.", example: "Friday wouldn’t be my first pick, but I could live with that.",
    scene: "After discussing dates, a friend says, “Friday? I could live with that.” Her tone is calm.",
    ask: "What is the safest reading of her reply?", options: ["She accepts Friday, though it may not be her preference.", "She expects you to choose another date.", "Friday is the only date she can manage.", "She is especially enthusiastic about Friday."],
    note: "Could live with that usually marks an acceptable compromise. It neither rules out other dates nor conveys strong enthusiasm."
  },
  "what-if": {
    term: "What if we…?", meaning: "Put a possible solution forward for joint consideration.", example: "What if we cook at home first and join everyone for dessert?",
    scene: "One friend wants a night out, another wants to keep costs down. You have an idea you’d like both people to consider.",
    ask: "Which wording offers a compromise as an invitation?", options: ["What if we eat at home and meet the others afterward?", "I’ve decided we’ll eat at home and join later.", "Surely dinner at home is the obvious answer.", "Can we accept that going out is a waste?"],
    note: "What if we introduces a possibility and invites a response. The same practical idea can feel imposed if you present it as already decided."
  },
  "fair-point": {
    term: "That’s a fair point.", meaning: "Acknowledge the validity of a reason without accepting the whole proposal.", example: "That’s a fair point about parking. I still prefer the earlier show.",
    scene: "Your friend argues for a later film because parking will be easier. You acknowledge that benefit but still prefer the early show.",
    ask: "Which reply recognizes the reason while keeping your position clear?", options: ["That’s a fair point about parking. I’d still lean toward the early show.", "Fair enough. The late show it is.", "I see what you’re saying, so parking settles it.", "If you say so. Do whatever you like."],
    note: "Naming the particular point you accept limits the scope of agreement. The second sentence makes your remaining preference explicit."
  }
});

export const questions = bank;
export const byId = Object.fromEntries(bank.map(question => [question.id, question]));
