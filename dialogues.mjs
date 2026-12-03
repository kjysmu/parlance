export default [
  {
    "id": "social-another-round",
    "title": [
      "When a friend keeps pouring",
      "친구가 자꾸 술을 권할 때"
    ],
    "setup": [
      "It's your friend's birthday dinner. You're staying for the toast and skipping alcohol tonight.",
      "친구 생일 저녁 모임에서 건배는 같이 하되 오늘은 술을 마시지 않으려고 해요."
    ],
    "first": {
      "partner": [
        "I'm opening the wine. Shall I pour you a glass?",
        "와인 딸 건데 한 잔 따라 줄까?"
      ],
      "goal": [
        "Decline and say which soft drink sounds good.",
        "술을 사양하고 지금 당기는 음료를 말해 보세요."
      ],
      "reply": [
        "No wine for me, thanks. A lime soda would hit the spot.",
        "난 와인은 됐어. 고마워. 지금은 라임 소다가 딱 좋겠다."
      ],
      "tip": [
        "Naming a drink you do want gives your host an easy next move.",
        "마시고 싶은 음료를 바로 말해 주면 권한 사람도 편하게 챙겨 줄 수 있어요."
      ],
      "id": "lex-dining-upper-e-hit-the-spot",
      "audio": "3fbdf956a1e4f766"
    },
    "paths": [
      {
        "label": [
          "Keep it light",
          "가볍게 넘기기"
        ],
        "turns": [
          {
            "partner": [
              "Oh, come on. Just a splash for the birthday toast?",
              "에이, 생일 건배할 때 한 모금만 마시면 안 돼?"
            ],
            "goal": [
              "Stick with soda and reassure your friend you'll take part.",
              "소다를 마시면서도 건배는 같이 하겠다고 하세요."
            ],
            "reply": [
              "I'll stick with soda. I can still join in when we raise our glasses!",
              "난 소다 마실게. 그래도 다 같이 잔 들고 건배할 수 있잖아!"
            ],
            "tip": [
              "I'll stick with soda repeats your choice without volunteering a reason.",
              "I'll stick with soda라고 하면 이유를 설명하지 않고도 선택을 다시 밝힐 수 있어요."
            ],
            "id": "lex-games-upper-e-join-in",
            "audio": "cbdf8ae18429fca2"
          },
          {
            "partner": [
              "Fair enough. Did you see the little speech Jo wrote for me?",
              "그래, 알겠어. 조가 나 주려고 쓴 짧은 축사 봤어?"
            ],
            "goal": [
              "Mention a detail in the speech that moved you.",
              "축사에서 마음에 와닿은 대목을 말해 보세요."
            ],
            "reply": [
              "I did. I was really touched by the bit about you walking her home after every late shift.",
              "응. 늦게까지 일한 날마다 네가 조를 집에 바래다줬다는 부분이 정말 뭉클하더라."
            ],
            "tip": [
              "The bit about is an easy way to single out a moment in a story.",
              "the bit about 뒤에 기억에 남은 대목을 붙이면 편하게 감상을 말할 수 있어요."
            ],
            "id": "lex-friends-upper-v-touched",
            "audio": "48860fd67a402bda"
          }
        ]
      },
      {
        "label": [
          "Ask them to stop",
          "그만 권해 달라고 하기"
        ],
        "turns": [
          {
            "partner": [
              "Just one glass. Why are you making me drink alone on my birthday?",
              "딱 한 잔만. 내 생일인데 왜 나 혼자 마시게 해?"
            ],
            "goal": [
              "Ask your friend firmly to stop pressing you.",
              "친구에게 더는 술을 권하지 말아 달라고 단호하게 말하세요."
            ],
            "reply": [
              "Hey, could you back off a little? I've already said no.",
              "있잖아, 이제 그만 권해 줄래? 아까도 안 마신다고 했잖아."
            ],
            "tip": [
              "Back off is direct. Please stop asking is firm too and keeps the focus on the request.",
              "back off는 직설적이에요. Please stop asking도 단호하면서 그만 권해 달라는 뜻에 집중할 수 있어요."
            ],
            "id": "lex-boundaries-upper-e-back-off",
            "audio": "8bd8ac28b3f04850"
          },
          {
            "partner": [
              "You're right. Sorry. I thought I was just teasing. Are we okay?",
              "네 말이 맞아. 미안해. 그냥 장난친다고 한 건데. 우리 괜찮지?"
            ],
            "goal": [
              "Accept the apology and say what you'd like next time.",
              "사과를 받아 주고 다음부터 어떻게 해 줬으면 하는지 말해 보세요."
            ],
            "reply": [
              "We're good. Just don't give me a hard time about what I'm drinking next time.",
              "괜찮아. 다음엔 내가 뭘 마시는지 가지고 놀리지만 말아 줘."
            ],
            "tip": [
              "We're good is a friendly way to signal that you can both move on.",
              "We're good은 이제 괜찮으니 이 얘기는 여기서 마무리하자는 친근한 말이에요."
            ],
            "id": "lex-friends-advanced-e-give-someone-a-hard-time",
            "audio": "fbbb1d353bddf80d"
          }
        ]
      }
    ]
  },
  {
    "id": "social-private-news",
    "title": [
      "A friend's news travels",
      "친구의 사적인 소식이 퍼질 때"
    ],
    "setup": [
      "You told your cousin that Mina might move abroad. You realize you shared the news too soon.",
      "미나가 해외로 이사할지도 모른다고 사촌에게 말한 뒤 너무 일찍 얘기했다는 생각이 들었어요."
    ],
    "first": {
      "partner": [
        "When's Mina telling everyone about the move?",
        "미나는 이사 얘기 언제 다들한테 한대?"
      ],
      "goal": [
        "Admit you shared something private and ask for discretion.",
        "비밀로 해야 할 말을 했다고 인정하고 조심해 달라고 하세요."
      ],
      "reply": [
        "I don't know. She told me in confidence, and I shouldn't have told you. Can we keep this between us?",
        "모르겠어. 미나가 나만 알고 있으라고 했는데 내가 너한테 말하면 안 됐어. 우리끼리만 알고 있자."
      ],
      "tip": [
        "I shouldn't have told you makes it clear who made the mistake.",
        "I shouldn't have told you라고 하면 말을 옮긴 책임이 나에게 있다고 분명하게 밝힐 수 있어요."
      ],
      "id": "lex-boundaries-upper-e-in-confidence",
      "audio": "6781d401da2e4d26"
    },
    "paths": [
      {
        "label": [
          "Only your cousin knows",
          "사촌만 알고 있다면"
        ],
        "turns": [
          {
            "partner": [
              "Of course. I haven't told anyone. What if Mom asks me directly?",
              "그럼. 아직 아무한테도 말 안 했어. 근데 엄마가 나한테 직접 물으면 어떡해?"
            ],
            "goal": [
              "Suggest a way to protect Mina's privacy without lying.",
              "거짓말하지 않고도 미나의 사생활을 지킬 방법을 제안하세요."
            ],
            "reply": [
              "You can keep the details to yourself and say, “That's really Mina's news to share.”",
              "자세한 얘기는 하지 말고 “그건 미나가 직접 할 얘기야”라고 하면 돼."
            ],
            "tip": [
              "That's her news to share gives the decision back to the person involved.",
              "That's her news to share는 당사자가 직접 알릴 일이라는 뜻이에요."
            ],
            "id": "lex-friends-upper-e-keep-something-to-yourself",
            "audio": "994fed438e0ecbf1"
          },
          {
            "partner": [
              "Are you going to tell Mina you told me?",
              "나한테 얘기했다는 걸 미나한테 말할 거야?"
            ],
            "goal": [
              "Say you'll be honest with Mina and explain why.",
              "미나에게 솔직히 말할 생각과 그 이유를 전하세요."
            ],
            "reply": [
              "Yeah, I'll own up to it tonight. I'd rather she heard it from me.",
              "응, 오늘 저녁에 내가 얘기했다고 털어놓을 거야. 나한테 직접 듣는 게 나을 것 같아."
            ],
            "tip": [
              "I'd rather she heard it from me uses heard for a preference about what happens next.",
              "I'd rather she heard it from me에서 heard는 앞으로 그렇게 됐으면 좋겠다는 바람을 나타내요."
            ],
            "id": "lex-misunderstandings-advanced-e-own-up-to-something",
            "audio": "18251f3f66412b4f"
          }
        ]
      },
      {
        "label": [
          "Someone else knows",
          "이미 다른 사람도 안다면"
        ],
        "turns": [
          {
            "partner": [
              "Oh no. I mentioned it to Mom. She might call Mina this afternoon.",
              "어떡해. 엄마한테 얘기했는데. 오늘 오후에 미나한테 전화하실지도 몰라."
            ],
            "goal": [
              "Say who needs warning and ask your cousin to delay the call.",
              "누구에게 미리 알려야 하는지 말하고 전화를 미뤄 달라고 부탁하세요."
            ],
            "reply": [
              "I'll give Mina a heads-up now. Could you ask your mom to hold off on calling her?",
              "지금 미나한테 먼저 알려 둘게. 너희 엄마한테는 전화를 좀 미뤄 달라고 해 줄래?"
            ],
            "tip": [
              "Hold off on calling asks for a delay and leaves room to talk later.",
              "hold off on calling이라고 하면 전화를 잠시 미뤄 달라는 뜻이 돼요."
            ],
            "id": "lex-plans-advanced-e-give-someone-a-heads-up",
            "audio": "485631b5661ece9f"
          },
          {
            "partner": [
              "Want me to call Mina too and explain what happened?",
              "나도 미나한테 전화해서 어떻게 된 건지 설명할까?"
            ],
            "goal": [
              "Take responsibility and say how you'll repair the situation.",
              "책임을 인정하고 어떻게 수습할지 말하세요."
            ],
            "reply": [
              "Thanks, but this started with me. I'll ask Mina what I can do to make things right.",
              "고마워. 근데 내가 먼저 말을 꺼냈잖아. 어떻게 하면 좋을지 미나한테 직접 물어볼게."
            ],
            "tip": [
              "This started with me takes responsibility without arguing about who else passed the news on.",
              "This started with me는 누가 또 말을 옮겼는지 따지지 않고 처음 얘기한 책임을 인정하는 말이에요."
            ],
            "id": "lex-friends-upper-e-make-things-right",
            "audio": "68fd015c002b40d7"
          }
        ]
      }
    ]
  },
  {
    "id": "social-dad-rides",
    "title": [
      "Splitting family errands",
      "가족끼리 병원 동행을 나눌 때"
    ],
    "setup": [
      "You've taken Dad to every appointment this month. Your sibling calls about another trip next week.",
      "이번 달에 아버지가 병원에 가실 때마다 동행했어요. 동생이 다음 주 일정 때문에 전화했어요."
    ],
    "first": {
      "partner": [
        "Can you drive Dad to the clinic again on Tuesday?",
        "화요일에도 아빠 병원에 모셔다드릴 수 있어?"
      ],
      "goal": [
        "Say you're running out of room in your schedule and ask for help.",
        "일정에 여유가 거의 없다고 말하고 도움을 청하세요."
      ],
      "reply": [
        "I'm pretty stretched this week and next. Could you handle Tuesday?",
        "이번 주랑 다음 주는 내가 너무 빠듯해. 화요일은 네가 맡아 줄 수 있어?"
      ],
      "tip": [
        "Pretty stretched signals a real limit without listing everything on your calendar.",
        "pretty stretched라고 하면 일정을 하나하나 설명하지 않아도 여유가 거의 없다는 뜻이 전해져요."
      ],
      "id": "lex-work-advanced-v-stretched",
      "audio": "bb49fe213677daf7"
    },
    "paths": [
      {
        "label": [
          "Share future trips",
          "앞으로 번갈아 맡기"
        ],
        "turns": [
          {
            "partner": [
              "Tuesday works for me. Want to plan the next few visits now too?",
              "화요일은 내가 돼. 그다음 몇 번도 지금 정해 둘까?"
            ],
            "goal": [
              "Suggest a fair way to share future appointments.",
              "앞으로 병원 동행을 공평하게 나눌 방법을 제안하세요."
            ],
            "reply": [
              "Let's set up a rotation. You take Tuesday, I'll do the next one, and we'll go from there.",
              "순번을 정하자. 화요일엔 네가 가고 다음엔 내가 가고, 그다음은 봐 가면서 하자."
            ],
            "tip": [
              "We'll go from there leaves the arrangement open to changes.",
              "We'll go from there를 붙이면 그다음 일정은 상황에 맞춰 조정할 여지를 남겨요."
            ],
            "id": "lex-housesitting-advanced-v-a-rotation",
            "audio": "3675b12e8c2f135d"
          },
          {
            "partner": [
              "Great. Do you want me to send you all the paperwork afterward?",
              "좋아. 다녀와서 서류 전부 너한테 보내 줄까?"
            ],
            "goal": [
              "Ask for just the updates you need for the next visit.",
              "다음에 동행할 때 필요한 소식만 알려 달라고 하세요."
            ],
            "reply": [
              "Just keep me in the loop about any date changes and anything Dad needs to bring next time.",
              "날짜가 바뀌거나 다음에 아빠가 챙겨 가셔야 할 게 있으면 그것만 알려 줘."
            ],
            "tip": [
              "Just narrows the request and can save the other person some work.",
              "Just를 앞에 붙이면 부탁할 범위를 좁혀 상대의 수고를 덜어 줄 수 있어요."
            ],
            "id": "lex-digital-advanced-e-keep-someone-in-the-loop",
            "audio": "e8e59a15ea0ff1b7"
          }
        ]
      },
      {
        "label": [
          "Adjust the appointment",
          "예약 시간 바꿔 보기"
        ],
        "turns": [
          {
            "partner": [
              "I've got a shift until noon. What time does he need to be there?",
              "난 정오까지 근무야. 몇 시까지 가셔야 하는데?"
            ],
            "goal": [
              "Give the time and suggest a change that fits the shift.",
              "예약 시간을 말하고 근무 시간에 맞출 방법을 제안하세요."
            ],
            "reply": [
              "He's booked for ten. Let's see if the clinic can work around your shift and see him after lunch.",
              "열 시 예약이야. 병원에서 네 근무 시간에 맞춰 점심 이후에 봐줄 수 있는지 알아보자."
            ],
            "tip": [
              "Let's see if makes the plan a possibility while you check what's available.",
              "Let's see if로 시작하면 가능한지 먼저 알아보자는 제안이 돼요."
            ],
            "id": "lex-services-advanced-e-work-around-something",
            "audio": "4e6f25521746365c"
          },
          {
            "partner": [
              "I can drive him after lunch. Who's going to call the clinic and check with Dad?",
              "점심 이후엔 내가 모셔다드릴 수 있어. 병원에 전화하고 아빠한테 확인할 사람은 누구야?"
            ],
            "goal": [
              "Volunteer to arrange the details and promise an update.",
              "직접 일정을 맞추고 정해지는 대로 알려 주겠다고 하세요."
            ],
            "reply": [
              "I'll coordinate with Dad and the clinic. I'll text you as soon as we have a time.",
              "내가 아빠랑 병원에 연락해서 시간 맞춰 볼게. 정해지는 대로 문자할게."
            ],
            "tip": [
              "As soon as we have a time promises an update tied to a clear event.",
              "as soon as we have a time은 시간이 정해지는 즉시 알려 주겠다는 약속이에요."
            ],
            "id": "lex-plans-advanced-v-coordinate",
            "audio": "c0de381f331f1276"
          }
        ]
      }
    ]
  },
  {
    "id": "social-meeting-friends",
    "title": [
      "Meeting your partner's friends",
      "연인의 친구들을 처음 만날 때"
    ],
    "setup": [
      "You're outside a busy café with your partner. Their old friends are already inside.",
      "연인과 함께 북적이는 카페 앞에 있어요. 안에는 연인의 오랜 친구들이 먼저 와 있어요."
    ],
    "first": {
      "partner": [
        "Ready to go in? Everyone's excited to meet you.",
        "들어갈까? 다들 너 만날 생각에 신났어."
      ],
      "goal": [
        "Admit you're nervous about joining such a close group.",
        "이미 친한 무리에 끼는 게 긴장된다고 털어놓으세요."
      ],
      "reply": [
        "I'm excited too. I'm just worried I'll feel like an outsider. You've all known each other for years.",
        "나도 기대돼. 그냥 나만 겉돌까 봐 걱정돼서 그래. 다들 안 지 오래됐잖아."
      ],
      "tip": [
        "I'm just worried I'll feel… describes your nerves without judging the group.",
        "I'm just worried I'll feel…이라고 하면 모임 사람들을 평가하지 않고 내 걱정을 전할 수 있어요."
      ],
      "id": "lex-friends-upper-v-outsider",
      "audio": "b5cf05e08628e875"
    },
    "paths": [
      {
        "label": [
          "Find a way into the conversation",
          "얘깃거리 찾기"
        ],
        "turns": [
          {
            "partner": [
              "Want me to introduce you to Jo first? She's easy to talk to.",
              "조부터 소개해 줄까? 말 걸기 편한 친구야."
            ],
            "goal": [
              "Accept and ask for a good opening topic.",
              "좋다고 하고 처음 무슨 얘기를 꺼내면 좋을지 물어보세요."
            ],
            "reply": [
              "That'd be great. What's something I could ask her to break the ice?",
              "좋지. 어색함을 풀려면 무슨 얘기를 물어보면 좋을까?"
            ],
            "tip": [
              "What's something I could ask her? invites a specific suggestion.",
              "What's something I could ask her?라고 물으면 구체적인 질문거리를 추천받기 좋아요."
            ],
            "id": "lex-smalltalk-advanced-e-break-the-ice",
            "audio": "9df11e02049df277"
          },
          {
            "partner": [
              "She's just started making pottery. Didn't you take a class last year?",
              "조가 얼마 전에 도예를 시작했어. 너 작년에 수업 듣지 않았어?"
            ],
            "goal": [
              "Find a shared interest and suggest something funny to mention.",
              "공통 관심사를 짚고 재미있게 꺼낼 얘기를 제안하세요."
            ],
            "reply": [
              "Perfect. We can bond over pottery. I'll show her a picture of my very lopsided first mug.",
              "잘됐다. 도예 얘기로 친해질 수 있겠네. 처음 만든 삐뚤빼뚤한 머그잔 사진을 보여 줘야겠다."
            ],
            "tip": [
              "A small joke about your own first attempt gives a beginner room to share theirs.",
              "내 첫 시도를 가볍게 웃으며 얘기하면 초보인 상대도 편하게 자기 얘기를 할 수 있어요."
            ],
            "id": "lex-friends-upper-e-bond-over",
            "audio": "7376e083f23ee5cc"
          }
        ]
      },
      {
        "label": [
          "Keep introductions quiet",
          "조용히 인사하기"
        ],
        "turns": [
          {
            "partner": [
              "I could get everyone's attention and have you introduce yourself. Would that help?",
              "내가 다들 주목하라고 하고 네가 자기소개할까? 그러면 좀 나을까?"
            ],
            "goal": [
              "Gently decline a big introduction and suggest meeting people individually.",
              "다 같이 주목하는 소개는 사양하고 한 명씩 인사하자고 하세요."
            ],
            "reply": [
              "I'd rather stay out of the spotlight. Could you introduce me to people one at a time?",
              "다들 나한테 주목하는 건 좀 부담스러워. 한 명씩 소개해 줄 수 있어?"
            ],
            "tip": [
              "I'd rather… followed by a concrete request makes your preference easy to act on.",
              "I'd rather…로 바람을 말한 뒤 구체적으로 부탁하면 상대가 맞춰 주기 쉬워요."
            ],
            "id": "lex-hosting-upper-v-spotlight",
            "audio": "ed0ef5c928d7656c"
          },
          {
            "partner": [
              "Of course. What should I do if it starts getting too loud in there?",
              "그럼. 안이 너무 시끄러워지면 내가 어떻게 해 주면 좋을까?"
            ],
            "goal": [
              "Suggest a short pause outside together if you need it.",
              "필요하면 같이 밖에 나가 잠깐 쉬자고 하세요."
            ],
            "reply": [
              "If I need a breather, would you come outside with me for a minute?",
              "내가 잠깐 숨 좀 돌리고 싶어지면 같이 밖에 나가 줄래?"
            ],
            "tip": [
              "For a minute signals a short pause so your partner knows you plan to come back.",
              "for a minute을 붙이면 잠시 쉬고 다시 들어올 생각이라는 게 전해져요."
            ],
            "id": "lex-wellbeing-advanced-v-a-breather",
            "audio": "c3bc9927947c3123"
          }
        ]
      }
    ]
  },
  {
    "id": "social-missed-show",
    "title": [
      "Missing a friend's big night",
      "친구의 중요한 공연을 놓쳤을 때"
    ],
    "setup": [
      "You promised to be at your friend's first exhibition. You missed it and never called. You're speaking the next morning.",
      "친구의 첫 전시회에 꼭 가겠다고 했는데 가지 못했고 연락도 못 했어요. 다음 날 아침 친구와 얘기하고 있어요."
    ],
    "first": {
      "partner": [
        "I kept looking for you at the opening last night. What happened?",
        "어젯밤 전시 오프닝에서 계속 널 찾았어. 무슨 일이야?"
      ],
      "goal": [
        "Apologize for disappointing your friend and explain briefly.",
        "친구를 실망시킨 데 대해 사과하고 사정을 짧게 설명하세요."
      ],
      "reply": [
        "I'm sorry I let you down. I got stuck at work, and I should've called.",
        "실망시켜서 미안해. 일이 늦게 끝났는데 전화라도 했어야 했어."
      ],
      "tip": [
        "I should've called acknowledges the part you could control.",
        "I should've called는 내 판단으로 달리 할 수 있었던 행동을 인정하는 말이에요."
      ],
      "id": "lex-family-upper-e-let-someone-down",
      "audio": "147bb356a982561e"
    },
    "paths": [
      {
        "label": [
          "Your friend wants to talk",
          "친구가 서운함을 얘기한다면"
        ],
        "turns": [
          {
            "partner": [
              "You're always telling me how busy you are. Do you know how that sounds?",
              "넌 만날 얼마나 바쁜지만 얘기하잖아. 그게 어떻게 들리는지 알아?"
            ],
            "goal": [
              "Resist the urge to justify yourself and invite an honest answer.",
              "변명하고 싶어도 참고 솔직하게 말해 달라고 하세요."
            ],
            "reply": [
              "I don't want to get defensive. Tell me how it sounds to you.",
              "여기서 또 변명만 하고 싶지는 않아. 너한테는 어떻게 들리는지 말해 줘."
            ],
            "tip": [
              "Tell me how it sounds to you invites their perspective. Pause and let them answer.",
              "Tell me how it sounds to you는 상대가 느낀 점을 듣고 싶다는 말이에요. 잠시 기다려 주세요."
            ],
            "id": "defensive",
            "audio": "793f6f3fcc86f21f"
          },
          {
            "partner": [
              "It sounds like you say yes just to be nice. I never know if you'll actually show up.",
              "그냥 듣기 좋으라고 간다고 하는 것 같아. 진짜 올지는 늘 모르겠고."
            ],
            "goal": [
              "Describe one specific change you'll make when promising plans.",
              "앞으로 약속할 때 바꿀 행동 하나를 구체적으로 말하세요."
            ],
            "reply": [
              "That's fair. I need to follow through on my promises. From now on I'll check my shifts before I say yes.",
              "그렇게 느낄 만해. 약속했으면 지켜야지. 앞으론 간다고 하기 전에 근무표부터 확인할게."
            ],
            "tip": [
              "From now on works best with a change the other person can actually notice.",
              "From now on 뒤에는 상대가 실제로 확인할 수 있는 변화를 말하면 좋아요."
            ],
            "id": "lex-home-advanced-e-follow-through-on-something",
            "audio": "b98818aa289e9c75"
          }
        ]
      },
      {
        "label": [
          "Your friend needs time",
          "친구가 시간을 원한다면"
        ],
        "turns": [
          {
            "partner": [
              "I get it. I'm still pretty upset, and I don't feel like talking today.",
              "알겠어. 그래도 아직 많이 속상해서 오늘은 얘기하고 싶지 않아."
            ],
            "goal": [
              "Respect the pause and let your friend decide when to reconnect.",
              "쉬어 갈 시간을 존중하고 언제 다시 연락할지는 친구에게 맡기세요."
            ],
            "reply": [
              "Of course. I'll give you some breathing room. Text me whenever you're ready.",
              "그럼. 마음 추스를 시간을 줄게. 얘기할 마음이 들면 언제든 문자해 줘."
            ],
            "tip": [
              "Whenever you're ready leaves the timing with your friend.",
              "whenever you're ready라고 하면 다시 연락할 시점을 친구에게 맡길 수 있어요."
            ],
            "id": "lex-photos-advanced-e-breathing-room",
            "audio": "e6e97cc5f8c72472"
          },
          {
            "partner": [
              "Thanks. Maybe next week. The paintings will still be up if you want to see them.",
              "고마워. 다음 주쯤이면 괜찮을 것 같아. 보고 싶으면 그림은 그때도 걸려 있을 거야."
            ],
            "goal": [
              "Suggest a specific way to repair things, giving your friend time to decide.",
              "답을 재촉하지 않고 못 갔던 일을 만회할 방법을 제안하세요."
            ],
            "reply": [
              "I'd love to make it up to you. I'm free Saturday if you feel like showing me around. No need to decide now.",
              "만회할 기회를 갖고 싶어. 토요일에 시간 되는데 네가 내키면 같이 그림 보면서 설명도 듣고 싶어. 지금 정할 필요는 없어."
            ],
            "tip": [
              "If you feel like it makes the invitation easy to decline.",
              "if you feel like it을 붙이면 상대가 부담 없이 거절할 수 있어요."
            ],
            "id": "lex-family-advanced-e-make-it-up-to-someone",
            "audio": "6e0152d8844e51f6"
          }
        ]
      }
    ]
  },
  {
    "id": "social-after-two-dates",
    "title": [
      "Where is this going?",
      "두 번 만난 뒤 관계를 얘기할 때"
    ],
    "setup": [
      "After two dates, the person you're seeing asks how you feel. You enjoy their company and want to be honest about what's next.",
      "두 번 데이트한 상대가 마음을 물어봐요. 함께 있으면 즐겁고, 앞으로 어떻게 하고 싶은지 솔직하게 얘기하려고 해요."
    ],
    "first": {
      "partner": [
        "I've had a really good time with you. How are you feeling about us?",
        "너랑 시간 보내는 게 정말 좋았어. 넌 우리 사이가 어떤 것 같아?"
      ],
      "goal": [
        "Say that you connected quickly and mention a moment you enjoyed.",
        "처음부터 잘 통했다고 말하고 즐거웠던 순간을 하나 떠올려 보세요."
      ],
      "reply": [
        "I think we hit it off right away. I loved how we spent half the first date trading terrible travel stories.",
        "처음부터 말이 잘 통했던 것 같아. 첫 데이트 때 한참 동안 서로 여행하다 고생한 얘기 주고받은 게 좋았어."
      ],
      "tip": [
        "Talking about a shared moment lets you express warmth before discussing what comes next.",
        "둘이 함께한 순간을 먼저 말하면 따뜻한 마음을 전한 뒤 앞으로의 얘기로 넘어갈 수 있어요."
      ],
      "id": "lex-friends-upper-e-hit-it-off",
      "audio": "045d3a00695e79a5"
    },
    "paths": [
      {
        "label": [
          "Take your time",
          "천천히 더 만나기"
        ],
        "turns": [
          {
            "partner": [
              "I'd like to stop seeing other people. Would you be up for that?",
              "난 이제 다른 사람은 안 만나고 싶어. 너도 그럴 마음 있어?"
            ],
            "goal": [
              "Say you'd like another date but need more time before making that promise.",
              "또 만나고 싶지만 그런 약속을 하기엔 시간이 더 필요하다고 하세요."
            ],
            "reply": [
              "I'd love to see you again. I'm just not ready to commit to that after two dates. How does that feel to you?",
              "또 만나고 싶어. 다만 두 번 만난 지금은 아직 그렇게 약속할 준비가 안 됐어. 넌 어떻게 느껴?"
            ],
            "tip": [
              "Commit to that refers directly to the arrangement they just proposed.",
              "commit to that의 that은 상대가 방금 제안한 약속을 가리켜요."
            ],
            "id": "lex-dating-upper-v-commit",
            "audio": "7bc2f945715c476d"
          },
          {
            "partner": [
              "I can give it a little time. Could we talk about it again soon?",
              "조금 더 기다릴 수 있어. 조만간 다시 얘기해 볼 수 있을까?"
            ],
            "goal": [
              "Suggest a definite time to discuss what you both want.",
              "서로 바라는 점을 다시 얘기할 구체적인 시점을 제안하세요."
            ],
            "reply": [
              "How about next weekend? I'd like us to talk about our expectations while we're both still figuring this out.",
              "다음 주말 어때? 둘 다 아직 알아 가는 중이니까 서로 뭘 바라는지 얘기했으면 해."
            ],
            "tip": [
              "Our expectations makes room for both people's needs. What we both want is a more casual alternative.",
              "our expectations는 두 사람의 바람을 모두 포함해요. 더 편하게는 what we both want라고 해도 돼요."
            ],
            "id": "lex-dating-upper-v-expectations",
            "audio": "c5c7dfd10f119e04"
          }
        ]
      },
      {
        "label": [
          "End things kindly",
          "정중하게 마무리하기"
        ],
        "turns": [
          {
            "partner": [
              "Same here. I keep thinking about where to take you for our next date.",
              "나도 그래. 다음 데이트에는 어디 데려갈까 계속 생각 중이야."
            ],
            "goal": [
              "Explain gently that you enjoyed talking but don't feel a romantic connection.",
              "대화는 즐거웠지만 연애 감정은 들지 않는다고 부드럽게 전하세요."
            ],
            "reply": [
              "I really like talking to you. I just don't feel the romantic chemistry I'd need to keep dating.",
              "너랑 얘기하는 건 정말 좋아. 그런데 계속 데이트할 만큼 이성적인 끌림은 느껴지지 않아."
            ],
            "tip": [
              "I don't feel… keeps the focus on your own experience and avoids rating the other person.",
              "I don't feel…로 시작하면 상대를 평가하지 않고 내 감정을 설명할 수 있어요."
            ],
            "id": "lex-dating-upper-v-chemistry",
            "audio": "d38f69521d5a9ca2"
          },
          {
            "partner": [
              "Would you be open to one more dinner, just to see?",
              "그래도 한 번만 더 저녁 먹어 보고 생각해 보면 안 될까?"
            ],
            "goal": [
              "Decline clearly so you don't give false hope, and wish them well.",
              "괜한 기대를 주지 않도록 분명하게 거절하고 좋은 마음으로 마무리하세요."
            ],
            "reply": [
              "I don't want to lead you on, so I'll say no. I'm glad we met, and I wish you well.",
              "괜히 기대하게 하고 싶진 않아서 더 만나지는 않을게. 알게 돼서 좋았어. 잘 지냈으면 좋겠다."
            ],
            "tip": [
              "A clear no and a kind closing can be easier to hear than an uncertain maybe.",
              "마음이 정해졌다면 분명한 거절과 따뜻한 끝인사가 애매한 대답보다 받아들이기 편할 수 있어요."
            ],
            "id": "lex-dating-advanced-e-lead-someone-on",
            "audio": "1ee604c016ebbf77"
          }
        ]
      }
    ]
  },
  {
    "id": "social-family-thanks",
    "title": [
      "Sharing the credit",
      "가족 행사에서 공을 나눌 때"
    ],
    "setup": [
      "Your aunt calls after a big family reunion. Everyone thinks you organized it alone, but your cousin Jae quietly did most of the work.",
      "큰 가족 모임이 끝난 뒤 이모에게서 전화가 왔어요. 다들 혼자 준비한 줄 알지만 사실 사촌 재가 보이지 않는 곳에서 일을 대부분 맡았어요."
    ],
    "first": {
      "partner": [
        "That reunion was wonderful. How did you organize the whole thing by yourself?",
        "이번 모임 정말 좋더라. 그 많은 걸 어떻게 혼자 다 준비했니?"
      ],
      "goal": [
        "Thank your aunt and name the person who deserves recognition.",
        "이모에게 감사 인사를 하고 공을 인정받아야 할 사람을 알려 주세요."
      ],
      "reply": [
        "Thanks, Aunt May. I can't take credit for the whole thing. Jae did most of the planning.",
        "고마워요, 이모. 저 혼자 한 건 아니에요. 준비는 재가 거의 다 했어요."
      ],
      "tip": [
        "I can't take credit for the whole thing accepts the compliment while sharing the praise.",
        "I can't take credit for the whole thing은 칭찬을 받으면서도 다른 사람에게 공을 나누는 말이에요."
      ],
      "id": "lex-work-upper-e-take-credit-for",
      "audio": "1448864bd474179c"
    },
    "paths": [
      {
        "label": [
          "Thank Jae in the family chat",
          "가족 단톡방에서 칭찬하기"
        ],
        "turns": [
          {
            "partner": [
              "Oh, I had no idea. Should we put something in the family chat?",
              "어머, 난 몰랐네. 가족 단톡방에 한마디 올릴까?"
            ],
            "goal": [
              "Offer to thank Jae publicly and point out one concrete contribution.",
              "직접 공개적으로 고마움을 전하겠다고 하고 재가 한 일을 하나 짚어 주세요."
            ],
            "reply": [
              "Yes! I'll give Jae a shout-out for finding a place Grandma could get around so easily.",
              "좋아요! 할머니가 편하게 다니실 수 있는 장소를 찾아 준 재한테 제가 단톡방에서 고맙다고 할게요."
            ],
            "tip": [
              "For plus an action makes a public thank-you feel personal.",
              "for 뒤에 실제로 해 준 일을 붙이면 공개적인 감사 인사도 더 살갑게 들려요."
            ],
            "id": "lex-volunteering-upper-e-give-someone-a-shout-out",
            "audio": "d4d4aa39c35e2ce0"
          },
          {
            "partner": [
              "I'll add a comment too. What else did people like?",
              "나도 한마디 보탤게. 다들 또 뭘 좋아했니?"
            ],
            "goal": [
              "Pass along something the guests praised enthusiastically.",
              "참석자들이 특히 좋다고 입을 모은 걸 전하세요."
            ],
            "reply": [
              "Everyone was raving about the old family photos Jae put on the tables. You could mention those.",
              "재가 식탁에 놓아둔 옛날 가족사진을 다들 정말 좋아했어요. 그 얘기 하셔도 좋겠네요."
            ],
            "tip": [
              "Everyone was raving about… conveys more excitement than People liked…",
              "Everyone was raving about…은 People liked…보다 훨씬 열띤 반응을 전해요."
            ],
            "id": "lex-dining-upper-v-rave",
            "audio": "c14cbab4086bbc5d"
          }
        ]
      },
      {
        "label": [
          "Thank Jae privately",
          "따로 고마움 전하기"
        ],
        "turns": [
          {
            "partner": [
              "I'll ask Jae to stand up at the next dinner so everyone can applaud. What do you think?",
              "다음 저녁 모임에서 재한테 일어나 보라고 하고 다 같이 박수 쳐 줄까? 어때?"
            ],
            "goal": [
              "Explain Jae's preference for privacy and suggest a quieter gesture.",
              "재가 주목받는 걸 부담스러워한다고 말하고 조용히 고마움을 전할 방법을 제안하세요."
            ],
            "reply": [
              "Jae likes to keep a low profile. How about a handwritten note from the two of us?",
              "재는 남들 눈에 띄는 걸 별로 안 좋아해요. 우리 둘이 손편지를 써 주는 건 어때요?"
            ],
            "tip": [
              "How about… offers a new idea while keeping your aunt involved.",
              "How about…으로 대안을 말하면 이모도 함께할 수 있게 제안하는 느낌이 나요."
            ],
            "id": "lex-groupchats-upper-e-keep-a-low-profile",
            "audio": "c63ce202e4ce007a"
          },
          {
            "partner": [
              "Good idea. I've got a pen. How should I start?",
              "좋다. 나 지금 펜 들었어. 어떻게 시작할까?"
            ],
            "goal": [
              "Suggest a warm opening that recognizes Jae's unseen work.",
              "남몰래 애쓴 재의 공을 인정하는 다정한 첫 문장을 제안하세요."
            ],
            "reply": [
              "Maybe start with this. “Jae, you were the unsung hero of our reunion. We noticed every little thing you did.”",
              "이렇게 시작하면 어때요? “재야, 네가 이번 모임의 숨은 공로자야. 작은 것까지 신경 써 준 거 우리 다 알아.”"
            ],
            "tip": [
              "We noticed every little thing makes the praise sound personal. Follow it with a favorite detail.",
              "We noticed every little thing은 세심한 노력을 알아봤다는 말이에요. 기억에 남은 일을 하나 덧붙이면 더 따뜻해져요."
            ],
            "id": "lex-volunteering-advanced-e-an-unsung-hero",
            "audio": "b067ae0b335fe76c"
          }
        ]
      }
    ]
  },
  {
    "id": "social-breakup-evening",
    "title": [
      "A friend calls after a breakup",
      "이별한 친구가 전화했을 때"
    ],
    "setup": [
      "Your friend ended a long relationship this week. They call while you're walking home and sound worn out.",
      "집에 가는 길에 친구에게서 전화가 왔어요. 오래 만난 사람과 이번 주에 헤어져서 그런지 목소리가 많이 지쳐 있어요."
    ],
    "first": {
      "partner": [
        "I thought I'd be okay tonight, but the apartment feels so empty.",
        "오늘 밤은 괜찮을 줄 알았는데 집이 너무 텅 빈 것 같아."
      ],
      "goal": [
        "Acknowledge the strain and ask what kind of company would help.",
        "친구 마음이 무겁겠다고 공감하고 어떻게 함께해 주면 좋을지 물어보세요."
      ],
      "reply": [
        "I can hear how much this is weighing on you. Want to talk about it, or would you rather do something else together?",
        "마음이 얼마나 무거운지 목소리에서 느껴져. 좀 얘기하고 싶어? 아니면 우리 같이 다른 거 할까?"
      ],
      "tip": [
        "Offering two options saves your friend from having to come up with a plan.",
        "선택지 두 개를 주면 친구가 직접 뭘 할지 생각해야 하는 부담을 덜 수 있어요."
      ],
      "id": "lex-wellbeing-upper-e-weigh-on-someone",
      "audio": "cf5778a1949c560d"
    },
    "paths": [
      {
        "label": [
          "Listen to what happened",
          "얘기 들어 주기"
        ],
        "turns": [
          {
            "partner": [
              "Could I talk through whether to go to our mutual friend's wedding? I can't think straight.",
              "우리 둘 다 아는 친구 결혼식에 갈지 말지 얘기 좀 해도 돼? 생각이 정리가 안 돼."
            ],
            "goal": [
              "Offer to listen while your friend sorts out their thoughts. Ask what's hardest.",
              "얘기하면서 생각을 정리하도록 도와주겠다고 하고 뭐가 제일 걸리는지 물어보세요."
            ],
            "reply": [
              "Of course. I'm happy to be a sounding board. What's worrying you most about going?",
              "그럼. 얘기하면서 생각 정리할 수 있게 내가 들어 줄게. 결혼식에 가면 뭐가 제일 걱정될 것 같아?"
            ],
            "tip": [
              "A sounding board helps someone test their own ideas without taking over the decision.",
              "a sounding board는 상대가 직접 결정할 수 있도록 생각을 들어 주고 함께 짚어 주는 사람이에요."
            ],
            "id": "lex-friends-advanced-v-a-sounding-board",
            "audio": "969e176dded2f9e0"
          },
          {
            "partner": [
              "Seeing my ex there, mostly. Everyone keeps telling me I have to go and act normal.",
              "거기서 헤어진 사람을 마주치는 게 제일 걱정돼. 다들 꼭 가서 아무렇지 않게 굴어야 한다고 해."
            ],
            "goal": [
              "Remind your friend they can choose how much to attend and suggest a shorter visit.",
              "어디까지 참석할지는 직접 정해도 된다고 하고 짧게 다녀오는 방법을 제안하세요."
            ],
            "reply": [
              "You can go on your own terms. Maybe stay for the ceremony and head home before dinner?",
              "네가 편한 방식으로 참석해도 돼. 식만 보고 저녁 먹기 전에 집에 오는 건 어때?"
            ],
            "tip": [
              "Maybe…? frames the shorter visit as an option the other person can adapt.",
              "Maybe…?라고 제안하면 상대가 자기 상황에 맞게 바꿀 여지가 생겨요."
            ],
            "id": "lex-boundaries-advanced-e-on-your-own-terms",
            "audio": "9ada38a599d4eabf"
          }
        ]
      },
      {
        "label": [
          "Take a break together",
          "같이 기분 전환하기"
        ],
        "turns": [
          {
            "partner": [
              "Could we do something where I don't have to talk about the breakup at all?",
              "헤어진 얘기 안 해도 되는 걸 같이 할 수 있을까?"
            ],
            "goal": [
              "Suggest a specific activity to give your friend a mental break.",
              "친구가 잠깐 다른 생각을 할 수 있게 구체적인 활동을 제안하세요."
            ],
            "reply": [
              "Absolutely. Want to bake those cinnamon rolls we like? It might take your mind off things for a while.",
              "그럼. 우리 좋아하는 시나몬 롤 구울까? 한동안 다른 생각 할 수 있을지도 몰라."
            ],
            "tip": [
              "Off things lets you refer to the situation without naming the breakup again.",
              "off things라고 하면 이별 얘기를 다시 꺼내지 않고도 지금 상황을 가리킬 수 있어요."
            ],
            "id": "lex-shortbreaks-upper-e-take-your-mind-off-something",
            "audio": "a87ed71c39037cdd"
          },
          {
            "partner": [
              "That sounds perfect. I have everything except butter. Could you come here?",
              "딱 좋다. 버터 빼고 다 있어. 네가 우리 집으로 올 수 있어?"
            ],
            "goal": [
              "Offer to pick up the missing ingredient and give an arrival time.",
              "빠진 재료를 사 가겠다고 하고 도착할 시간을 알려 주세요."
            ],
            "reply": [
              "Sure. I'll swing by the store for butter and be at yours in about twenty minutes.",
              "그럼. 가게에 잠깐 들러서 버터 사 갈게. 한 20분이면 너희 집에 도착할 거야."
            ],
            "tip": [
              "Swing by suggests a quick stop along the way. At your place is another way to say at yours.",
              "swing by는 가는 길에 잠깐 들른다는 느낌이에요. at yours 대신 at your place라고 해도 좋아요."
            ],
            "id": "lex-plans-upper-e-swing-by",
            "audio": "733c36f9ac3f1d8b"
          }
        ]
      }
    ]
  },
  {
    "id": "errands-jacket",
    "title": [
      "A zipper that won't stay shut",
      "자꾸 벌어지는 지퍼"
    ],
    "setup": [
      "You bought a rain jacket last week. You're calling the shop because the zipper keeps opening from the bottom.",
      "지난주에 산 비옷의 지퍼가 자꾸 아래부터 벌어져요. 매장에 전화했어요."
    ],
    "first": {
      "partner": [
        "Hi, what seems to be the problem with the jacket?",
        "안녕하세요. 재킷에 어떤 문제가 있나요?"
      ],
      "goal": [
        "Describe what happens as soon as you walk in it.",
        "입고 걷기 시작하면 어떤 문제가 생기는지 설명하세요."
      ],
      "reply": [
        "I think the zipper's faulty. It closes fine, but it splits open as soon as I start walking.",
        "지퍼가 불량인 것 같아요. 잘 잠기는데 걷기 시작하면 바로 벌어져요."
      ],
      "tip": [
        "I think softens the diagnosis. The specific symptom gives the shop something to check.",
        "I think로 단정하는 느낌을 줄이고, 바로 뒤에 증상을 설명하면 직원이 무엇을 확인할지 알 수 있어요."
      ],
      "id": "lex-shopping-upper-v-faulty",
      "audio": "9f8117d0ff534128"
    },
    "paths": [
      {
        "label": [
          "Get the same jacket",
          "같은 제품으로 교환하기"
        ],
        "turns": [
          {
            "partner": [
              "We can exchange it. Our other branch has one left in your size.",
              "교환해 드릴게요. 다른 지점에 손님 사이즈가 한 벌 남았어요."
            ],
            "goal": [
              "Ask them to keep that one for you until tomorrow.",
              "내일 갈 때까지 그 한 벌을 맡아 달라고 하세요."
            ],
            "reply": [
              "Could you ask them to set it aside for me until tomorrow?",
              "내일까지 저를 위해 그걸 따로 빼 두시라고 부탁해 주실 수 있나요?"
            ],
            "tip": [
              "With a pronoun, say set it aside. Add until tomorrow so the staff know how long you need.",
              "대명사 it은 set과 aside 사이에 넣어요. until tomorrow를 붙이면 언제까지 맡아 달라는지 분명해져요."
            ],
            "id": "lex-plans-upper-e-set-something-aside-for-someone",
            "audio": "f92c6776ac22b734"
          },
          {
            "partner": [
              "Of course. Would you like to do the exchange there, or should we bring it here?",
              "그럼요. 그 지점에서 교환하시겠어요, 아니면 저희가 이쪽으로 가져올까요?"
            ],
            "goal": [
              "Ask for the nearer pickup and explain why.",
              "가까운 지점에서 받고 싶은 이유를 말하세요."
            ],
            "reply": [
              "Could you have it sent here instead? Your other branch is a bit out of the way for me.",
              "그럼 이쪽 매장으로 보내 주실 수 있을까요? 다른 지점은 제가 다니는 길에서 좀 벗어나서요."
            ],
            "tip": [
              "For me makes clear that the location is awkward for your particular route.",
              "for me를 붙이면 내 동선에서 가기 불편하다는 뜻이 돼요."
            ],
            "id": "lex-transport-advanced-e-out-of-the-way",
            "audio": "12816834b2ba29bd"
          }
        ]
      },
      {
        "label": [
          "Get your money back",
          "환불받기"
        ],
        "turns": [
          {
            "partner": [
              "I can email you a return label. Normally we take five dollars off the refund for postage.",
              "반품 라벨을 이메일로 보내 드릴게요. 보통은 환불금에서 배송비 5달러를 빼요."
            ],
            "goal": [
              "Ask for your money back without a deduction for postage.",
              "배송비를 빼지 않고 전액 환불해 달라고 정중히 요청하세요."
            ],
            "reply": [
              "I'd like a refund, please. Since the jacket came like this, could you waive the return fee?",
              "환불받고 싶어요. 처음부터 이런 상태였는데 반품 비용은 면제해 주실 수 있나요?"
            ],
            "tip": [
              "Could you waive the fee? sounds polite and specific when asking a business for an exception.",
              "업체에 예외를 부탁할 때 could you waive the fee?라고 하면 정중하면서도 요구가 분명해요."
            ],
            "id": "lex-boundaries-advanced-v-waive",
            "audio": "e879a7bf1e8855e7"
          },
          {
            "partner": [
              "Yes, we'll cover postage. Refunds usually take ten business days once we get the jacket.",
              "네, 배송비는 저희가 부담할게요. 물건을 받으면 환불까지 보통 영업일 기준 열흘이 걸려요."
            ],
            "goal": [
              "Explain you need another coat soon and ask whether they can speed things up.",
              "곧 다른 외투를 사야 해서 처리를 앞당길 수 있는지 물어보세요."
            ],
            "reply": [
              "I need to buy another coat before my trip. Is there any way to expedite the refund?",
              "여행 전에 다른 외투를 사야 해서요. 환불 처리를 앞당길 방법이 있을까요?"
            ],
            "tip": [
              "Expedite suits a service call. In a more casual exchange, could you speed that up? works too.",
              "expedite는 고객센터에 요청할 때 잘 어울려요. 더 편하게는 could you speed that up?이라고 해도 돼요."
            ],
            "id": "lex-services-advanced-v-expedite",
            "audio": "0bb8b91cfb1746c3"
          }
        ]
      }
    ]
  },
  {
    "id": "errands-bike",
    "title": [
      "Trying a secondhand bike",
      "중고 자전거 살펴보기"
    ],
    "setup": [
      "You're meeting a neighbor who's selling a folding bike for $180. You want to inspect it before deciding.",
      "이웃이 180달러에 내놓은 접이식 자전거를 보러 왔어요. 상태를 보고 살지 정하려고 해요."
    ],
    "first": {
      "partner": [
        "Here it is. Shall I show you how it folds?",
        "여기 있어요. 접는 법부터 보여 드릴까요?"
      ],
      "goal": [
        "Say yes and ask for a quick look at the bike first.",
        "좋다고 하면서 먼저 자전거를 잠깐 살펴봐도 될지 물어보세요."
      ],
      "reply": [
        "Yes, please. Mind if I give it a quick once-over first?",
        "네, 부탁드려요. 그전에 제가 잠깐 한번 살펴봐도 될까요?"
      ],
      "tip": [
        "A once-over suggests a quick visual check. Mind if I…? asks permission without much formality.",
        "a once-over는 눈으로 가볍게 훑어보는 거예요. mind if I…?는 격식을 차리지 않고 허락을 구할 때 좋아요."
      ],
      "id": "lex-housesitting-advanced-e-give-something-a-once-over",
      "audio": "64fbfd6898c46683"
    },
    "paths": [
      {
        "label": [
          "Negotiate a price",
          "가격 흥정하기"
        ],
        "turns": [
          {
            "partner": [
              "It rides well, although you'll probably want a new seat. This one's pretty worn.",
              "잘 굴러가긴 하는데 안장은 바꾸고 싶으실 거예요. 많이 낡았거든요."
            ],
            "goal": [
              "Use the cost of a new seat to open a discussion about price.",
              "안장 교체 비용을 이유로 가격 조정이 가능한지 물어보세요."
            ],
            "reply": [
              "Given what a new seat costs, is there any wiggle room on the price?",
              "새 안장 값도 드니까 가격을 조금 조정할 여지가 있을까요?"
            ],
            "tip": [
              "Asking about wiggle room lets the seller name a figure first.",
              "wiggle room이 있는지 먼저 물으면 판매자가 먼저 금액을 제시할 수 있어요."
            ],
            "id": "lex-plans-advanced-e-wiggle-room",
            "audio": "2113e910ef421e6b"
          },
          {
            "partner": [
              "I could do $170. What did you have in mind?",
              "170달러까지는 가능해요. 얼마쯤 생각하셨어요?"
            ],
            "goal": [
              "You had $150 in mind. Suggest the midpoint and offer to pay now.",
              "150달러를 생각했다고 밝히고, 중간 금액이면 지금 결제하겠다고 제안하세요."
            ],
            "reply": [
              "I was thinking $150. Could you meet me halfway at $160? I can pay you now.",
              "저는 150달러를 생각했어요. 중간인 160달러로 맞춰 주실 수 있을까요? 지금 바로 드릴게요."
            ],
            "tip": [
              "At plus a number makes your proposed compromise easy to accept or decline.",
              "at 뒤에 금액을 붙이면 타협안을 정확히 제시할 수 있어요."
            ],
            "id": "meet-halfway",
            "audio": "3a9f296256bbdb72"
          }
        ]
      },
      {
        "label": [
          "Check the fit first",
          "몸에 맞는지 확인하기"
        ],
        "turns": [
          {
            "partner": [
              "You're welcome to ride it around the block. How does the frame feel?",
              "동네 한 바퀴 타 보셔도 돼요. 자전거 크기는 어떠세요?"
            ],
            "goal": [
              "Explain your hesitation about the reach and accept the test ride.",
              "손잡이가 좀 멀어서 고민된다고 하고 시험 삼아 타 보겠다고 하세요."
            ],
            "reply": [
              "I'm still on the fence. The handlebars feel a bit far away, so I'd like to try riding it.",
              "아직 고민 중이에요. 손잡이가 좀 먼 느낌이라서 한번 타 보고 싶어요."
            ],
            "tip": [
              "Still on the fence keeps both options open while you gather more information.",
              "still on the fence라고 하면 더 확인해 보고 결정하겠다는 여지를 남길 수 있어요."
            ],
            "id": "on-the-fence",
            "audio": "1c7eec58f7783d98"
          },
          {
            "partner": [
              "How was the ride? That's as close as the handlebars get, I'm afraid.",
              "타 보니 어떠셨어요? 아쉽지만 손잡이는 그 이상 가깝게 조절이 안 돼요."
            ],
            "goal": [
              "Explain why the reach rules out a purchase and thank the seller.",
              "손잡이 거리 때문에 살 수 없다고 설명하고 판매자에게 감사하세요."
            ],
            "reply": [
              "I had to lean too far forward. That's a deal-breaker for me, but thanks for letting me try it.",
              "상체를 너무 앞으로 숙여야 하더라고요. 그 점 때문에 저는 못 살 것 같아요. 그래도 타 보게 해 주셔서 감사해요."
            ],
            "tip": [
              "For me frames the issue as a matter of fit and avoids criticizing the bike.",
              "for me를 붙이면 자전거를 흠잡는 느낌을 줄이고 내게 안 맞는다는 점을 강조할 수 있어요."
            ],
            "id": "lex-opinions-upper-v-a-deal-breaker",
            "audio": "7fad235510d48c07"
          }
        ]
      }
    ]
  },
  {
    "id": "errands-last-train",
    "title": [
      "The last train is canceled",
      "막차가 취소됐을 때"
    ],
    "setup": [
      "Your last train to the coast has been canceled. Ask a station employee how to get to your hotel.",
      "해안 도시로 가는 막차가 취소됐어요. 역 직원에게 호텔까지 갈 방법을 물어보세요."
    ],
    "first": {
      "partner": [
        "Were you booked on the canceled train? Where do you need to get to?",
        "취소된 열차를 예약하셨나요? 어디까지 가셔야 해요?"
      ],
      "goal": [
        "Confirm your booking and explain that you have no other way to reach your hotel in Brighton.",
        "그 열차를 예약했고 브라이턴에 있는 호텔까지 갈 다른 교통편이 없다고 설명하세요."
      ],
      "reply": [
        "Yes, and I'm a bit stranded. My hotel's in Brighton and that was my only way there.",
        "네, 그래서 발이 묶였어요. 호텔이 브라이턴에 있는데 그게 유일한 교통편이었거든요."
      ],
      "tip": [
        "I'm a bit stranded is an understated way to signal you need practical help.",
        "I'm a bit stranded라고 하면 난감해서 도움이 필요하다는 뜻을 차분하게 전할 수 있어요."
      ],
      "id": "lex-transport-advanced-v-stranded",
      "audio": "f1da1f1571a335a6"
    },
    "paths": [
      {
        "label": [
          "Find a way there tonight",
          "오늘 밤 안에 도착하기"
        ],
        "turns": [
          {
            "partner": [
              "There's a bus to the next town, but it stops eight miles short of Brighton.",
              "옆 동네까지 가는 버스는 있는데 브라이턴까지 8마일을 남겨 두고 운행이 끝나요."
            ],
            "goal": [
              "Ask whether a taxi is available for the final stretch.",
              "남은 구간은 택시로 갈 수 있는지 물어보세요."
            ],
            "reply": [
              "Could I get a taxi there for the last leg, or should I book one now?",
              "마지막 구간은 거기 가서 택시를 잡을 수 있을까요, 아니면 지금 예약해야 할까요?"
            ],
            "tip": [
              "A leg is one section of a trip. For the last leg works even if you switch to another form of transport.",
              "leg는 여정의 한 구간이에요. 마지막에 교통수단을 바꿔도 for the last leg라고 할 수 있어요."
            ],
            "id": "lex-airports-advanced-e-the-last-leg",
            "audio": "948d2777d1313712"
          },
          {
            "partner": [
              "I'd book now. If you pay the driver yourself, make sure you keep the receipt.",
              "지금 예약하는 게 좋겠어요. 기사님께 직접 결제하시면 영수증을 꼭 챙기세요."
            ],
            "goal": [
              "Check whether the rail company will pay you back and how to apply.",
              "철도 회사가 택시비를 돌려주는지, 신청은 어떻게 하는지 확인하세요."
            ],
            "reply": [
              "Will the rail company reimburse me for the taxi? If so, where do I send the receipt?",
              "철도 회사에서 택시비를 돌려주나요? 그렇다면 영수증은 어디로 보내면 될까요?"
            ],
            "tip": [
              "Reimburse me for names both the person who paid and the expense. Asking first leaves the policy open.",
              "reimburse me for 뒤에 비용 항목을 붙여요. 질문으로 확인하면 보상 여부를 미리 단정하지 않게 돼요."
            ],
            "id": "lex-boundaries-advanced-v-reimburse",
            "audio": "8fd606eef2f0c901"
          }
        ]
      },
      {
        "label": [
          "Stay near the station",
          "역 근처에서 하룻밤 보내기"
        ],
        "turns": [
          {
            "partner": [
              "The first direct train tomorrow leaves at six. Do you have anywhere to stay here?",
              "내일 첫 직행 열차는 여섯 시에 출발해요. 이 근처에 묵을 곳이 있으세요?"
            ],
            "goal": [
              "Say you'll call a nearby friend to see whether you can stay over.",
              "근처 친구에게 하룻밤 재워 줄 수 있는지 전화해 보겠다고 하세요."
            ],
            "reply": [
              "A friend lives nearby. I'll call and see if she can put me up for the night.",
              "근처에 사는 친구가 있어요. 전화해서 하룻밤 재워 줄 수 있는지 물어볼게요."
            ],
            "tip": [
              "The host puts someone up. As the guest, put me up is the form you want.",
              "재워 주는 사람이 주어예요. 내가 손님이라면 put me up이라고 하면 돼요."
            ],
            "id": "lex-hosting-advanced-e-put-someone-up-for-the-night",
            "audio": "76275d031cd319a3"
          },
          {
            "partner": [
              "Your ticket's valid tomorrow. Here's a note confirming tonight's cancellation.",
              "그 표는 내일도 쓸 수 있어요. 오늘 밤 운행이 취소됐다는 확인서도 드릴게요."
            ],
            "goal": [
              "Ask about applying for compensation once your journey is over.",
              "여행을 마친 뒤 지연 보상을 신청할 수 있는지 물어보세요."
            ],
            "reply": [
              "Thanks. Can I use this note to put in a delay claim once I get to Brighton?",
              "감사합니다. 브라이턴에 도착한 뒤 이 확인서로 지연 보상을 신청할 수 있나요?"
            ],
            "tip": [
              "Put in means submit here. Once I get there makes the timing of your question clear.",
              "여기서 put in은 제출한다는 뜻이에요. once I get there를 붙이면 언제 신청하려는지 분명해져요."
            ],
            "id": "lex-trains-advanced-e-put-in-a-delay-claim",
            "audio": "aa81bf0dd66987cf"
          }
        ]
      }
    ]
  },
  {
    "id": "errands-noisy-room",
    "title": [
      "A hotel room above the music",
      "공연 소리가 들리는 호텔 방"
    ],
    "setup": [
      "It's the second evening of your hotel stay. Music from the bar downstairs has started again. Call the front desk.",
      "호텔에 묵는 두 번째 저녁이에요. 아래층 바에서 또 음악 소리가 들려 프런트에 전화했어요."
    ],
    "first": {
      "partner": [
        "Front desk. Is everything all right in your room?",
        "프런트입니다. 객실 이용에 불편한 점이 있으신가요?"
      ],
      "goal": [
        "Explain how badly you slept last night and what's happening again.",
        "어젯밤에 얼마나 못 잤는지 말하고 같은 문제가 다시 생겼다고 설명하세요."
      ],
      "reply": [
        "I didn't sleep a wink last night because of the music downstairs. It's started up again.",
        "아래층 음악 때문에 어젯밤에 한숨도 못 잤어요. 지금 또 시작됐네요."
      ],
      "tip": [
        "Didn't sleep a wink is emphatic. Save it for a genuinely terrible night.",
        "didn't sleep a wink는 한숨도 못 잤다는 강한 표현이에요. 정말 잠을 설친 날에 잘 어울려요."
      ],
      "id": "lex-wellbeing-upper-e-not-sleep-a-wink",
      "audio": "bb50581997f1a842"
    },
    "paths": [
      {
        "label": [
          "Ask to change rooms",
          "객실 변경 요청하기"
        ],
        "turns": [
          {
            "partner": [
              "The band plays until midnight. Would you like me to check our other rooms?",
              "밴드가 자정까지 연주합니다. 다른 객실이 있는지 알아봐 드릴까요?"
            ],
            "goal": [
              "Ask specifically about a room away from the street.",
              "거리 반대편에 비어 있는 방이 있는지 구체적으로 물어보세요."
            ],
            "reply": [
              "Yes, please. Do you have a vacancy at the back of the hotel, away from the street?",
              "네, 부탁드려요. 거리에서 떨어진 호텔 뒤쪽에 빈방이 있을까요?"
            ],
            "tip": [
              "Do you have a vacancy? asks about availability. Adding a location helps the staff narrow the search.",
              "do you have a vacancy?는 빈방이 있는지 묻는 말이에요. 원하는 위치도 덧붙이면 직원이 방을 찾기 쉬워요."
            ],
            "id": "lex-travel-upper-v-a-vacancy",
            "audio": "2af24100f7755afb"
          },
          {
            "partner": [
              "There's a quiet room at the back. It's smaller and has no balcony. Would that work?",
              "뒤쪽에 조용한 방이 하나 있어요. 방이 더 작고 발코니도 없는데 괜찮으세요?"
            ],
            "goal": [
              "Accept the smaller room because sleep matters more than space.",
              "넓이보다 잠이 중요하니 작은 방으로 옮기겠다고 하세요."
            ],
            "reply": [
              "That's a trade-off I'm happy to make. I'd much rather get some sleep. When can I move?",
              "그 정도는 기꺼이 감수할게요. 잠을 좀 자는 게 훨씬 더 중요하거든요. 언제 옮길 수 있을까요?"
            ],
            "tip": [
              "That's a trade-off I'm happy to make accepts a drawback without asking for another concession.",
              "이렇게 말하면 아쉬운 점을 알고도 기꺼이 받아들인다는 뜻이 돼요."
            ],
            "id": "lex-work-advanced-v-a-trade-off",
            "audio": "af1c0accef149cde"
          }
        ]
      },
      {
        "label": [
          "Stay and ask for help",
          "방에 머물며 도움 요청하기"
        ],
        "turns": [
          {
            "partner": [
              "We can speak to the bar, and we also have earplugs. Would you like some?",
              "바에 얘기해 볼 수 있고 귀마개도 있습니다. 좀 드릴까요?"
            ],
            "goal": [
              "Accept the earplugs for partial relief and still ask them to speak to the bar.",
              "귀마개도 어느 정도 도움이 되겠지만 바에도 얘기해 달라고 하세요."
            ],
            "reply": [
              "Yes, thanks. They might take the edge off, but could you speak to the bar as well?",
              "네, 감사합니다. 조금은 나아지겠지만 바에도 얘기해 주실 수 있을까요?"
            ],
            "tip": [
              "Might take the edge off acknowledges some relief while leaving the main request on the table.",
              "might take the edge off라고 하면 조금 나아질 수 있다고 인정하면서도 원래 요청을 이어 갈 수 있어요."
            ],
            "id": "lex-outdoors-advanced-e-take-the-edge-off",
            "audio": "30d13ab47ae96f5e"
          },
          {
            "partner": [
              "I'll call them now. If it helps, you can also check out two hours later tomorrow.",
              "지금 바로 연락해 볼게요. 도움이 되신다면 내일 퇴실 시간도 두 시간 늦춰 드릴 수 있어요."
            ],
            "goal": [
              "Accept the extra rest if there's no additional charge. Check that politely.",
              "추가 비용이 없다면 더 쉬고 싶다고 말하고 요금 여부를 정중히 확인하세요."
            ],
            "reply": [
              "That would really help. Just to check, would the late checkout be complimentary?",
              "그러면 정말 좋겠어요. 혹시 늦게 퇴실하는 건 무료일까요?"
            ],
            "tip": [
              "Complimentary is a polite hotel word for free. Just to check makes the price question feel routine.",
              "호텔에서 무료인지 정중하게 물을 때 complimentary를 써요. just to check를 앞에 두면 가볍게 확인하는 느낌이 나요."
            ],
            "id": "lex-travel-upper-v-complimentary",
            "audio": "841e2e71d50b1ad1"
          }
        ]
      }
    ]
  },
  {
    "id": "errands-birthday-bill",
    "title": [
      "The bill at a birthday dinner",
      "생일 저녁 식사비 정리하기"
    ],
    "setup": [
      "Four of you have just finished dinner for Jo's birthday. You're quietly discussing the bill with the friend next to you.",
      "네 명이 조의 생일을 맞아 저녁을 먹었어요. 옆에 앉은 친구와 작은 소리로 식사비 얘기를 나누고 있어요."
    ],
    "first": {
      "partner": [
        "Here's the total. How do you want to handle this?",
        "총액이 이만큼이야. 어떻게 나눌까?"
      ],
      "goal": [
        "Ask to see a breakdown before you decide how to pay.",
        "어떻게 낼지 정하기 전에 주문 내역부터 보고 싶다고 하세요."
      ],
      "reply": [
        "Could I see the itemized bill first? I want to check what we ordered.",
        "항목별로 나온 계산서부터 볼 수 있을까? 우리가 뭘 시켰는지 확인해 보려고."
      ],
      "tip": [
        "An itemized bill lists each charge separately. In a US restaurant you might also hear itemized check.",
        "itemized bill은 항목마다 가격이 따로 적힌 계산서예요. 미국 식당에서는 itemized check라고도 해요."
      ],
      "id": "lex-services-advanced-v-itemized",
      "audio": "06f46b057d5107f0"
    },
    "paths": [
      {
        "label": [
          "Question a charge",
          "청구 내역 확인하기"
        ],
        "turns": [
          {
            "partner": [
              "Here you go. Does the total look right to you?",
              "여기 있어. 네가 보기에도 금액이 맞는 것 같아?"
            ],
            "goal": [
              "Point out that you ordered two desserts but were charged for three. Avoid blaming the server.",
              "디저트는 두 개만 시켰는데 세 개로 적혀 있다고 직원 탓을 하지 않고 짚어 주세요."
            ],
            "reply": [
              "I think there's a discrepancy here. It says three desserts, but we only had two. Could we check with the server?",
              "여기 내역이 좀 안 맞는 것 같아. 디저트가 세 개로 찍혔는데 우린 두 개만 먹었잖아. 직원한테 확인해 볼까?"
            ],
            "tip": [
              "I think there's a discrepancy sounds measured. With friends, these numbers look a bit off works too.",
              "I think there's a discrepancy는 차분하게 차이를 짚는 말이에요. 친구끼리는 these numbers look a bit off라고 해도 자연스러워요."
            ],
            "id": "lex-work-advanced-v-a-discrepancy",
            "audio": "37fa3bc6320e3efa"
          },
          {
            "partner": [
              "Good catch. They took the extra dessert off. Shall I add twenty percent now?",
              "잘 봤네. 디저트 하나 빼 줬어. 이제 20퍼센트 더해서 내면 될까?"
            ],
            "goal": [
              "Ask whether a tip is already included and suggest checking the bottom of the bill.",
              "팁이 이미 포함돼 있는지 계산서 아래쪽을 확인하자고 하세요."
            ],
            "reply": [
              "Hang on, is the gratuity already included? Let's check the bottom before we add anything.",
              "잠깐, 팁이 이미 들어가 있는 거 아니야? 더 내기 전에 맨 아래부터 보자."
            ],
            "tip": [
              "Gratuity is a word you may see printed on a bill. In everyday conversation, tip is more common.",
              "gratuity는 계산서에서 자주 보는 표현이에요. 평소 대화에서는 tip이라고 더 많이 해요."
            ],
            "id": "lex-dining-advanced-v-gratuity",
            "audio": "ab9582b36442f457"
          }
        ]
      },
      {
        "label": [
          "Treat the birthday guest",
          "생일인 친구 몫 내주기"
        ],
        "turns": [
          {
            "partner": [
              "Here you go. Jo's reaching for her wallet. Are we treating her?",
              "여기 있어. 조가 지갑 꺼내려고 하는데 우리끼리 내 줄 거지?"
            ],
            "goal": [
              "Propose that the other three guests each contribute to Jo's share.",
              "조를 뺀 세 명이 조금씩 보태서 조 몫을 내자고 하세요."
            ],
            "reply": [
              "Let's each chip in for Jo's share. It'll be a nice surprise.",
              "우리 셋이 조금씩 보태서 조 몫을 내자. 조가 깜짝 놀라서 좋아할 거야."
            ],
            "tip": [
              "Chip in for names what the money will pay for. Each makes the shared effort explicit.",
              "chip in for 뒤에는 돈을 모아 낼 대상을 넣어요. each를 붙이면 각자 보태자는 뜻이 분명해져요."
            ],
            "id": "lex-money-upper-e-chip-in",
            "audio": "041d04c88eb372a1"
          },
          {
            "partner": [
              "Good idea. Want me to put the whole thing on my card?",
              "좋아. 일단 내가 카드로 전부 긁을까?"
            ],
            "goal": [
              "Accept and suggest paying your friend back later so Jo doesn't have to wait.",
              "그러자고 하고 조가 기다리지 않게 나중에 정산하자고 하세요."
            ],
            "reply": [
              "Thanks, that'd be great. Let's settle up later so Jo doesn't have to sit through the math.",
              "고마워, 그러면 좋겠다. 조가 우리 계산 끝날 때까지 기다리지 않게 정산은 나중에 하자."
            ],
            "tip": [
              "Let's settle up later makes it clear you still intend to pay your share.",
              "let's settle up later라고 하면 지금 대신 내 달라는 거고 자기 몫은 나중에 주겠다는 뜻이 분명해요."
            ],
            "id": "lex-money-upper-e-settle-up",
            "audio": "1982d76c20822624"
          }
        ]
      }
    ]
  },
  {
    "id": "errands-supper",
    "title": [
      "Dinner at a friend's place",
      "친구 집 저녁 초대"
    ],
    "setup": [
      "A friend is planning Saturday dinner. Cream usually upsets your stomach, so you want to mention it while the menu is still flexible.",
      "친구가 토요일 저녁에 초대했어요. 크림을 먹으면 속이 불편해서 메뉴가 정해지기 전에 말하려고 해요."
    ],
    "first": {
      "partner": [
        "I was thinking of making mushroom pasta. Is there anything you don't eat?",
        "버섯 파스타를 할까 하는데 혹시 안 먹는 거 있어?"
      ],
      "goal": [
        "Say you like mushrooms and tactfully explain your trouble with cream.",
        "버섯은 좋아하지만 크림을 먹으면 속이 불편하다고 부드럽게 설명하세요."
      ],
      "reply": [
        "I love mushrooms. Cream doesn't really agree with me, though, so I wanted to mention that before you shop.",
        "버섯은 정말 좋아해. 다만 크림이 나랑 좀 안 맞아서 네가 장 보기 전에 얘기해 두려고."
      ],
      "tip": [
        "Doesn't really agree with me lets you mention digestive discomfort without going into detail.",
        "doesn't really agree with me라고 하면 증상을 자세히 말하지 않고도 속에 잘 안 맞는다고 전할 수 있어요."
      ],
      "id": "lex-dining-upper-e-not-agree-with-someone",
      "audio": "ab427cc8f4684f52"
    },
    "paths": [
      {
        "label": [
          "Adapt the pasta",
          "파스타 조리법 바꾸기"
        ],
        "turns": [
          {
            "partner": [
              "I usually add cream at the end. Would you be happy with a different sauce?",
              "보통 마지막에 크림을 넣는데 다른 소스로 해도 괜찮겠어?"
            ],
            "goal": [
              "Suggest a small change using olive oil and ask whether that would be easy.",
              "올리브유를 쓰는 쪽으로 조금만 바꾸면 어떨지, 번거롭진 않을지 물어보세요."
            ],
            "reply": [
              "Could we tweak it a little and use olive oil instead? Would that be easy enough?",
              "올리브유를 쓰는 쪽으로 살짝만 바꿔 볼까? 그렇게 해도 어렵지 않겠어?"
            ],
            "tip": [
              "Could we tweak it? suggests you like the basic idea and only want a small adjustment.",
              "could we tweak it?이라고 하면 기본 아이디어는 좋고 조금만 조정하고 싶다는 느낌이에요."
            ],
            "id": "lex-hosting-upper-v-tweak",
            "audio": "32cf3eaf0917bbc9"
          },
          {
            "partner": [
              "Easy. I could add some lemon too. Shall I squeeze in a whole one?",
              "쉽지. 레몬도 좀 넣을까 하는데 한 개 다 짜 넣을까?"
            ],
            "goal": [
              "Suggest starting with a little so the mushroom flavor still comes through.",
              "버섯 맛이 묻히지 않도록 레몬은 조금씩 넣어 보자고 하세요."
            ],
            "reply": [
              "Maybe just a squeeze to start with? A whole lemon might overpower the mushrooms.",
              "일단 살짝만 짜 넣어 볼까? 한 개를 다 넣으면 레몬 맛에 버섯 맛이 묻힐 것 같아."
            ],
            "tip": [
              "Might turns a strong judgment about flavor into a gentle suggestion.",
              "might를 넣으면 맛이 너무 강할 거라고 단정하지 않고 조심스럽게 의견을 낼 수 있어요."
            ],
            "id": "lex-pets-advanced-v-overpower",
            "audio": "ef0bf67625207d2c"
          }
        ]
      },
      {
        "label": [
          "Offer to bring food",
          "음식을 가져가겠다고 제안하기"
        ],
        "turns": [
          {
            "partner": [
              "I could make a second dish, but I'm working until six that day.",
              "다른 요리를 하나 더 해도 되긴 하는데 그날 여섯 시까지 일해."
            ],
            "goal": [
              "Offer to bring a main dish everyone can share so your friend has less to do.",
              "친구의 일을 덜어 주려고 다 같이 먹을 메인 요리를 가져가겠다고 하세요."
            ],
            "reply": [
              "Let me take some of the work off your plate. I'll bring a big tray of roast chicken and potatoes for everyone.",
              "내가 일 좀 덜어 줄게. 다 같이 먹게 닭고기랑 감자를 한 판 가득 구워 갈게."
            ],
            "tip": [
              "Name the task or workload before off your plate. Following up with a concrete offer makes it easier to say yes.",
              "off your plate 앞에 대신 맡을 일이나 부담을 넣어요. 구체적으로 뭘 할지도 말하면 상대가 제안을 받기 편해져요."
            ],
            "id": "lex-friends-upper-e-take-something-off-someones-plate",
            "audio": "9c985963b0c5053d"
          },
          {
            "partner": [
              "That sounds wonderful. I'll make a salad. Should we bother with dessert?",
              "정말 좋겠다. 난 샐러드를 할게. 디저트도 준비해야 할까?"
            ],
            "goal": [
              "Offer to buy a fruit dessert from the bakery as your treat.",
              "빵집에서 과일 디저트를 사 가겠다고 흔쾌히 제안하세요."
            ],
            "reply": [
              "I'll spring for a fruit pie from the bakery. You just bring out the forks.",
              "빵집에서 과일 파이는 내가 사 갈게. 넌 포크만 꺼내 놔."
            ],
            "tip": [
              "I'll spring for it is a casual, especially American way to offer to pay for a treat.",
              "I'll spring for it은 특히 미국에서 내가 한턱내겠다고 편하게 말할 때 써요."
            ],
            "id": "lex-dining-advanced-e-spring-for",
            "audio": "9fc3b854b58c0a13"
          }
        ]
      }
    ]
  },
  {
    "id": "errands-book-drive",
    "title": [
      "Getting books to the donation drive",
      "동네 기부 행사에 책 나르기"
    ],
    "setup": [
      "You promised to deliver three boxes of books to the community hall today. Your ride fell through. You run into a neighbor in the lobby.",
      "오늘 동네 회관에 책 세 상자를 가져다주기로 했는데 태워 주기로 한 사람이 못 오게 됐어요. 로비에서 이웃을 만났어요."
    ],
    "first": {
      "partner": [
        "Morning! Are those all for the book drive?",
        "안녕하세요! 그거 다 기부 행사에 가져갈 책이에요?"
      ],
      "goal": [
        "Say yes and explain why you're stuck with three heavy boxes.",
        "맞다고 하고 무거운 상자 세 개를 옮기기 난감해진 이유를 말하세요."
      ],
      "reply": [
        "They are. I'm in a bind, actually. My ride fell through and I can't carry all three boxes.",
        "네. 근데 좀 난감해졌어요. 태워 주기로 한 분이 못 오셔서 이 세 상자를 다 들고 갈 수가 없네요."
      ],
      "tip": [
        "When you need a small favor, I'm in a bit of a bind sounds gentler.",
        "작은 부탁을 앞두고 난처한 사정을 가볍게 말할 때는 I'm in a bit of a bind라고 하면 조금 더 부드러워요."
      ],
      "id": "lex-airports-advanced-e-in-a-bind",
      "audio": "58053ec31b444bb9"
    },
    "paths": [
      {
        "label": [
          "Borrow a cart",
          "손수레 빌리기"
        ],
        "turns": [
          {
            "partner": [
              "I've got a folding cart in my garage if you want to walk them over.",
              "걸어서 가져가실 거면 저희 차고에 접이식 손수레가 있어요."
            ],
            "goal": [
              "Accept and explain why the cart would be useful on the way.",
              "빌리겠다고 하고 가는 길에 손수레가 왜 유용할지 설명하세요."
            ],
            "reply": [
              "That would be really handy, especially on the hill. Could I borrow it for an hour?",
              "그러면 정말 요긴하겠어요. 특히 언덕에서요. 한 시간만 빌려도 될까요?"
            ],
            "tip": [
              "That would be handy warmly acknowledges the usefulness of an offer before you discuss details.",
              "that would be handy로 먼저 제안이 반갑다는 걸 전하고 구체적인 얘기를 이어 가면 자연스러워요."
            ],
            "id": "lex-recycling-advanced-v-handy",
            "audio": "83c56806b1e57483"
          },
          {
            "partner": [
              "Sure. I'll be in the garden when you get back. Could you bring it there?",
              "그럼요. 돌아오실 때쯤 전 정원에 있을 거예요. 거기로 가져다주실래요?"
            ],
            "goal": [
              "Confirm that you'll stop at the garden with the cart on your way back.",
              "돌아오는 길에 손수레를 가지고 정원에 잠깐 들르겠다고 하세요."
            ],
            "reply": [
              "Of course. I'll swing by the garden with it on my way back. Thanks again.",
              "그럼요. 돌아오는 길에 손수레 들고 정원에 잠깐 들를게요. 다시 한번 감사해요."
            ],
            "tip": [
              "Swing by suggests a brief, informal visit. On my way back tells your neighbor roughly when to expect you.",
              "swing by는 가볍게 잠깐 들른다는 말이에요. on my way back을 덧붙이면 언제쯤 갈지도 전할 수 있어요."
            ],
            "id": "lex-plans-upper-e-swing-by",
            "audio": "ebcdae6f00086940"
          }
        ]
      },
      {
        "label": [
          "Accept a lift",
          "차로 옮겨 주겠다는 제안 받기"
        ],
        "turns": [
          {
            "partner": [
              "I'm driving past the hall in ten minutes. I could take you and the books.",
              "십 분 뒤에 차로 회관 앞을 지나가요. 책이랑 같이 태워 드릴 수 있어요."
            ],
            "goal": [
              "Accept the offer gratefully and say where you'll wait.",
              "고맙게 제안을 받아들이고 어디서 기다릴지 말하세요."
            ],
            "reply": [
              "I'd love to take you up on that offer. Thanks! I'll wait by the front doors.",
              "그렇게 해 주시면 정말 좋겠어요. 고마워요! 정문 앞에서 기다릴게요."
            ],
            "tip": [
              "After a clear offer, you can shorten this to I'll take you up on that.",
              "바로 앞에서 무슨 제안인지 나왔다면 I'll take you up on that으로 줄여도 돼요."
            ],
            "id": "take-up-on",
            "audio": "7bf93664584b0974"
          },
          {
            "partner": [
              "Great. I'll just get these plant pots into the garage first. Then there's room in the car.",
              "좋아요. 일단 이 화분들을 차고에 옮겨 놓을게요. 그래야 차에 자리가 나거든요."
            ],
            "goal": [
              "Offer to help your neighbor move the pots right now.",
              "지금 화분 옮기는 걸 도와드리겠다고 하세요."
            ],
            "reply": [
              "Let me lend a hand with those. Which ones should I take first?",
              "제가 화분 옮기는 걸 좀 도와드릴게요. 뭐부터 들면 될까요?"
            ],
            "tip": [
              "Lend a hand with names the task. A concrete follow-up makes the offer easy to accept.",
              "lend a hand with 뒤에 도울 일을 붙여요. 뭐부터 하면 될지 바로 물으면 상대가 부탁하기 편해져요."
            ],
            "id": "lex-hosting-upper-e-lend-a-hand",
            "audio": "db4137241f64f91b"
          }
        ]
      }
    ]
  },
  {
    "id": "errands-cake-name",
    "title": [
      "The wrong name on the cake",
      "케이크에 이름이 잘못 적혔을 때"
    ],
    "setup": [
      "You're collecting a birthday cake on the way to a party. The message says Nina, but your friend's name is Mina.",
      "생일 파티에 가는 길에 케이크를 찾으러 왔어요. 친구 이름은 미나인데 케이크에는 니나라고 적혀 있어요."
    ],
    "first": {
      "partner": [
        "Here's your cake. Would you like to check the message before I close the box?",
        "주문하신 케이크입니다. 상자 닫기 전에 문구 한번 확인하시겠어요?"
      ],
      "goal": [
        "Point out the wrong first letter without assigning blame.",
        "누구 탓인지 따지지 않고 첫 글자가 틀렸다고 알려 주세요."
      ],
      "reply": [
        "I think there's been a mix-up. It says Nina, but it should be Mina, with an M.",
        "착오가 있었나 봐요. 니나라고 쓰여 있는데 미나여야 해요. 첫 글자가 M이에요."
      ],
      "tip": [
        "There's been a mix-up identifies a problem without claiming to know who caused it.",
        "there's been a mix-up이라고 하면 누가 실수했는지 단정하지 않고 문제를 짚을 수 있어요."
      ],
      "id": "lex-stories-upper-v-a-mix-up",
      "audio": "c558d06be7fd22e8"
    },
    "paths": [
      {
        "label": [
          "Wait for a correction",
          "수정될 때까지 기다리기"
        ],
        "turns": [
          {
            "partner": [
              "I'm sorry about that. Our decorator can redo the lettering if you can wait.",
              "죄송합니다. 기다리실 수 있으면 담당자가 글씨를 다시 써 드릴 수 있어요."
            ],
            "goal": [
              "Explain that you need to leave soon and ask if ten minutes is enough.",
              "곧 출발해야 한다고 말하고 10분이면 가능한지 물어보세요."
            ],
            "reply": [
              "I'm a bit pressed for time. Could you have it ready in ten minutes?",
              "제가 시간이 좀 빠듯해서요. 10분 안에 해 주실 수 있을까요?"
            ],
            "tip": [
              "A bit softens the urgency. Giving a specific time helps the other person answer honestly.",
              "a bit을 넣으면 재촉하는 느낌이 줄어요. 가능한 시간을 구체적으로 말하면 상대도 맞출 수 있을지 판단하기 쉬워요."
            ],
            "id": "lex-plans-upper-e-pressed-for-time",
            "audio": "0000b0c8d1eaf65c"
          },
          {
            "partner": [
              "Yes, we can. I'll write down Mina now and show you the cake again before we box it.",
              "네, 가능해요. 미나라고 적어 두고 포장 전에 케이크를 다시 보여 드릴게요."
            ],
            "goal": [
              "Thank the staff for fixing the mistake and say you'll wait nearby.",
              "바로잡아 주는 데 감사를 표하고 근처에서 기다리겠다고 하세요."
            ],
            "reply": [
              "Thanks for putting it right so quickly. I'll wait over by the window.",
              "이렇게 빨리 바로잡아 주셔서 감사해요. 저쪽 창가에서 기다릴게요."
            ],
            "tip": [
              "Putting it right acknowledges the effort to fix the original mistake. Sorting it out is a more casual option.",
              "putting it right는 잘못된 부분을 바로잡아 준 점을 짚는 말이에요. 더 편하게는 sorting it out이라고 해도 돼요."
            ],
            "id": "lex-services-upper-e-put-something-right",
            "audio": "8d20bc78629eecb7"
          }
        ]
      },
      {
        "label": [
          "Find a faster solution",
          "더 빠른 방법 찾기"
        ],
        "turns": [
          {
            "partner": [
              "I'm sorry. The decorator's out on a delivery. Could you come back in an hour?",
              "죄송해요. 담당자가 배달을 나가서요. 한 시간 뒤에 다시 오실 수 있을까요?"
            ],
            "goal": [
              "Suggest covering the incorrect name with a plain chocolate decoration so you can leave now.",
              "지금 출발할 수 있게 글씨 없는 초콜릿 장식으로 잘못된 이름을 가리자고 제안하세요."
            ],
            "reply": [
              "I need to leave now. Is there a workaround? Maybe we could cover the name with a plain chocolate heart.",
              "지금 출발해야 해서요. 다른 방법이 없을까요? 글씨 없는 하트 초콜릿으로 이름을 가리면 어떨까요?"
            ],
            "tip": [
              "A workaround gets you past a problem when the ideal solution would take too long.",
              "a workaround는 원하는 대로 제대로 해결하기엔 시간이 부족할 때 쓸 수 있는 우회책이에요."
            ],
            "id": "lex-work-upper-v-a-workaround",
            "audio": "2a7665ff755d39d1"
          },
          {
            "partner": [
              "The heart fits perfectly. Would you like me to try writing her name on it myself?",
              "하트가 딱 맞네요. 제가 직접 그 위에 이름을 써 볼까요?"
            ],
            "goal": [
              "Politely say you're happy with the heart alone and ask them to pack the cake.",
              "하트만으로 충분하니 이대로 포장해 달라고 정중하게 말하세요."
            ],
            "reply": [
              "That's kind of you, but the heart looks lovely. Let's leave it at that. Could you box it up?",
              "말씀만으로도 감사해요. 하트가 참 예쁘네요. 이대로 할게요. 포장해 주시겠어요?"
            ],
            "tip": [
              "Let's leave it at that can sound final. A compliment first shows you're satisfied with the result.",
              "let's leave it at that은 딱 잘라 말하는 느낌이 날 수 있어요. 먼저 칭찬하면 결과가 마음에 들어서 이대로 하려는 뜻이 잘 전해져요."
            ],
            "id": "lex-plans-upper-e-leave-it-at-that",
            "audio": "0bf4b2d99c05ecc3"
          }
        ]
      }
    ]
  },
  {
    "id": "work-deadline",
    "title": [
      "A report due too soon",
      "보고서 마감일 조율하기"
    ],
    "setup": [
      "Your manager wants the full sales report on Friday. The last store sends its figures that afternoon.",
      "팀장은 금요일에 전체 매출 보고서를 원해요. 마지막 매장의 수치는 그날 오후에 도착해요."
    ],
    "first": {
      "partner": [
        "Can I tell the directors they'll have the full report by lunch on Friday?",
        "금요일 점심까지 전체 보고서를 드린다고 임원들께 말씀드려도 될까요?"
      ],
      "goal": [
        "Explain what's missing and ask whether the deadline can change.",
        "아직 못 받은 자료를 설명하고 마감 시간을 조정할 수 있는지 물어보세요."
      ],
      "reply": [
        "We'll still be missing the last store's numbers at lunch. Is there any wiggle room on timing?",
        "점심때까지는 마지막 매장 수치가 안 들어와요. 시간을 조금 조정할 여지가 있을까요?"
      ],
      "tip": [
        "“Is there any wiggle room on…?” invites a discussion before you suggest a new date.",
        "Is there any wiggle room on…?으로 여지를 먼저 확인한 뒤 새 일정을 제시해 보세요."
      ],
      "id": "lex-plans-advanced-e-wiggle-room",
      "audio": "f0b9cd80f026aef2"
    },
    "paths": [
      {
        "label": [
          "Keep Friday lunch",
          "금요일 점심에 맞추기"
        ],
        "turns": [
          {
            "partner": [
              "They need something for a one o'clock meeting. What could we give them by noon?",
              "한 시 회의에 쓸 자료가 필요하대요. 정오까지 뭘 드릴 수 있을까요?"
            ],
            "goal": [
              "Offer a shorter report covering the stores that have replied.",
              "이미 회신한 매장만 담은 짧은 보고서를 제안하세요."
            ],
            "reply": [
              "We could pare it down to a one-page summary of the stores we've heard from.",
              "일단 회신이 온 매장만 한 장으로 추려서 드릴 수 있어요."
            ],
            "tip": [
              "“Pare it down to” works well when you can name a concrete limit, such as one page.",
              "pare it down to 뒤에 한 장처럼 구체적인 범위를 붙이면 제안이 선명해져요."
            ],
            "id": "lex-shopping-upper-e-pare-something-down",
            "audio": "c124ee6f61f8b972"
          },
          {
            "partner": [
              "How do we keep anyone from quoting that total as the final figure?",
              "그 합계를 최종 수치로 인용하지 않게 하려면 어떻게 하죠?"
            ],
            "goal": [
              "Say how you'll label the figures and when the full version will follow.",
              "수치에 어떤 표시를 할지, 완성본은 언제 보낼지 알려 주세요."
            ],
            "reply": [
              "I'll label the figures as preliminary and send the full report on Monday morning.",
              "잠정 수치라고 표시하고 월요일 아침에 전체 보고서를 보내겠습니다."
            ],
            "tip": [
              "“Preliminary figures” signals that more information may change the numbers.",
              "preliminary figures는 추가 정보에 따라 수치가 바뀔 수 있다는 뜻이에요."
            ],
            "id": "lex-services-upper-v-preliminary",
            "audio": "269aee0b185f4204"
          }
        ]
      },
      {
        "label": [
          "Ask for Monday",
          "월요일로 미루기"
        ],
        "turns": [
          {
            "partner": [
              "They could wait if it means getting everything in one go. When could you finish?",
              "한 번에 다 받을 수 있다면 기다리실 수도 있어요. 언제 끝낼 수 있나요?"
            ],
            "goal": [
              "Suggest a new deadline that gives you time to check every total.",
              "합계를 전부 확인할 수 있도록 새 마감일을 제안하세요."
            ],
            "reply": [
              "Could we push the deadline back to Monday morning? That gives me time to check all the totals.",
              "마감을 월요일 오전으로 미룰 수 있을까요? 그러면 합계를 전부 확인할 시간이 생겨요."
            ],
            "tip": [
              "Use “back to Monday” for the new date or “back by a day” for the length of the delay.",
              "새 날짜는 back to Monday, 미루는 기간은 back by a day처럼 말해요."
            ],
            "id": "lex-plans-upper-e-push-something-back",
            "audio": "54ec8b3244401ae1"
          },
          {
            "partner": [
              "Monday works. Finance was counting on Friday's report, though.",
              "월요일로 하죠. 다만 재무팀은 금요일에 보고서가 나올 걸로 알고 있어요."
            ],
            "goal": [
              "Offer to warn Finance now and share an estimate if needed.",
              "재무팀에 지금 미리 알리고 필요하면 예상치도 주겠다고 하세요."
            ],
            "reply": [
              "I'll give Finance a heads-up now and see if they need an estimate for Friday.",
              "지금 재무팀에 미리 알려 주고 금요일에 쓸 예상치가 필요한지도 물어볼게요."
            ],
            "tip": [
              "“Give someone a heads-up” is a friendly workplace way to promise advance notice.",
              "give someone a heads-up은 동료에게 미리 귀띔해 주겠다고 할 때 쓰는 편한 표현이에요."
            ],
            "id": "lex-plans-advanced-e-give-someone-a-heads-up",
            "audio": "8a4cf120403e7a50"
          }
        ]
      }
    ]
  },
  {
    "id": "work-group-talk",
    "title": [
      "A partner who missed rehearsal",
      "발표 연습에 빠진 짝과 이야기하기"
    ],
    "setup": [
      "You and a classmate present tomorrow. You made the slides together, but your classmate missed today's practice.",
      "내일 친구와 함께 발표해요. 슬라이드는 같이 만들었는데 친구가 오늘 연습에 빠졌어요."
    ],
    "first": {
      "partner": [
        "I'm sorry I missed practice. My shift ran late, and I haven't even looked at the final slides.",
        "연습에 못 가서 미안해. 일이 늦게 끝나서 최종 슬라이드도 못 봤어."
      ],
      "goal": [
        "Recognize how busy they are, then ask what they can do tonight.",
        "상대가 많이 바쁜 걸 알아주고 오늘 밤에 어디까지 할 수 있을지 물어보세요."
      ],
      "reply": [
        "Sounds like you're swamped. How much time have you got tonight to go over our parts?",
        "정신없이 바빴나 보네. 오늘 밤에 각자 맡은 부분 맞춰 볼 시간 얼마나 돼?"
      ],
      "tip": [
        "“Sounds like…” lets you acknowledge the pressure without assuming you know the whole story.",
        "Sounds like로 시작하면 사정을 다 안다고 단정하지 않으면서도 공감할 수 있어요."
      ],
      "id": "lex-work-upper-v-swamped",
      "audio": "ed96c64643efba70"
    },
    "paths": [
      {
        "label": [
          "Offer practical help",
          "일부를 대신 맡아 주기"
        ],
        "turns": [
          {
            "partner": [
              "Maybe twenty minutes. I still need to shorten the introduction and practice the graphs.",
              "한 20분? 도입부도 줄여야 하고 그래프 설명도 연습해야 해."
            ],
            "goal": [
              "Offer to edit the opening so they can concentrate on the graphs.",
              "도입부는 내가 손볼 테니 그래프에 집중하라고 하세요."
            ],
            "reply": [
              "Let me take the intro off your plate. You can use that time to practice explaining the graphs.",
              "도입부는 내가 맡을게. 넌 그 시간에 그래프 설명을 연습해."
            ],
            "tip": [
              "Name the task between “take” and “off your plate” so the offer is easy to accept.",
              "take와 off your plate 사이에 대신할 일을 콕 집어 말하면 상대가 제안을 받아들이기 쉬워요."
            ],
            "id": "lex-friends-upper-e-take-something-off-someones-plate",
            "audio": "532e9e4332db8657"
          },
          {
            "partner": [
              "Thanks. Did anything change in the slides while I was at work?",
              "고마워. 나 일하는 동안 슬라이드에 바뀐 거 있어?"
            ],
            "goal": [
              "Offer a quick update and mention that you swapped two graphs.",
              "바뀐 내용을 짧게 알려 주겠다며 그래프 두 개의 순서를 바꿨다고 하세요."
            ],
            "reply": [
              "I'll bring you up to speed now. The main thing is I switched the order of the first two graphs.",
              "지금 바로 알려 줄게. 제일 큰 변화는 첫 두 그래프의 순서를 바꾼 거야."
            ],
            "tip": [
              "Follow “bring you up to speed” with the most important change first.",
              "bring you up to speed라고 한 뒤 가장 중요한 변경 사항부터 말해 주세요."
            ],
            "id": "lex-work-upper-e-bring-someone-up-to-speed",
            "audio": "dde114d6d675b61a"
          }
        ]
      },
      {
        "label": [
          "Ask for a fair split",
          "공평하게 나누자고 하기"
        ],
        "turns": [
          {
            "partner": [
              "Could you just present the whole thing? I'll stand up there with you and click through the slides.",
              "그냥 네가 발표 다 하면 안 돼? 난 옆에 서서 슬라이드 넘길게."
            ],
            "goal": [
              "Be firm about sharing the speaking and offer them the shorter section.",
              "발표는 둘이 나눠 해야 한다고 분명히 말하고 짧은 부분을 맡아 달라고 하세요."
            ],
            "reply": [
              "I need us both to pull our weight tomorrow. Could you at least present the two graphs?",
              "내일은 둘 다 자기 몫을 했으면 해. 그래프 두 개만이라도 네가 설명해 줄래?"
            ],
            "tip": [
              "“We both need to pull our weight” shares the expectation. “Pull your weight” on its own sounds like a rebuke.",
              "둘 다 하자는 뜻으로 we both를 넣어 보세요. Pull your weight만 말하면 질책처럼 들려요."
            ],
            "id": "lex-home-advanced-e-pull-your-weight",
            "audio": "d1256da0b98f7b22"
          },
          {
            "partner": [
              "Okay. Can you listen while I practice the first graph? I'm worried I'll lose my place.",
              "알겠어. 첫 그래프 설명 연습하는 동안 들어 줄래? 중간에 어디까지 했는지 잊을까 봐 걱정돼."
            ],
            "goal": [
              "Invite a step-by-step explanation and offer to prompt them if needed.",
              "차근차근 설명해 보라고 하고 막히면 힌트를 주겠다고 하세요."
            ],
            "reply": [
              "Sure. Walk me through the first graph, and I'll give you a hint if you get stuck.",
              "그럼. 첫 그래프부터 차근차근 설명해 봐. 막히면 내가 힌트를 줄게."
            ],
            "tip": [
              "“Walk me through…” invites someone to explain a process in order, at a pace you can follow.",
              "Walk me through…는 듣는 사람이 따라갈 수 있도록 순서대로 설명해 달라는 말이에요."
            ],
            "id": "lex-services-advanced-e-walk-someone-through-something",
            "audio": "fa1cfe3d42d7c7cf"
          }
        ]
      }
    ]
  },
  {
    "id": "work-shared-credit",
    "title": [
      "Whose idea was it?",
      "동료의 공로 챙기기"
    ],
    "setup": [
      "After a team meeting, a colleague congratulates you on the new booking system. Your teammate Hana designed it. You tested it.",
      "팀 회의가 끝나고 동료가 새 예약 시스템을 만들었다며 칭찬해요. 설계는 팀원 하나가 했고 나는 테스트를 맡았어요."
    ],
    "first": {
      "partner": [
        "Everyone loved your booking system. You must be pleased!",
        "다들 네가 만든 예약 시스템을 좋아하더라. 뿌듯하겠다!"
      ],
      "goal": [
        "Accept the compliment and make sure Hana gets her share of the praise.",
        "칭찬에 감사하면서 하나의 공도 알아줬으면 한다고 말하세요."
      ],
      "reply": [
        "Thanks! I did the testing, but Hana designed the whole thing. I'd love to see her get some recognition for that.",
        "고마워! 테스트는 내가 했는데 전체 설계는 하나가 했어. 그 점은 하나가 꼭 인정받았으면 좋겠어."
      ],
      "tip": [
        "“I'd love to see her get…” keeps the focus on your colleague's contribution without scolding the listener.",
        "I'd love to see her get…이라고 하면 상대를 나무라지 않고 동료의 기여에 초점을 맞출 수 있어요."
      ],
      "id": "lex-feedback-upper-v-recognition",
      "audio": "3b72d5b15386f955"
    },
    "paths": [
      {
        "label": [
          "Correct the team notes",
          "팀 회의록 바로잡기"
        ],
        "turns": [
          {
            "partner": [
              "Oh, I wrote the meeting notes as if you'd designed it. Should I send a correction?",
              "아, 회의록에 네가 설계한 것처럼 썼는데. 정정해서 보낼까?"
            ],
            "goal": [
              "Agree and ask for a brief factual correction.",
              "동의하고 사실관계만 짧게 바로잡아 달라고 하세요."
            ],
            "reply": [
              "Yes, let's set the record straight. A quick note saying Hana designed it and I tested it would be great.",
              "응, 제대로 바로잡자. 하나가 설계하고 내가 테스트했다고 짧게 알려 주면 좋겠어."
            ],
            "tip": [
              "“Let's” makes the correction a shared task, especially when someone has already admitted a mistake.",
              "상대가 이미 실수를 인정했다면 Let's로 시작해서 함께 바로잡자는 뜻을 전해 보세요."
            ],
            "id": "lex-stories-advanced-e-set-the-record-straight",
            "audio": "0751cf8cc6f3d4cc"
          },
          {
            "partner": [
              "I'll email everyone now. What about the copy on the shared drive?",
              "지금 다들한테 메일 보낼게. 공유 드라이브에 있는 파일은 어떻게 할까?"
            ],
            "goal": [
              "Volunteer to update the saved version yourself.",
              "저장된 문서는 내가 직접 고치겠다고 하세요."
            ],
            "reply": [
              "I'll amend the copy on the drive so anyone who reads it later sees the right names.",
              "나중에 읽는 사람도 이름을 정확히 볼 수 있게 드라이브에 있는 사본은 내가 수정할게."
            ],
            "tip": [
              "“Amend” suits an official record. “Fix the copy” sounds more casual between teammates.",
              "amend는 공식 기록을 수정할 때 잘 맞아요. 동료끼리 더 가볍게는 fix the copy라고 해도 돼요."
            ],
            "id": "lex-subscriptions-advanced-v-amend",
            "audio": "911c92e1cfdaaf73"
          }
        ]
      },
      {
        "label": [
          "Check with Hana first",
          "하나의 의사 먼저 확인하기"
        ],
        "turns": [
          {
            "partner": [
              "Hana hates being the center of attention. Should we ask what she'd prefer?",
              "하나는 사람들 시선이 쏠리는 걸 정말 싫어하잖아. 어떻게 하는 게 좋을지 물어볼까?"
            ],
            "goal": [
              "Agree to handle it quietly and offer to speak to her alone.",
              "조용히 처리하자는 데 동의하고 하나와 따로 이야기하겠다고 하세요."
            ],
            "reply": [
              "Good idea. Let's be discreet about it. I'll ask her when it's just the two of us.",
              "좋아. 조심스럽게 얘기하자. 둘만 있을 때 내가 물어볼게."
            ],
            "tip": [
              "“Be discreet about it” asks for tact and privacy. It's useful when the news belongs to someone else.",
              "be discreet about it은 남의 사정이니 주변에 알리지 않고 조심스럽게 다루자는 뜻이에요."
            ],
            "id": "lex-smalltalk-advanced-v-discreet",
            "audio": "837f10b067f3adae"
          },
          {
            "partner": [
              "If she'd rather skip a big announcement, how else could we give her credit?",
              "하나가 크게 알리는 걸 부담스러워하면 다른 방법으로 어떻게 공을 알려 줄 수 있을까?"
            ],
            "goal": [
              "Suggest naming her contribution in the written project summary.",
              "프로젝트 요약문에 하나가 맡은 일을 명시하자고 제안하세요."
            ],
            "reply": [
              "We could acknowledge her work in the project summary. One line about her design would do it.",
              "프로젝트 요약문에 하나의 공을 밝혀도 되겠다. 설계를 맡았다고 한 줄만 써도 충분할 거야."
            ],
            "tip": [
              "“Acknowledge her work” fits written reports. In a chat, you could also say “give her credit.”",
              "acknowledge her work는 보고서 얘기를 할 때 잘 어울려요. 편한 대화에서는 give her credit이라고 해도 돼요."
            ],
            "id": "lex-hosting-advanced-v-acknowledge",
            "audio": "299f978a2c6b78df"
          }
        ]
      }
    ]
  },
  {
    "id": "work-garden-reading",
    "title": [
      "Rain on story day",
      "비 예보가 있는 동네 낭독회"
    ],
    "setup": [
      "You're organizing a children's reading in the library garden with another volunteer. Rain is forecast for Saturday.",
      "다른 자원봉사자와 함께 도서관 정원에서 어린이 낭독회를 준비하고 있어요. 행사 당일인 토요일에 비 예보가 떴어요."
    ],
    "first": {
      "partner": [
        "The forecast just changed. What happens if it's pouring when the families arrive?",
        "방금 예보가 바뀌었어요. 가족들이 도착할 때 비가 쏟아지면 어쩌죠?"
      ],
      "goal": [
        "Suggest reserving the library hall in case you need it.",
        "만일에 대비해 도서관 강당을 예약해 두자고 하세요."
      ],
      "reply": [
        "Could we book the library hall as a backup? Then we'd have somewhere dry to go.",
        "도서관 강당을 예비 장소로 예약해 둘까요? 그러면 비를 피해 들어갈 곳이 생기잖아요."
      ],
      "tip": [
        "“As a backup” makes it clear the alternative is there if needed. The original plan is still possible.",
        "as a backup이라고 하면 원래 계획도 가능하지만 혹시 몰라 대안을 마련한다는 뜻이에요."
      ],
      "id": "lex-housesitting-advanced-v-backup",
      "audio": "40916fa6bd0c0dd1"
    },
    "paths": [
      {
        "label": [
          "Move indoors now",
          "지금 실내 행사로 바꾸기"
        ],
        "turns": [
          {
            "partner": [
              "The hall's free. Let's move indoors now so families know where to go. How do we reach everyone?",
              "강당이 비어 있대요. 가족들이 장소를 알 수 있게 지금 실내로 바꾸죠. 다들한테 어떻게 알릴까요?"
            ],
            "goal": [
              "Offer two ways to spread the news to families.",
              "가족들에게 장소 변경을 알릴 방법을 두 가지 제안하세요."
            ],
            "reply": [
              "I can get the word out through the parents' chat and put a sign on the garden gate.",
              "학부모 단체 채팅방에 알리고 정원 입구에도 안내문을 붙일게요."
            ],
            "tip": [
              "“Get the word out” works for reaching a whole group. Add “through” to name the channel.",
              "여러 사람에게 소식을 퍼뜨린다고 할 때 get the word out을 써요. through 뒤에 알릴 경로를 붙이면 돼요."
            ],
            "id": "lex-neighborhood-upper-e-get-the-word-out",
            "audio": "fd1b58af48e783c7"
          },
          {
            "partner": [
              "The librarian says the hall has to be spotless by noon. Can we manage that?",
              "사서 선생님이 정오까지 강당을 깨끗이 비워 달라시네요. 가능할까요?"
            ],
            "goal": [
              "Say yes if a few parents can help tidy up afterward.",
              "행사 뒤에 학부모 몇 분이 정리를 도와주면 가능하다고 하세요."
            ],
            "reply": [
              "Yes, if a few parents can pitch in with the cleanup. I'll ask for volunteers when I post the update.",
              "네, 학부모 몇 분이 뒷정리를 도와주시면요. 변경 글을 올릴 때 도와주실 분도 모집할게요."
            ],
            "tip": [
              "“Pitch in with…” invites people to share a job that would be hard for one person.",
              "pitch in with…는 혼자 하기 벅찬 일에 다 같이 힘을 보태 달라고 할 때 좋아요."
            ],
            "id": "lex-neighborhood-upper-e-pitch-in-with-the-cleanup",
            "audio": "9ea36602cc066c36"
          }
        ]
      },
      {
        "label": [
          "Wait for the morning forecast",
          "아침 예보까지 기다리기"
        ],
        "turns": [
          {
            "partner": [
              "They'll reserve the hall for us. Should we announce a change of venue tonight?",
              "강당을 잡아 두겠대요. 오늘 저녁에 장소가 바뀐다고 공지할까요?"
            ],
            "goal": [
              "Suggest delaying the announcement until you see Saturday's forecast.",
              "토요일 예보를 볼 때까지 장소 공지를 미루자고 하세요."
            ],
            "reply": [
              "Let's hold off on announcing a change until we see the morning forecast. The kids love the garden.",
              "아침 예보를 볼 때까지 변경 공지는 잠깐 미뤄요. 아이들이 정원을 좋아하잖아요."
            ],
            "tip": [
              "After “hold off on,” use a noun or an activity ending in “-ing,” such as “announcing a change.”",
              "hold off on 뒤에는 명사나 announcing a change처럼 동명사로 시작하는 말을 붙여요."
            ],
            "id": "hold-off",
            "audio": "ee359fc905b4b0ec"
          },
          {
            "partner": [
              "A few families have already asked whether they should bring picnic blankets. What should I tell them?",
              "벌써 몇 가족이 돗자리를 가져와야 하냐고 물어봤어요. 뭐라고 할까요?"
            ],
            "goal": [
              "Promise an update and give families a firm time to check for it.",
              "소식이 정해지는 대로 알리겠다고 하고 가족들이 확인할 시간을 정해 주세요."
            ],
            "reply": [
              "Tell them we'll keep them posted. I'll confirm the venue in the group chat by eight tomorrow morning.",
              "계속 소식 전해 드리겠다고 해 주세요. 내일 아침 여덟 시까지 단체 채팅방에 장소를 확정해서 올릴게요."
            ],
            "tip": [
              "“We'll keep you posted” is reassuring. A specific time makes it more useful for someone making plans.",
              "We'll keep you posted로 안심시킨 뒤 시간을 짚어 주면 상대가 일정을 잡기 쉬워요."
            ],
            "id": "lex-services-upper-e-keep-someone-posted",
            "audio": "ab93b9ab6f9a1b4f"
          }
        ]
      }
    ]
  },
  {
    "id": "work-conference-coffee",
    "title": [
      "Meeting an email contact",
      "메일로만 알던 사람과 첫인사"
    ],
    "setup": [
      "At a museum conference, you spot Alex. You've exchanged emails about school tours for a year and are finally meeting in person.",
      "박물관 관계자 행사에서 알렉스를 만났어요. 학생 단체 관람을 두고 일 년 동안 메일을 주고받다가 처음으로 얼굴을 보게 됐어요."
    ],
    "first": {
      "partner": [
        "Hi! You're the one from the city museum, right? I'm Alex. We've sent each other about a hundred emails.",
        "안녕하세요! 시립 박물관에서 오신 분 맞죠? 저 알렉스예요. 우리 메일을 한 백 통은 주고받았죠."
      ],
      "goal": [
        "Greet Alex warmly and mention how nice it is to meet in person.",
        "알렉스에게 반갑게 인사하고 직접 만나니 좋다고 하세요."
      ],
      "reply": [
        "Alex! It's so nice to finally put a face to a name. How's the conference going for you?",
        "알렉스! 이름만 알다가 드디어 얼굴을 보니 정말 반갑네요. 오늘 행사는 어떠세요?"
      ],
      "tip": [
        "Use this when you know someone's name from emails or calls. Stress “finally” to sound especially warm.",
        "메일이나 통화로 이름만 알던 사람을 만났을 때 써요. finally에 살짝 힘을 주면 반가움이 더 잘 전해져요."
      ],
      "id": "lex-neighborhood-advanced-e-put-a-face-to-a-name",
      "audio": "a549e7a3d980c563"
    },
    "paths": [
      {
        "label": [
          "Talk about school tours",
          "학생 단체 관람 이야기하기"
        ],
        "turns": [
          {
            "partner": [
              "The session on keeping teenagers interested was great. Are you trying anything new with school groups?",
              "청소년들의 관심을 끄는 방법을 다룬 강연이 좋았어요. 학생 단체 관람에 새로 시도하는 게 있으세요?"
            ],
            "goal": [
              "Suggest sharing experiences and mention your student-led tours.",
              "서로 경험을 나누자고 하면서 학생 주도 관람을 소개하세요."
            ],
            "reply": [
              "We've started letting students lead part of the tour. I'd love to compare notes on what's working at your museum and ours.",
              "저희는 학생들이 관람 일부를 직접 이끌게 해 봤어요. 두 박물관에서 각각 뭐가 효과가 있었는지 얘기를 나눠 보고 싶네요."
            ],
            "tip": [
              "“Compare notes” offers an exchange. You signal that you'll share your own experience as well as ask questions.",
              "compare notes라고 하면 상대에게 묻기만 하는 게 아니라 내 경험도 함께 나누겠다는 뜻이 전해져요."
            ],
            "id": "lex-misunderstandings-upper-e-compare-notes",
            "audio": "9ad8e6117bf34096"
          },
          {
            "partner": [
              "We're training our guides next Tuesday. You'd be welcome to come along.",
              "다음 주 화요일에 안내 담당자 교육이 있어요. 괜찮으시면 오셔도 돼요."
            ],
            "goal": [
              "Accept and check whether you may quietly observe the training.",
              "초대를 받아들이고 교육을 조용히 참관해도 될지 확인하세요."
            ],
            "reply": [
              "I'd love to. Would it be okay if I sat in on the training and took a few notes?",
              "꼭 가고 싶어요. 교육을 참관하면서 메모를 좀 해도 괜찮을까요?"
            ],
            "tip": [
              "“Sit in on” signals that you plan to observe. Asking permission to take notes is a considerate touch.",
              "sit in on은 지켜보는 입장으로 참석한다는 뜻이에요. 메모해도 되는지까지 확인하면 한층 세심하게 들려요."
            ],
            "id": "lex-rehearsals-advanced-e-sit-in-on-something",
            "audio": "421eea9199b1e188"
          }
        ]
      },
      {
        "label": [
          "Make room for introductions",
          "서로 다른 사람들도 만나기"
        ],
        "turns": [
          {
            "partner": [
              "Good so far! I did promise I'd introduce myself to the new guides before the break ends.",
              "지금까지는 좋아요! 다만 쉬는 시간이 끝나기 전에 새로 온 안내 담당자들한테 인사하겠다고 해 놔서요."
            ],
            "goal": [
              "Give Alex an easy way to leave and say you want to meet people too.",
              "알렉스가 편하게 자리를 옮길 수 있게 나도 다른 사람들에게 인사하고 싶다고 하세요."
            ],
            "reply": [
              "Of course, I'll let you mingle. There are a few people I'd like to say hello to as well.",
              "그럼요, 다른 분들하고도 얘기 나누셔야죠. 저도 인사하고 싶은 분들이 좀 있어요."
            ],
            "tip": [
              "“I'll let you mingle” is a friendly exit at a reception. A smile keeps it from sounding abrupt.",
              "행사장에서 I'll let you mingle이라고 하면 자연스럽게 대화를 마칠 수 있어요. 웃으며 말하면 더 부드러워요."
            ],
            "id": "lex-hosting-advanced-v-mingle",
            "audio": "1c496c4a7e553ced"
          },
          {
            "partner": [
              "I'd still love to hear how your school tours are going. Will you be around after the last talk?",
              "그래도 학생 단체 관람은 어떻게 진행 중인지 듣고 싶네요. 마지막 강연 끝나고도 계세요?"
            ],
            "goal": [
              "Promise to find Alex again and suggest a meeting spot.",
              "이따 다시 찾아가겠다고 하고 만날 장소를 제안하세요."
            ],
            "reply": [
              "Yes, I'll circle back to you after the talk. Shall we meet by the coffee stand?",
              "네, 강연 끝나면 다시 찾아갈게요. 커피 파는 곳 옆에서 만날까요?"
            ],
            "tip": [
              "Here “circle back to you” means returning to the person after meeting others. A time and place make that promise concrete.",
              "여기서 circle back to you는 다른 사람들을 만난 뒤 다시 찾아오겠다는 뜻이에요. 시간과 장소까지 말하면 더 확실한 약속이 돼요."
            ],
            "id": "lex-smalltalk-upper-e-circle-back-to-someone",
            "audio": "f5b083febc8a3983"
          }
        ]
      }
    ]
  },
  {
    "id": "work-office-hours",
    "title": [
      "An essay that claims too much",
      "글의 주장에 범위 정하기"
    ],
    "setup": [
      "You're at office hours with your tutor. Your essay says that all students study better at home, based on interviews with six commuters.",
      "교수님 면담 시간이에요. 통학생 여섯 명을 인터뷰하고 모든 학생이 집에서 더 잘 공부한다는 글을 썼어요."
    ],
    "first": {
      "partner": [
        "You've interviewed six people who commute. Can you really say this is true for every student?",
        "통학생 여섯 명을 인터뷰했죠. 이게 모든 학생에게 해당된다고 할 수 있을까요?"
      ],
      "goal": [
        "Recognize that your conclusion goes too far and ask about revising it.",
        "결론을 너무 크게 일반화했음을 인정하고 어떻게 고치면 좋을지 물어보세요."
      ],
      "reply": [
        "You're right. That's a pretty sweeping claim. Could we talk about how to revise it?",
        "맞아요. 제가 너무 뭉뚱그려서 주장했네요. 어떻게 고치면 좋을지 같이 얘기해 볼 수 있을까요?"
      ],
      "tip": [
        "“A sweeping claim” questions how broadly something applies. You can still use the interviews you collected.",
        "a sweeping claim은 주장을 어디까지 적용할 수 있느냐를 짚는 말이에요. 이미 모은 인터뷰는 여전히 활용할 수 있어요."
      ],
      "id": "lex-opinions-advanced-v-sweeping",
      "audio": "498ecc7c30d769e3"
    },
    "paths": [
      {
        "label": [
          "Focus on the commuters",
          "통학생으로 범위 좁히기"
        ],
        "turns": [
          {
            "partner": [
              "Who could you reasonably write about with the material you have?",
              "지금 있는 자료로는 누구에 관해 쓰는 게 타당할까요?"
            ],
            "goal": [
              "Propose limiting the essay to the six students you interviewed.",
              "글의 대상을 인터뷰한 여섯 명으로 한정하자고 제안하세요."
            ],
            "reply": [
              "I could narrow it down to the six commuters I interviewed and describe what worked for them.",
              "제가 인터뷰한 통학생 여섯 명으로 범위를 좁혀서 그들에게 뭐가 도움이 됐는지 쓸 수 있겠어요."
            ],
            "tip": [
              "“I could narrow it down to…” lets you try out a more precise focus and hear the other person's reaction.",
              "I could narrow it down to…로 더 구체적인 범위를 제안하고 상대의 반응을 들어 보세요."
            ],
            "id": "lex-services-upper-e-narrow-it-down",
            "audio": "e8c18a22e7500c37"
          },
          {
            "partner": [
              "Good. How will readers know which comments came from which student if you've promised anonymity?",
              "좋아요. 익명을 약속했는데 독자가 어느 학생의 말인지 어떻게 구분할 수 있을까요?"
            ],
            "goal": [
              "Explain how you'll identify sources while protecting their names.",
              "실명을 보호하면서 출처를 구분할 방법을 설명하세요."
            ],
            "reply": [
              "I'll cite each interview using a code like Student A and explain the system at the start.",
              "각 인터뷰를 인용할 때 학생 A 같은 기호를 쓰고 글 앞부분에 그 방식을 설명할게요."
            ],
            "tip": [
              "“Cite” is useful in academic settings when you need to say how you'll identify a source.",
              "cite는 학업과 관련해 자료의 출처를 어떻게 밝힐지 설명할 때 유용해요."
            ],
            "id": "lex-study-upper-v-cite",
            "audio": "0c9272597a3d4b49"
          }
        ]
      },
      {
        "label": [
          "Explore contrasting experiences",
          "엇갈리는 경험 다루기"
        ],
        "turns": [
          {
            "partner": [
              "Did all six actually prefer studying at home, or were there differences?",
              "실제로 여섯 명 모두 집에서 공부하는 걸 더 좋아했나요? 아니면 차이가 있었나요?"
            ],
            "goal": [
              "Give a more layered account by contrasting quiet and travel time.",
              "조용한 환경과 이동 시간이라는 두 가지 기준을 대비해서 차이를 설명하세요."
            ],
            "reply": [
              "It's more nuanced than I made it sound. Some liked saving travel time, but others needed the quiet of the library.",
              "제가 쓴 것보다 사정이 좀 더 복잡해요. 이동 시간을 아껴서 좋다는 학생도 있었고 도서관처럼 조용한 곳이 필요한 학생도 있었어요."
            ],
            "tip": [
              "“It's more nuanced than I made it sound” is a graceful way to add distinctions you left out earlier.",
              "It's more nuanced than I made it sound라고 하면 앞서 빠뜨린 차이를 자연스럽게 보충할 수 있어요."
            ],
            "id": "lex-culture-advanced-v-nuanced",
            "audio": "eb4448ac6d5fcc44"
          },
          {
            "partner": [
              "That's a useful contrast. What will you put in the essay to support it?",
              "좋은 대비네요. 그 차이의 근거로 글에 뭘 넣을 건가요?"
            ],
            "goal": [
              "Offer to support your revised point with quotations from both groups.",
              "수정한 주장을 뒷받침하도록 양쪽 학생의 말을 인용하겠다고 하세요."
            ],
            "reply": [
              "I'll back up the claim with a quote from each group so readers can hear both sides.",
              "양쪽 학생의 말을 하나씩 인용해 주장을 뒷받침할게요. 그러면 독자도 두 입장을 다 들을 수 있을 거예요."
            ],
            "tip": [
              "“Back up the claim with…” leads directly into the evidence. In a paper, “support the claim with…” also works.",
              "back up the claim with 뒤에 근거를 바로 제시할 수 있어요. 글에서는 support the claim with라고 해도 좋아요."
            ],
            "id": "lex-news-upper-e-back-up-a-claim",
            "audio": "40119d4d17b3cbe7"
          }
        ]
      }
    ]
  },
  {
    "id": "work-quiet-hours",
    "title": [
      "Pitching quiet mornings",
      "오전 집중 시간 제안하기"
    ],
    "setup": [
      "Your team answers customer calls and writes reports. People keep losing their place when the phone rings. You suggest giving each person a quiet hour to write.",
      "고객 전화를 받고 보고서도 쓰는 팀이에요. 전화가 올 때마다 글의 흐름이 끊겨서 각자 한 시간씩 집중해서 쓸 시간을 갖자고 제안했어요."
    ],
    "first": {
      "partner": [
        "I like the idea, but I'm not sure how the rest of the team will feel. Where would you start?",
        "아이디어는 좋은데 다른 팀원들이 어떻게 생각할지 모르겠네요. 뭘 먼저 해 보면 좋을까요?"
      ],
      "goal": [
        "Suggest gauging people's reactions before changing the schedule.",
        "근무 일정을 바꾸기 전에 사람들 반응부터 살피자고 하세요."
      ],
      "reply": [
        "Could we test the waters at tomorrow's team meeting? I'd like to hear what people think before we change anything.",
        "내일 팀 회의에서 반응부터 살펴보면 어떨까요? 뭔가 바꾸기 전에 다들 어떻게 생각하는지 듣고 싶어요."
      ],
      "tip": [
        "“Could we test the waters?” suggests a small first step that leaves room for people to disagree.",
        "Could we test the waters?라고 하면 다른 의견도 들어 볼 수 있게 가볍게 첫발을 떼자는 느낌이 나요."
      ],
      "id": "lex-volunteering-advanced-e-test-the-waters",
      "audio": "d67448ce9bf51cf4"
    },
    "paths": [
      {
        "label": [
          "Plan a small experiment",
          "작게 시험해 보기"
        ],
        "turns": [
          {
            "partner": [
              "Let's do that. Who might help us think through the phone schedule before the meeting?",
              "그렇게 하죠. 회의 전에 전화 당번을 어떻게 정할지 누구랑 상의해 보면 좋을까요?"
            ],
            "goal": [
              "Offer to ask the morning supervisor informally what she thinks.",
              "오전 근무 책임자에게 비공식적으로 의견을 물어보겠다고 하세요."
            ],
            "reply": [
              "I could sound Maya out this afternoon. She runs the morning shift, so she'll know when the phones are busiest.",
              "오늘 오후에 마야 의견을 슬쩍 물어볼게요. 오전 근무를 책임지니까 언제 전화가 가장 많이 오는지 알 거예요."
            ],
            "tip": [
              "“Sound Maya out” suggests a private, exploratory conversation. Put a pronoun in the middle too, as in “sound her out.”",
              "sound Maya out은 따로 가볍게 의중을 물어본다는 느낌이에요. 대명사도 sound her out처럼 가운데 넣어요."
            ],
            "id": "lex-work-advanced-e-sound-someone-out",
            "audio": "32ad502735351c15"
          },
          {
            "partner": [
              "Say we get the go-ahead. How do we make sure there's always someone to answer calls?",
              "진행해도 좋다는 반응이 나온다고 해 봅시다. 항상 전화를 받을 사람이 있게 하려면 어떻게 하죠?"
            ],
            "goal": [
              "Propose different writing times and give a concrete example.",
              "사람마다 글 쓰는 시간대를 다르게 잡자며 예를 들어 보세요."
            ],
            "reply": [
              "We could stagger the writing hours. I could write from nine to ten, and Maya could take the next hour.",
              "집중해서 쓰는 시간을 서로 엇갈리게 잡으면 돼요. 제가 아홉 시부터 열 시까지 쓰고 마야가 그다음 한 시간을 쓰는 식으로요."
            ],
            "tip": [
              "“Stagger” works for start times, breaks, or shifts. A quick example makes the proposed timing easier to picture.",
              "stagger는 출근 시각이나 휴식 시간, 근무 시간대를 엇갈리게 잡을 때 써요. 예를 하나 들면 일정이 더 잘 그려져요."
            ],
            "id": "lex-travel-advanced-v-stagger",
            "audio": "280a0d08ada05f3e"
          }
        ]
      },
      {
        "label": [
          "Address fairness first",
          "공평한지 먼저 따져 보기"
        ],
        "turns": [
          {
            "partner": [
              "Some people already feel they get stuck taking more calls than everyone else.",
              "벌써 자기만 다른 사람보다 전화를 더 많이 받는다고 느끼는 팀원도 있어요."
            ],
            "goal": [
              "Show that you understand why they might hesitate.",
              "그런 상황이라면 새 제안을 선뜻 받아들이기 어려울 수 있다고 공감해 주세요."
            ],
            "reply": [
              "Then I can see why they'd be wary of a new schedule. I'd want to know how many extra calls I'd be taking, too.",
              "그러면 왜 새 일정에 조심스러울지 이해돼요. 저라도 전화를 얼마나 더 받게 될지 궁금할 거예요."
            ],
            "tip": [
              "“I can see why they'd be wary of…” recognizes a concern and keeps the conversation open.",
              "I can see why they'd be wary of…라고 하면 우려를 인정하면서 대화를 이어 갈 수 있어요."
            ],
            "id": "lex-pets-advanced-v-wary",
            "audio": "77cad51d0106a309"
          },
          {
            "partner": [
              "Would you be willing to leave the schedule alone until we know how the calls are divided up now?",
              "지금 전화가 어떻게 배분되는지 확인할 때까지는 일정을 그대로 둬도 될까요?"
            ],
            "goal": [
              "Agree to wait and set a time to discuss the idea again with data.",
              "기다리겠다고 하고 자료를 보며 다시 논의할 시점을 정하세요."
            ],
            "reply": [
              "Sure. Let's count the calls for a week and revisit the idea next Friday with the numbers in front of us.",
              "그럼요. 일주일 동안 통화 건수를 세 보고 다음 주 금요일에 수치를 보면서 다시 얘기해요."
            ],
            "tip": [
              "“Revisit the idea” keeps a proposal alive. Adding a date gives both people a clear expectation.",
              "revisit the idea는 제안을 나중에 다시 검토하자는 뜻이에요. 날짜까지 정하면 서로 언제 얘기할지 알 수 있어요."
            ],
            "id": "lex-services-upper-v-revisit",
            "audio": "d93da550eee1aa3d"
          }
        ]
      }
    ]
  },
  {
    "id": "work-music-fund",
    "title": [
      "What to do with the extra funds",
      "남은 기금의 사용처 정하기"
    ],
    "setup": [
      "You help run a neighborhood music program. Its benefit concert raised more than expected. A fellow organizer wants a plan before the committee meets.",
      "동네 음악 교실 운영을 돕고 있어요. 기금 마련 공연 수익이 예상보다 커서 함께 일하는 운영진이 위원회 회의 전에 계획을 세우고 싶어 해요."
    ],
    "first": {
      "partner": [
        "Now that we've paid the performers and the hall, what do we have left to work with?",
        "출연료와 대관료를 다 냈으니 이제 쓸 수 있는 돈이 얼마나 남았어요?"
      ],
      "goal": [
        "Report that $600 remains and ask how the group would like to use it.",
        "600달러가 남았다고 알리고 어디에 쓰면 좋을지 물어보세요."
      ],
      "reply": [
        "We've got a surplus of six hundred dollars. What would everyone like to do with it?",
        "600달러가 남았어요. 다들 어디에 쓰고 싶으세요?"
      ],
      "tip": [
        "“A surplus of” is handy when reporting finances to a group. “We've got six hundred left over” sounds more casual.",
        "모임에서 결산을 보고할 때 a surplus of가 유용해요. 더 편하게는 We've got six hundred left over라고 해도 돼요."
      ],
      "id": "lex-money-advanced-v-surplus",
      "audio": "23c5f2274cad44ec"
    },
    "paths": [
      {
        "label": [
          "Repair shared instruments",
          "공용 악기 수리하기"
        ],
        "turns": [
          {
            "partner": [
              "Two of the school violins need repairs, and we're always short of playable instruments. Any thoughts?",
              "학교 바이올린 두 대를 수리해야 하는데 늘 쓸 수 있는 악기가 부족해요. 어떻게 생각하세요?"
            ],
            "goal": [
              "Suggest reserving half the money specifically for repairs.",
              "절반을 수리비로 따로 잡아 두자고 제안하세요."
            ],
            "reply": [
              "Why don't we earmark three hundred dollars for repairs and see what the violin shop quotes us?",
              "300달러를 수리비로 따로 잡아 두고 바이올린 가게에서 견적을 받아 보면 어떨까요?"
            ],
            "tip": [
              "Use “earmark money for” to give funds a specific purpose before you spend them.",
              "earmark money for는 실제로 지출하기 전에 돈의 용도를 정해 둘 때 써요."
            ],
            "id": "lex-volunteering-advanced-v-earmark",
            "audio": "8b886cc994699f98"
          },
          {
            "partner": [
              "Last time the shop sent us one figure for everything. The committee wanted more detail.",
              "지난번에는 가게에서 전부 합친 금액만 보냈는데 위원회에서는 자세한 내역을 원했어요."
            ],
            "goal": [
              "Offer to request separate costs for parts and labor on each violin.",
              "악기별로 부품비와 공임을 나눠서 적어 달라고 요청하겠다고 하세요."
            ],
            "reply": [
              "I'll ask the shop to itemize the estimate so we can see parts and labor for each violin.",
              "악기별로 부품비와 공임을 확인할 수 있게 견적을 항목별로 적어 달라고 할게요."
            ],
            "tip": [
              "“Itemize the estimate” is concise with a supplier. “List each cost separately” says the same thing in everyday words.",
              "업체에 요청할 때 itemize the estimate라고 하면 간결해요. 일상적인 말로는 list each cost separately라고 해도 돼요."
            ],
            "id": "lex-secondhand-advanced-v-itemize",
            "audio": "c08fb55c7d1ab5fe"
          }
        ]
      },
      {
        "label": [
          "Help families afford lessons",
          "가정의 수강료 부담 덜기"
        ],
        "turns": [
          {
            "partner": [
              "A few families told me the new fees are a stretch. Could the concert money help them stay in the program?",
              "새 수강료가 좀 부담된다는 가정이 몇 곳 있어요. 공연 수익으로 계속 다닐 수 있게 도울 방법이 있을까요?"
            ],
            "goal": [
              "Suggest paying part of the fees for three families this term.",
              "이번 학기에 세 가정의 수강료를 일부 지원하자고 제안하세요."
            ],
            "reply": [
              "We could use the money to subsidize lessons for three families. That's two hundred dollars each toward this term's fees.",
              "그 돈으로 세 가정의 수강료를 일부 지원할 수 있어요. 이번 학기 수강료에 가정당 200달러씩 보태는 거죠."
            ],
            "tip": [
              "“Subsidize” is useful in a funding discussion. Giving the amount per family makes the offer easy to understand.",
              "지원금 얘기를 할 때 subsidize가 잘 맞아요. 가정당 지원액도 함께 말하면 제안을 이해하기 쉬워요."
            ],
            "id": "lex-money-advanced-v-subsidize",
            "audio": "b4dbe5795f494c99"
          },
          {
            "partner": [
              "How do we explain who qualifies without putting anyone on the spot?",
              "누구도 난처하게 하지 않으면서 지원 대상이 어떻게 정해지는지 어떻게 알리죠?"
            ],
            "goal": [
              "Suggest publishing the criteria and keeping applications private.",
              "선정 기준은 공개하고 신청은 비공개로 받자고 하세요."
            ],
            "reply": [
              "Let's be transparent about the criteria and post them on the website. Families can apply privately by email.",
              "선정 기준은 투명하게 공개해서 홈페이지에 올려요. 신청은 각 가정에서 이메일로 비공개로 하면 되고요."
            ],
            "tip": [
              "“Transparent about” lets you specify exactly which part of a process should be public.",
              "transparent about 뒤에 공개할 내용을 붙이면 절차 중 어디까지 알릴지 정확히 말할 수 있어요."
            ],
            "id": "lex-work-advanced-v-transparent",
            "audio": "810e5efe44a073fb"
          }
        ]
      }
    ]
  }
];
