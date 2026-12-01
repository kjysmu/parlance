import { isListening } from "./catalog.mjs?v=9";

import recordings from "./listening-recordings.mjs?v=9";

export const recordedIds = new Set(Object.keys(recordings));
export const listeningLessons = {
  airports:{
    title:["At the airport","공항에서"],
    ids:[
      "lex-airports-beginner-c-where-do-i-check-in",
      "lex-airports-intermediate-c-which-belt-is-our-luggage-on",
      "lex-airports-upper-c-i-think-you-may-be-in-my-seat",
      "lex-airports-upper-c-how-close-are-we-to-the-gate-closing",
      "lex-airports-advanced-c-is-that-a-firm-seat-or-just-a-standby-listing",
      "lex-airports-advanced-c-what-happens-to-my-onward-ticket-if-i-miss-it"
    ]
  },
  childcare:{
    title:["The school run","등하원 시간에"],
    ids:[
      "lex-childcare-beginner-c-ill-pick-you-up-later",
      "lex-childcare-intermediate-c-theres-a-spare-set-in-her-bag",
      "lex-childcare-upper-c-who-do-i-tell-about-a-late-pickup",
      "lex-childcare-upper-c-can-he-sit-this-game-out",
      "lex-childcare-advanced-c-can-we-make-that-a-standing-arrangement",
      "lex-childcare-advanced-c-i-can-be-your-fallback-on-tuesdays"
    ]
  },
  dating:{
    title:["On a date","데이트할 때"],
    ids:[
      "lex-dating-beginner-c-is-that-your-usual-order",
      "lex-dating-intermediate-c-ive-been-wanting-to-try-that-place",
      "lex-dating-upper-c-can-i-ask-if-this-is-a-date",
      "lex-dating-upper-c-i-dont-think-were-a-romantic-match",
      "lex-dating-advanced-c-id-rather-hear-a-clear-no-than-an-indefinite-maybe",
      "lex-dating-advanced-c-id-like-a-little-time-to-sit-with-what-you-said"
    ]
  },
  subscriptions:{
    title:["Sorting out a bill","요금 문의하기"],
    ids:[
      "lex-subscriptions-beginner-c-i-only-need-one-month",
      "lex-subscriptions-intermediate-c-when-does-the-trial-end",
      "lex-subscriptions-upper-c-can-i-see-the-breakdown",
      "lex-subscriptions-upper-c-do-the-guest-passes-carry-over",
      "lex-subscriptions-advanced-c-is-that-a-credit-or-a-refund",
      "lex-subscriptions-advanced-c-will-that-restart-the-clock"
    ]
  },
  salons:{
    title:["At the salon","미용실에서"],
    ids:[
      "lex-salons-beginner-c-just-a-trim-please",
      "lex-salons-intermediate-c-does-the-wash-come-with-the-cut",
      "lex-salons-upper-c-id-like-it-long-enough-to-tie-back",
      "lex-salons-upper-c-what-would-this-look-like-without-styling",
      "lex-salons-advanced-c-id-like-it-to-grow-out-without-a-hard-line",
      "lex-salons-advanced-c-how-much-upkeep-am-i-signing-up-for"
    ]
  },
  photos:{
    title:["Taking pictures","사진 찍을 때"],
    ids:[
      "lex-photos-beginner-c-one-more-please",
      "lex-photos-intermediate-c-my-eyes-were-closed-in-that-one",
      "lex-photos-upper-c-would-you-prefer-not-to-be-in-the-picture",
      "lex-photos-upper-c-i-could-do-with-a-bit-more-light-on-my-face",
      "lex-photos-advanced-c-this-crop-makes-the-room-look-bigger-than-it-is",
      "lex-photos-advanced-c-id-rather-not-have-the-location-attached-to-the-file"
    ]
  }
};
export function recordedAudio(item) {
  if (item?.form === "listen-line" && !item.sample && recordedIds.has(item.id)) return "./assets/listening/" + recordings[item.id] + ".mp3";
}

export function listeningStats(attempts) {
  let byEar = 0, correctByEar = 0, withText = 0;
  for (const a of attempts) a.answers.forEach((answer,i) => {
    if (!isListening(a.deck[i]?.form)) return;
    if (a.listenVia?.[i] === "audio") { byEar++; if (answer === 0) correctByEar++; }
    if (a.listenVia?.[i] === "text") withText++;
  });
  return {byEar,correctByEar,withText,total:byEar+withText};
}
