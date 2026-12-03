import { isListening } from "./catalog.mjs?v=24";

import recordings from "./listening-recordings.mjs?v=23";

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
  },
  laundry:{
    title:["Laundry day","빨래하는 날"],
    ids:[
      "lex-laundry-beginner-c-is-the-dryer-free",
      "lex-laundry-intermediate-c-i-left-a-tissue-in-my-pocket",
      "lex-laundry-upper-c-the-cuffs-could-use-a-little-attention",
      "lex-laundry-upper-c-which-service-did-you-put-me-down-for",
      "lex-laundry-advanced-c-i-can-live-with-a-faint-mark",
      "lex-laundry-advanced-c-could-you-document-the-condition-first"
    ]
  },
  recycling:{
    title:["What goes in this bin?","이건 어디에 버릴까요?"],
    ids:[
      "lex-recycling-beginner-c-which-bin-is-for-cans",
      "lex-recycling-intermediate-c-i-found-another-use-for-it",
      "lex-recycling-upper-c-its-got-plenty-of-life-left",
      "lex-recycling-upper-c-does-this-site-take-small-appliances",
      "lex-recycling-advanced-c-is-that-a-handling-fee-or-a-deposit",
      "lex-recycling-advanced-c-what-would-i-need-to-fix-before-you-could-take-it"
    ]
  },
  trains:{
    title:["Catching a train","기차를 탈 때"],
    ids:[
      "lex-trains-beginner-c-is-this-the-right-platform",
      "lex-trains-intermediate-c-is-anyone-sitting-opposite-you",
      "lex-trains-upper-c-does-this-ticket-cover-the-return-leg",
      "lex-trains-upper-c-i-might-need-a-hand-with-the-top-bunk",
      "lex-trains-advanced-c-is-that-an-estimate-or-a-confirmed-departure",
      "lex-trains-advanced-c-can-we-still-use-our-tickets-on-the-diverted-train"
    ]
  },
  libraries:{
    title:["At the library","도서관에서"],
    ids:[
      "lex-libraries-beginner-c-when-is-this-due-back",
      "lex-libraries-intermediate-c-can-i-borrow-the-next-one-in-the-series",
      "lex-libraries-upper-c-can-i-renew-it-if-someones-waiting",
      "lex-libraries-upper-c-my-account-still-says-its-on-loan",
      "lex-libraries-advanced-c-is-the-waiting-list-shared-across-all-branches",
      "lex-libraries-advanced-c-would-you-be-able-to-check-the-returns-cart"
    ]
  },
  weddings:{
    title:["At a wedding","결혼식에서"],
    ids:[
      "lex-weddings-beginner-c-i-know-the-groom-from-work",
      "lex-weddings-intermediate-c-can-i-bring-my-partner",
      "lex-weddings-upper-c-were-keeping-the-front-row-for-close-family",
      "lex-weddings-upper-c-i-can-step-out-quietly-before-the-speeches",
      "lex-weddings-advanced-c-could-you-hold-off-on-posting-until-weve-told-our-relatives",
      "lex-weddings-advanced-c-would-a-private-moment-before-the-ceremony-suit-you-better"
    ]
  },
  rehearsals:{
    title:["In rehearsal","합주할 때"],
    ids:[
      "lex-rehearsals-beginner-c-ill-watch-your-hand",
      "lex-rehearsals-intermediate-c-lets-try-that-at-half-speed",
      "lex-rehearsals-upper-c-give-me-a-nod-before-you-start-the-solo",
      "lex-rehearsals-upper-c-i-think-were-rushing-the-last-four-bars",
      "lex-rehearsals-advanced-c-could-you-give-me-the-pitch-without-the-chord-first",
      "lex-rehearsals-advanced-c-can-we-agree-on-a-fallback-if-the-backing-track-drops-out"
    ]
  },
  bakeries:{
    title:["At the bakery","빵집에서"],
    ids:[
      "lex-bakeries-beginner-c-one-of-those-please",
      "lex-bakeries-intermediate-c-how-many-does-this-cake-serve",
      "lex-bakeries-upper-c-which-one-travels-better",
      "lex-bakeries-upper-c-could-i-collect-mine-when-you-open",
      "lex-bakeries-advanced-c-its-the-texture-im-trying-to-match",
      "lex-bakeries-advanced-c-would-changing-the-fruit-affect-the-quoted-price"
    ]
  },
  markets:{
    title:["At the produce market","채소·과일 시장에서"],
    ids:[
      "lex-markets-beginner-c-do-you-have-any-pears",
      "lex-markets-intermediate-c-are-the-grapes-priced-per-bunch",
      "lex-markets-upper-c-could-you-weigh-these-without-the-bag",
      "lex-markets-upper-c-id-like-a-mixture-of-ripe-and-firm-ones",
      "lex-markets-advanced-c-would-that-rate-still-apply-to-a-mixed-box",
      "lex-markets-advanced-c-id-go-for-flavor-over-looks"
    ]
  },
  lostproperty:{
    title:["Finding a lost item","분실물을 찾을 때"],
    ids:[
      "lex-lostproperty-beginner-c-has-anyone-found-my-bag",
      "lex-lostproperty-intermediate-c-i-can-describe-whats-inside",
      "lex-lostproperty-upper-c-id-know-it-by-the-stitching",
      "lex-lostproperty-upper-c-who-should-i-contact-if-it-turns-up-after-hours",
      "lex-lostproperty-advanced-c-could-they-have-logged-it-under-a-different-color",
      "lex-lostproperty-advanced-c-the-odd-button-is-the-giveaway"
    ]
  },
  pools:{
    title:["Sharing a swimming lane","수영장 레인을 쓸 때"],
    ids:[
      "lex-pools-beginner-c-where-do-we-change",
      "lex-pools-intermediate-c-which-lane-is-for-slower-swimmers",
      "lex-pools-upper-c-do-we-split-the-lane-or-swim-in-circles",
      "lex-pools-upper-c-can-i-watch-one-session-before-signing-up",
      "lex-pools-advanced-c-ill-tuck-in-behind-you-once-youve-pushed-off",
      "lex-pools-advanced-c-does-last-admission-leave-enough-time-for-a-full-swim"
    ]
  },
  housesitting:{
    title:["While you’re away","집을 돌봐 줄 때"],
    ids:[
      "lex-housesitting-beginner-c-the-plants-look-good",
      "lex-housesitting-intermediate-c-which-plants-need-water-today",
      "lex-housesitting-upper-c-would-it-be-enough-if-i-stopped-by-twice-a-week",
      "lex-housesitting-upper-c-id-prefer-to-meet-the-other-sitter-first",
      "lex-housesitting-advanced-c-would-you-rather-i-use-my-judgment-or-send-a-picture-first",
      "lex-housesitting-advanced-c-could-we-separate-the-daily-jobs-from-the-things-to-do-once"
    ]
  },
  secondhand:{
    title:["Buying secondhand","중고 물건을 거래할 때"],
    ids:[
      "lex-secondhand-beginner-c-does-it-still-work",
      "lex-secondhand-intermediate-c-would-you-do-thirty-for-the-pair",
      "lex-secondhand-upper-c-could-you-point-out-the-mark-you-mentioned",
      "lex-secondhand-upper-c-ill-put-you-next-in-line-if-the-first-buyer-passes",
      "lex-secondhand-advanced-c-i-like-the-piece-but-the-repair-changes-what-i-can-offer",
      "lex-secondhand-advanced-c-if-were-too-far-apart-on-price-im-happy-to-leave-it-there"
    ]
  }
};
export function recordedAudio(item) {
  if (item?.form !== "listen-line" || !recordedIds.has(item.id)) return;
  const sample = item.sample ?? 0, recording = recordings[item.id];
  const file = typeof recording === "string" ? (sample === 0 ? recording : undefined) : recording[sample];
  if (typeof file === "string") return "./assets/listening/" + file + ".mp3";
}

export function listeningStats(attempts) {
  let byEar = 0, correctByEar = 0, withText = 0;
  for (const a of attempts) {
    if ((a.kind === "checkpoint" || a.kind === "weekly") && !a.finished) continue;
    a.answers.forEach((answer,i) => {
      if (!isListening(a.deck[i]?.form)) return;
      if (a.listenVia?.[i] === "audio") { byEar++; if (answer === 0) correctByEar++; }
      if (a.listenVia?.[i] === "text") withText++;
    });
  }
  return {byEar,correctByEar,withText,total:byEar+withText};
}
