/* 이야기 데이터 — 무섭지 않아, 병원 놀이 (10페이지 · 표지 + 9장면 · 한국어/English/Español/中文) */
window.STORY = {
  "id": "leo-12",
  "title": {
    "ko": "무섭지 않아, 병원 놀이",
    "en": "Not Scary, Hospital Play!",
    "es": "No da miedo: ¡a jugar al doctor!",
    "zh": "不怕不怕，玩医院游戏"
  },
  "titleLines": {
    "ko": [
      "무섭지 않아,",
      "병원 놀이"
    ],
    "en": [
      "Not Scary,",
      "Hospital Play!"
    ],
    "es": [
      "No da miedo,",
      "¡al doctor!"
    ],
    "zh": [
      "不怕不怕，",
      "玩医院游戏"
    ]
  },
  "subtitle": {
    "ko": "병원 놀이로 용기 내는 하루",
    "en": "Playing doctor turns a little worry into a big brave smile",
    "es": "Jugar al doctor convierte un miedito en una gran sonrisa valiente",
    "zh": "玩一场医院游戏，把小小的担心变成大大的勇敢"
  },
  "badge": {
    "ko": "DOCTOR PLAY STORY",
    "en": "DOCTOR PLAY STORY",
    "es": "HISTORIA DE DOCTOR",
    "zh": "医生游戏故事"
  },
  "freeScenes": 2,
  "bgm": "assets/audio/bgm.mp3",
  "scenes": [
    {
      "id": "cover",
      "kind": "cover",
      "image": "assets/img/scene-0-cover.webp",
      "audio": "assets/audio/nar-{lang}-cover.mp3",
      "motion": "kenburns",
      "ambient": "sparkle",
      "video": "assets/video/cover.mp4",
      "lines": {
        "ko": [
          "오늘은 병원 놀이 하는 날!",
          "무섭지 않아, 하나 둘!"
        ],
        "en": [
          "Today is hospital play day!",
          "Not scary at all, one two!"
        ],
        "es": [
          "¡Hoy es día de jugar al hospital!",
          "No da miedo, ¡uno, dos!"
        ],
        "zh": [
          "今天玩医院游戏！",
          "不怕不怕，一二！"
        ]
      }
    },
    {
      "id": "worry",
      "kind": "scene",
      "image": "assets/img/scene-1-worry.webp",
      "audio": "assets/audio/nar-{lang}-worry.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/worry.mp4",
      "lines": {
        "ko": [
          "내일은 병원에 가는 날.",
          "주사 맞는 게 조금 무서워요."
        ],
        "en": [
          "Tomorrow I visit the doctor.",
          "Shots are a little scary."
        ],
        "es": [
          "Mañana voy al doctor.",
          "Las inyecciones dan un poquito de miedo."
        ],
        "zh": [
          "明天要去医院，",
          "打针有一点点害怕。"
        ]
      }
    },
    {
      "id": "play",
      "kind": "scene",
      "image": "assets/img/scene-2-play.webp",
      "audio": "assets/audio/nar-{lang}-play.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/play.mp4",
      "lines": {
        "ko": [
          "엄마가 살며시 안아 주며",
          "병원 놀이부터 해 보자고!"
        ],
        "en": [
          "Mama gives a gentle cuddle.",
          "Let's play hospital first, okay?"
        ],
        "es": [
          "Mamá le da un abrazo suave.",
          "¿Jugamos al hospital primero?"
        ],
        "zh": [
          "妈妈轻轻抱住他，",
          "“我们先来玩医院游戏吧！”"
        ]
      }
    },
    {
      "id": "teddy",
      "kind": "scene",
      "image": "assets/img/scene-3-teddy.webp",
      "audio": "assets/audio/nar-{lang}-teddy.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/teddy.mp4",
      "lines": {
        "ko": [
          "레오는 오늘의 의사 선생님!",
          "곰돌아, 어디가 아파?"
        ],
        "en": [
          "Doctor Leo is on the case!",
          "Teddy, where does it hurt?"
        ],
        "es": [
          "¡El doctor Leo está listo!",
          "Osito, ¿dónde te duele?"
        ],
        "zh": [
          "今天雷奥是医生！",
          "小熊，你哪里不舒服呀？"
        ]
      }
    },
    {
      "id": "check",
      "kind": "scene",
      "image": "assets/img/scene-4-check.webp",
      "audio": "assets/audio/nar-{lang}-check.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/check.mp4",
      "lines": {
        "ko": [
          "청진기를 가슴에 대고",
          "두근두근, 잘 들려요!"
        ],
        "en": [
          "Stethoscope on, listen close.",
          "Your heartbeat sounds strong!"
        ],
        "es": [
          "Con el estetoscopio en el pecho:",
          "¡pum, pum, se oye muy fuerte!"
        ],
        "zh": [
          "听诊器放在胸口，",
          "扑通扑通，听得好清楚！"
        ]
      }
    },
    {
      "id": "bandage",
      "kind": "scene",
      "image": "assets/img/scene-5-bandage.webp",
      "audio": "assets/audio/nar-{lang}-bandage.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/bandage.mp4",
      "lines": {
        "ko": [
          "아픈 곳에 반창고를",
          "하나, 둘, 셋, 붙여 줘요!"
        ],
        "en": [
          "A bandage for the little owie.",
          "One, two, three, all done!"
        ],
        "es": [
          "Una curita en la heridita.",
          "¡Uno, dos, tres, listo!"
        ],
        "zh": [
          "在疼的地方贴上创可贴，",
          "一、二、三，贴好啦！"
        ]
      }
    },
    {
      "id": "pinch",
      "kind": "scene",
      "image": "assets/img/scene-6-pinch.webp",
      "audio": "assets/audio/nar-{lang}-pinch.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/pinch.mp4",
      "lines": {
        "ko": [
          "주사는 딱, 아주 잠깐!",
          "셋을 세면 끝나요!"
        ],
        "en": [
          "A shot is just a tiny pinch.",
          "Count to three, and it's done!"
        ],
        "es": [
          "La inyección es solo un pellizquito.",
          "¡Cuenta hasta tres y ya está!"
        ],
        "zh": [
          "打针就是轻轻一下，",
          "数到三就好啦！"
        ]
      }
    },
    {
      "id": "brave",
      "kind": "scene",
      "image": "assets/img/scene-7-brave.webp",
      "audio": "assets/audio/nar-{lang}-brave.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/brave.mp4",
      "lines": {
        "ko": [
          "곰돌이, 정말 용감했어!",
          "별 스티커를 쏙 붙여 줘요."
        ],
        "en": [
          "Teddy, you were oh so brave!",
          "Here is a shiny star sticker!"
        ],
        "es": [
          "¡Osito, qué valiente fuiste!",
          "¡Aquí tienes una estrella brillante!"
        ],
        "zh": [
          "小熊真勇敢！",
          "贴上一颗闪闪的星星贴纸。"
        ]
      }
    },
    {
      "id": "clinic",
      "kind": "scene",
      "image": "assets/img/scene-8-clinic.webp",
      "audio": "assets/audio/nar-{lang}-clinic.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/clinic.mp4",
      "lines": {
        "ko": [
          "진짜 병원에 가니 선생님이",
          "웃으며 반갑게 맞아 줘요."
        ],
        "en": [
          "The real doctor smiles hello.",
          "Let's listen, one, two, three!"
        ],
        "es": [
          "En el hospital real, el doctor",
          "sonríe y le dice: ¡hola!"
        ],
        "zh": [
          "到了真正的医院，医生笑着，",
          "热情地和他打招呼。"
        ]
      }
    },
    {
      "id": "cheer",
      "kind": "scene",
      "image": "assets/img/scene-9-cheer.webp",
      "audio": "assets/audio/nar-{lang}-cheer.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/cheer.mp4",
      "ending": true,
      "lines": {
        "ko": [
          "무섭지 않아, 병원 놀이!",
          "손등에 반짝, 용기 스티커!",
          "이제 정말 씩씩해졌어요!"
        ],
        "en": [
          "Not scary at all, hospital play!",
          "A brave sticker on my hand!",
          "Now I am super brave!"
        ],
        "es": [
          "¡No da miedo jugar al doctor!",
          "¡Una pegatina de valiente en la mano!",
          "¡Ahora sí soy muy valiente!"
        ],
        "zh": [
          "不怕不怕，医院游戏！",
          "手背上亮闪闪，是勇敢的贴纸！",
          "现在的雷奥，真的超级勇敢！"
        ]
      }
    }
  ]
};
