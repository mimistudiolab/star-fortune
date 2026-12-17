/* 이야기 데이터 — 아기 사자 레오 시리즈 『안녕! 어린이집 가는 날』
   10페이지(표지 + 9장면) · 낭독 파일은 장면 id 기준: assets/audio/nar-{lang}-{id}.mp3 */
window.STORY = {
  "id": "leo-04",
  "title": {
    "ko": "안녕! 어린이집 가는 날",
    "en": "Hello, Daycare Day"
  },
  "titleLines": {
    "ko": [
      "안녕!",
      "어린이집 가는 날"
    ],
    "en": [
      "Hello,",
      "Daycare Day"
    ]
  },
  "subtitle": {
    "ko": "처음 등원하는 날, 용기 내어 인사하는 이야기",
    "en": "A brave little story about the very first day at daycare"
  },
  "badge": {
    "ko": "FIRST DAY",
    "en": "FIRST DAY"
  },
  "freeScenes": 0,
  "bgm": "assets/audio/bgm.mp3",
  "scenes": [
    {
      "id": "cover",
      "kind": "cover",
      "image": "assets/img/scene-cover.webp",
      "audio": "assets/audio/nar-{lang}-cover.mp3",
      "motion": "kenburns",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "오늘은 어린이집 가는 날.",
          "레오의 작은 모험!"
        ],
        "en": [
          "Today is daycare day.",
          "Off goes Leo on a little adventure!"
        ]
      },
      "video": "assets/video/cover.mp4"
    },
    {
      "id": "tummy",
      "kind": "scene",
      "image": "assets/img/scene-tummy.webp",
      "audio": "assets/audio/nar-{lang}-tummy.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "현관 앞에서 배가 웅웅.",
          "\"엄마, 나 좀 무서워.\""
        ],
        "en": [
          "At the door, his tummy goes flippity-flop.",
          "“Mama, I feel a little scared.”"
        ]
      },
      "video": "assets/video/tummy.mp4"
    },
    {
      "id": "promise",
      "kind": "scene",
      "image": "assets/img/scene-promise.webp",
      "audio": "assets/audio/nar-{lang}-promise.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "엄마 사자가 두 손을 잡았어요.",
          "\"해가 질 때 꼭 데리러 올게.\""
        ],
        "en": [
          "Mama Lion holds both of his paws.",
          "“I'll come back before the sun goes down.”"
        ]
      },
      "video": "assets/video/promise.mp4"
    },
    {
      "id": "bye",
      "kind": "scene",
      "image": "assets/img/scene-bye.webp",
      "audio": "assets/audio/nar-{lang}-bye.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "하이파이브! 뽀뽀! 손을 흔들어요.",
          "\"안녕, 엄마!\""
        ],
        "en": [
          "High five! A kiss! A little wave.",
          "“Bye-bye, Mama!”"
        ]
      },
      "video": "assets/video/bye.mp4"
    },
    {
      "id": "teacher",
      "kind": "scene",
      "image": "assets/img/scene-teacher.webp",
      "audio": "assets/audio/nar-{lang}-teacher.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "선생님이 환하게 웃었어요.",
          "\"레오야, 어서 와!\""
        ],
        "en": [
          "His teacher smiles a great big smile.",
          "“Leo! Come on in!”"
        ]
      },
      "video": "assets/video/teacher.mp4"
    },
    {
      "id": "friend",
      "kind": "scene",
      "image": "assets/img/scene-friend.webp",
      "audio": "assets/audio/nar-{lang}-friend.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "토끼 친구 미아가 다가와요.",
          "\"같이 놀래?\" \"응!\""
        ],
        "en": [
          "Mia the bunny hops over.",
          "“Want to play?” “Yes, please!”"
        ]
      },
      "video": "assets/video/friend.mp4"
    },
    {
      "id": "blocks",
      "kind": "scene",
      "image": "assets/img/scene-blocks.webp",
      "audio": "assets/audio/nar-{lang}-blocks.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "블록으로 높은 성을 쌓았어요.",
          "무너져도 다시, 하나 둘!"
        ],
        "en": [
          "They build a tall block castle.",
          "Wobble, crash! They build it again."
        ]
      },
      "video": "assets/video/blocks.mp4"
    },
    {
      "id": "nap",
      "kind": "scene",
      "image": "assets/img/scene-nap.webp",
      "audio": "assets/audio/nar-{lang}-nap.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "맛있는 간식, 포근한 낮잠.",
          "시간이 쏙쏙 지나갔어요."
        ],
        "en": [
          "Yum, yum, snack time.",
          "Then a cozy little nap."
        ]
      },
      "video": "assets/video/nap.mp4"
    },
    {
      "id": "pick",
      "kind": "scene",
      "image": "assets/img/scene-pick.webp",
      "audio": "assets/audio/nar-{lang}-pick.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "문이 열리고 엄마 사자!",
          "레오가 달려가 꼭 안았어요."
        ],
        "en": [
          "The door opens. It's Mama Lion!",
          "Leo runs and hugs her tight."
        ]
      },
      "video": "assets/video/pick.mp4"
    },
    {
      "id": "ending",
      "kind": "scene",
      "image": "assets/img/scene-ending.webp",
      "audio": "assets/audio/nar-{lang}-ending.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "어린이집은 재미있는 곳이었어요.",
          "\"안녕, 내일 또 만나!\""
        ],
        "en": [
          "Daycare was a happy place.",
          "“Hello again, friends! See you tomorrow!”"
        ]
      },
      "video": "assets/video/ending.mp4",
      "ending": true
    }
  ]
};
