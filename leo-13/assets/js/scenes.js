/* 이야기 데이터 — 조용조용 도서관 탐험 (10페이지 · 표지 + 9장면 · 한국어/English/Español/中文) */
window.STORY = {
  "id": "leo-13",
  "title": {
    "ko": "조용조용 도서관 탐험",
    "en": "Quiet, Quiet Library Adventure",
    "es": "Aventura en la biblioteca",
    "zh": "悄悄的图书馆大冒险"
  },
  "titleLines": {
    "ko": [
      "조용조용",
      "도서관 탐험"
    ],
    "en": [
      "Quiet, Quiet",
      "Library Adventure"
    ],
    "es": [
      "Aventura",
      "en la biblioteca"
    ],
    "zh": [
      "悄悄的",
      "图书馆大冒险"
    ]
  },
  "subtitle": {
    "ko": "작은 목소리로 떠나는 신나는 책 속 여행",
    "en": "A whisper-small voice opens a big world of stories",
    "es": "Con voz de susurro, un viaje enorme por el mundo de los libros",
    "zh": "小小声音，出发去书里的大大世界"
  },
  "badge": {
    "ko": "LIBRARY STORY",
    "en": "LIBRARY STORY",
    "es": "HISTORIA DE LA BIBLIOTECA",
    "zh": "图书馆故事"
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
          "오늘은 도서관에 가는 날!",
          "조용조용, 무슨 책이 기다릴까?"
        ],
        "en": [
          "Today we visit the library!",
          "Quiet, quiet! What's inside?"
        ],
        "es": [
          "¡Hoy vamos a la biblioteca!",
          "¡Shhh! ¿Qué libro nos espera?"
        ],
        "zh": [
          "今天去图书馆！",
          "悄悄的，有什么书在等着呢？"
        ]
      }
    },
    {
      "id": "arrive",
      "kind": "scene",
      "image": "assets/img/scene-1-arrive.webp",
      "audio": "assets/audio/nar-{lang}-arrive.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/arrive.mp4",
      "lines": {
        "ko": [
          "살금살금, 도서관 문을 열어요.",
          "“안녕하세요!” 작게 인사해요."
        ],
        "en": [
          "Leo tiptoes through the door.",
          "\"Hello,\" he whispers softly."
        ],
        "es": [
          "Leo abre la puerta de puntitas.",
          "“Hola”, saluda muy bajito."
        ],
        "zh": [
          "踮着脚尖，推开图书馆的门。",
          "“你好！”小声打招呼。"
        ]
      }
    },
    {
      "id": "whisper",
      "kind": "scene",
      "image": "assets/img/scene-2-whisper.webp",
      "audio": "assets/audio/nar-{lang}-whisper.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/whisper.mp4",
      "lines": {
        "ko": [
          "도서관에서는 작게 말해요.",
          "“쉿, 이렇게요!”"
        ],
        "en": [
          "In the library, we whisper.",
          "\"Shh! Like this,\" Leo shows."
        ],
        "es": [
          "En la biblioteca hablamos bajito.",
          "“¡Shh! Así”, enseña Leo."
        ],
        "zh": [
          "在图书馆里要小声说话。",
          "“嘘，这样哦！”"
        ]
      }
    },
    {
      "id": "shelf",
      "kind": "scene",
      "image": "assets/img/scene-3-shelf.webp",
      "audio": "assets/audio/nar-{lang}-shelf.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/shelf.mp4",
      "lines": {
        "ko": [
          "높은 책장에 그림책이 가득!",
          "레오는 눈이 동그래져요."
        ],
        "en": [
          "So many picture books to see!",
          "Leo's eyes grow big and round."
        ],
        "es": [
          "¡Cuentos por todos lados!",
          "Los ojos de Leo se hacen grandes."
        ],
        "zh": [
          "高高的书架上摆满图画书！",
          "雷奥的眼睛瞪得圆圆的。"
        ]
      }
    },
    {
      "id": "pick",
      "kind": "scene",
      "image": "assets/img/scene-4-pick.webp",
      "audio": "assets/audio/nar-{lang}-pick.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/pick.mp4",
      "lines": {
        "ko": [
          "레오는 그림책을 한 권 골라요.",
          "조심조심, 살며시 꺼내요."
        ],
        "en": [
          "Leo picks one special book.",
          "He pulls it out very gently."
        ],
        "es": [
          "Leo elige un cuento especial.",
          "Lo saca con mucho cuidado."
        ],
        "zh": [
          "雷奥挑了一本图画书，",
          "小心翼翼的，轻轻抽出来。"
        ]
      }
    },
    {
      "id": "read",
      "kind": "scene",
      "image": "assets/img/scene-5-read.webp",
      "audio": "assets/audio/nar-{lang}-read.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/read.mp4",
      "lines": {
        "ko": [
          "포근한 쿠션에 앉아서",
          "조용조용, 책 속으로 들어가요."
        ],
        "en": [
          "On a soft cushion, Leo reads.",
          "Quietly he slips inside."
        ],
        "es": [
          "En un cojín blandito, Leo lee.",
          "Y en silencio se mete en el cuento."
        ],
        "zh": [
          "坐在软软的垫子上，",
          "悄悄的，走进书里去。"
        ]
      }
    },
    {
      "id": "wow",
      "kind": "scene",
      "image": "assets/img/scene-6-wow.webp",
      "audio": "assets/audio/nar-{lang}-wow.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/wow.mp4",
      "lines": {
        "ko": [
          "어느새 책 속 우주가 반짝!",
          "“우와...” 레오는 숨을 멈춰요."
        ],
        "en": [
          "Stars dance out of the book!",
          "\"Whoa...\" Leo gasps in wonder."
        ],
        "es": [
          "¡Estrellas salen del libro!",
          "“Guau...” Leo se queda sin aliento."
        ],
        "zh": [
          "书里的星空一下子闪亮！",
          "“哇……”雷奥屏住了呼吸。"
        ]
      }
    },
    {
      "id": "oops",
      "kind": "scene",
      "image": "assets/img/scene-7-oops.webp",
      "audio": "assets/audio/nar-{lang}-oops.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/oops.mp4",
      "lines": {
        "ko": [
          "책이 쿵, 바닥에 떨어져요.",
          "“앗!” 레오는 깜짝 놀라요."
        ],
        "en": [
          "Oh no! The book slips down!",
          "Leo gasps, cheeks bright pink!"
        ],
        "es": [
          "¡Plaf! El libro cae al suelo.",
          "“¡Ay!” Leo se asusta mucho."
        ],
        "zh": [
          "书“咚”地掉在地上。",
          "“啊！”雷奥吓了一跳。"
        ]
      }
    },
    {
      "id": "sorry",
      "kind": "scene",
      "image": "assets/img/scene-8-sorry.webp",
      "audio": "assets/audio/nar-{lang}-sorry.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/sorry.mp4",
      "lines": {
        "ko": [
          "사서 선생님께 고개를 숙이며",
          "“죄송해요, 조심할게요.”"
        ],
        "en": [
          "Leo bows low to the kind owl.",
          "\"Sorry! I will be careful.\""
        ],
        "es": [
          "Leo se inclina ante la búho.",
          "“Lo siento, tendré cuidado.”"
        ],
        "zh": [
          "向猫头鹰老师鞠个躬：",
          "“对不起，我会小心的。”"
        ]
      }
    },
    {
      "id": "bye",
      "kind": "scene",
      "image": "assets/img/scene-9-bye.webp",
      "audio": "assets/audio/nar-{lang}-bye.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/bye.mp4",
      "ending": true,
      "lines": {
        "ko": [
          "조용조용, 약속을 지켰어요!",
          "레오는 멋진 도서관 친구!",
          "다음에 또 올게요!"
        ],
        "en": [
          "Leo kept his quiet promise!",
          "What a happy library friend!",
          "See you next time, library!"
        ],
        "es": [
          "¡Leo cumplió su promesa de silencio!",
          "¡Qué buen amigo de la biblioteca!",
          "¡Hasta la próxima, biblioteca!"
        ],
        "zh": [
          "悄悄的，遵守了约定！",
          "雷奥真是图书馆的好朋友！",
          "下次再来哦！"
        ]
      }
    }
  ]
};
