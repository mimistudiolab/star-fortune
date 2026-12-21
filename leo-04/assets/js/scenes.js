/* 이야기 데이터 — 안녕! 어린이집 가는 날 (10페이지 · 표지 + 9장면 · 한국어/English/Español/中文) */
window.STORY = {
  "id": "leo-04",
  "title": {
    "ko": "안녕! 어린이집 가는 날",
    "en": "Hello, Daycare Day",
    "es": "¡Hola, día de guardería!",
    "zh": "你好，上幼儿园的日子"
  },
  "titleLines": {
    "ko": [
      "안녕!",
      "어린이집 가는 날"
    ],
    "en": [
      "Hello,",
      "Daycare Day"
    ],
    "es": [
      "¡Hola,",
      "día de guardería!"
    ],
    "zh": [
      "你好，",
      "上幼儿园的日子"
    ]
  },
  "subtitle": {
    "ko": "처음 등원하는 날, 용기 내어 인사하는 이야기",
    "en": "A brave little story about the very first day at daycare",
    "es": "Una dulce historia sobre el primer día de guardería y el valor de saludar.",
    "zh": "第一次上幼儿园，鼓起勇气说声你好的故事"
  },
  "badge": {
    "ko": "FIRST DAY",
    "en": "FIRST DAY",
    "es": "PRIMER DÍA",
    "zh": "入园第一天"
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
        ],
        "es": [
          "Hoy es el día de guardería.",
          "¡La pequeña aventura de Leo!"
        ],
        "zh": [
          "今天要去幼儿园啦。",
          "雷奥的小小冒险！"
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
        ],
        "es": [
          "En la puerta, su panza hace gorgoritos.",
          "“Mamá, tengo un poquito de miedo.”"
        ],
        "zh": [
          "到了门口，肚子咕噜咕噜。",
          "“妈妈，我有点害怕。”"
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
        ],
        "es": [
          "Mamá Leona le toma las dos patitas.",
          "“Volveré antes de que se ponga el sol.”"
        ],
        "zh": [
          "狮子妈妈握住他的两只小手。",
          "“太阳落山前，我一定来接你。”"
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
        ],
        "es": [
          "¡Choca esos cinco! ¡Un beso! ¡Adiós!",
          "“¡Adiós, mamá!”"
        ],
        "zh": [
          "击个掌！亲一个！挥挥小手。",
          "“妈妈，再见！”"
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
        ],
        "es": [
          "Su maestra le da una gran sonrisa.",
          "“¡Leo, pasa, te esperábamos!”"
        ],
        "zh": [
          "老师露出灿烂的笑容。",
          "“雷奥，快来呀！”"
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
        ],
        "es": [
          "Mia, la conejita, llega saltando.",
          "“¿Jugamos?” “¡Sí, claro!”"
        ],
        "zh": [
          "小兔朋友米娅跳了过来。",
          "“一起玩吗？”“好呀！”"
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
        ],
        "es": [
          "Hacen un castillo alto con bloques.",
          "¡Se cae y lo arman otra vez!"
        ],
        "zh": [
          "用积木搭起高高的城堡。",
          "倒了就再搭一次，一、二！"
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
        ],
        "es": [
          "Rico snack y una siestecita.",
          "¡El tiempo pasó volando!"
        ],
        "zh": [
          "好吃的点心，香香的午睡。",
          "时间一下子就过去啦。"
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
        ],
        "es": [
          "Se abre la puerta. ¡Es Mamá Leona!",
          "Leo corre y la abraza fuerte."
        ],
        "zh": [
          "门开了，是狮子妈妈！",
          "雷奥跑过去紧紧抱住她。"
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
        ],
        "es": [
          "La guardería es un lugar feliz.",
          "“¡Hola, amigos! ¡Hasta mañana!”"
        ],
        "zh": [
          "幼儿园真是快乐的地方。",
          "“你好，明天见！”"
        ]
      },
      "video": "assets/video/ending.mp4",
      "ending": true
    }
  ]
};
