/* 이야기 데이터 — 보글보글 손 씻기 & 겨울 감기 대작전 (10페이지 · 표지 + 9장면 · 한국어/English/Español/中文) */
window.STORY = {
  "id": "leo-03",
  "title": {
    "ko": "보글보글 손 씻기 & 겨울 감기 대작전",
    "en": "Bubbly Hands & the Winter Cold Mission",
    "es": "Manos con burbujas y la misión del resfriado",
    "zh": "泡泡小手与冬季感冒大作战"
  },
  "titleLines": {
    "ko": [
      "보글보글 손 씻기",
      "& 겨울 감기 대작전"
    ],
    "en": [
      "Bubbly Hands",
      "& the Winter Cold Mission"
    ],
    "es": [
      "Manos con burbujas",
      "y la misión del resfriado"
    ],
    "zh": [
      "泡泡小手，",
      "冬季感冒大作战"
    ]
  },
  "subtitle": {
    "ko": "손 씻기·기침 예절·따뜻한 물로 겨울 감기와 독감을 이기는 이야기",
    "en": "A winter story about handwashing, cough manners and warm water",
    "es": "Una historia de invierno sobre lavarse las manos, toser con educación y beber agua calentita.",
    "zh": "勤洗手、讲咳嗽礼仪、多喝温水，打败冬季感冒流感的故事"
  },
  "badge": {
    "ko": "WINTER HEALTH",
    "en": "WINTER HEALTH",
    "es": "SALUD DE INVIERNO",
    "zh": "冬季健康"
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
      "ambient": "snow",
      "lines": {
        "ko": [
          "겨울이 왔어요.",
          "보글보글 손 씻기 & 겨울 감기 대작전!"
        ],
        "en": [
          "Winter is here!",
          "Bubbly hands, and the winter cold mission!"
        ],
        "es": [
          "¡Llegó el invierno!",
          "¡Manos con burbujas contra el resfriado!"
        ],
        "zh": [
          "冬天来啦！",
          "泡泡小手，冬季感冒大作战！"
        ]
      },
      "video": "assets/video/cover.mp4"
    },
    {
      "id": "snow",
      "kind": "scene",
      "image": "assets/img/scene-snow.webp",
      "audio": "assets/audio/nar-{lang}-snow.mp3",
      "motion": "drift",
      "ambient": "snow",
      "lines": {
        "ko": [
          "눈사람도 만들고, 눈도 뭉쳤어요.",
          "손이 시려 벌게졌어요."
        ],
        "en": [
          "Snowman, snowballs, snow everywhere.",
          "Brrr! Leo's little hands are cold."
        ],
        "es": [
          "Muñeco, bolas y nieve por todas partes.",
          "¡Brrr! Las manitas de Leo tienen frío."
        ],
        "zh": [
          "堆雪人、滚雪球，到处都是雪。",
          "呼——雷奥的小手冻得通红。"
        ]
      },
      "video": "assets/video/snow.mp4"
    },
    {
      "id": "home",
      "kind": "scene",
      "image": "assets/img/scene-home.webp",
      "audio": "assets/audio/nar-{lang}-home.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "집에 돌아오면, 손에는",
          "보이지 않는 친구들이 붙어 있어요."
        ],
        "en": [
          "Back home, his hands carry",
          "tiny invisible friends."
        ],
        "es": [
          "Al volver a casa, en sus manos viajan",
          "amiguitos invisibles."
        ],
        "zh": [
          "回到家，小手上还沾着",
          "看不见的小伙伴。"
        ]
      },
      "video": "assets/video/home.mp4"
    },
    {
      "id": "fairy",
      "kind": "scene",
      "image": "assets/img/scene-fairy.webp",
      "audio": "assets/audio/nar-{lang}-fairy.mp3",
      "motion": "drift",
      "ambient": "bubbles",
      "lines": {
        "ko": [
          "비누 거품 요정이 나타났어요.",
          "\"나랑 같이 보글보글 놀자!\""
        ],
        "en": [
          "A soap-bubble fairy pops up!",
          "“Let's bubble up together!”"
        ],
        "es": [
          "¡Aparece el hada de las burbujas!",
          "“¡Vamos a hacer burbujas juntos!”"
        ],
        "zh": [
          "肥皂泡泡精灵出现了！",
          "“和我一起咕嘟咕嘟玩吧！”"
        ]
      },
      "video": "assets/video/fairy.mp4"
    },
    {
      "id": "wash",
      "kind": "scene",
      "image": "assets/img/scene-wash.webp",
      "audio": "assets/audio/nar-{lang}-wash.mp3",
      "motion": "drift",
      "ambient": "bubbles",
      "lines": {
        "ko": [
          "손바닥, 손등, 손가락 사이사이.",
          "노래 한 곡이 끝날 때까지 보글보글!"
        ],
        "en": [
          "Palms, backs, and between the fingers.",
          "Scrub, scrub until one whole song is done!"
        ],
        "es": [
          "Palmas, dorsos y entre los dedos.",
          "¡Frota, frota hasta terminar la canción!"
        ],
        "zh": [
          "手心、手背、手指缝。",
          "搓呀搓，唱完一首歌就洗干净！"
        ]
      },
      "video": "assets/video/wash.mp4"
    },
    {
      "id": "dry",
      "kind": "scene",
      "image": "assets/img/scene-dry.webp",
      "audio": "assets/audio/nar-{lang}-dry.mp3",
      "motion": "breathe",
      "ambient": "bubbles",
      "lines": {
        "ko": [
          "물기를 뽀송뽀송 닦으면,",
          "손이 살아 있는 물개 같아요."
        ],
        "en": [
          "Rub, rub with a fluffy towel.",
          "Now his paws feel like a happy seal!"
        ],
        "es": [
          "Frota, frota con una toalla suavecita.",
          "¡Ahora sus patitas son una foca feliz!"
        ],
        "zh": [
          "用软软的毛巾擦一擦。",
          "小手变得像快乐的小海豹！"
        ]
      },
      "video": "assets/video/dry.mp4"
    },
    {
      "id": "cough",
      "kind": "scene",
      "image": "assets/img/scene-cough.webp",
      "audio": "assets/audio/nar-{lang}-cough.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "기침이 나올 땐 팔꿈치 안쪽으로.",
          "하나, 둘, 셋 — 에취!"
        ],
        "en": [
          "Cough into your elbow, just like this.",
          "One, two, three... Achoo!"
        ],
        "es": [
          "Tose en el hueco del codo, así.",
          "Uno, dos, tres... ¡Achís!"
        ],
        "zh": [
          "咳嗽时用手肘挡一挡，就像这样。",
          "一、二、三——阿嚏！"
        ]
      },
      "video": "assets/video/cough.mp4"
    },
    {
      "id": "warmwater",
      "kind": "scene",
      "image": "assets/img/scene-warmwater.webp",
      "audio": "assets/audio/nar-{lang}-warmwater.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "lines": {
        "ko": [
          "따뜻한 물을 한 잔, 호록.",
          "목이 촉촉해지면 감기 귀신이 도망가요."
        ],
        "en": [
          "Sip, sip, a warm cup of water.",
          "A cozy throat keeps the cold bugs away."
        ],
        "es": [
          "Sorbito, sorbito, agua calentita.",
          "Garganta calentita, resfriados fuera."
        ],
        "zh": [
          "咕嘟咕嘟，喝一杯温水。",
          "喉咙暖暖的，感冒小虫跑光光。"
        ]
      },
      "video": "assets/video/warmwater.mp4"
    },
    {
      "id": "mask",
      "kind": "scene",
      "image": "assets/img/scene-mask.webp",
      "audio": "assets/audio/nar-{lang}-mask.mp3",
      "motion": "drift",
      "ambient": "snow",
      "lines": {
        "ko": [
          "사람이 많은 곳에서는 마스크!",
          "창문도 하루 두 번 활짝 열어요."
        ],
        "en": [
          "Wear a mask where people are busy.",
          "And open the window wide, twice a day."
        ],
        "es": [
          "Ponte mascarilla si hay mucha gente.",
          "Y abre bien la ventana, dos veces al día."
        ],
        "zh": [
          "人多的地方要戴口罩！",
          "窗户每天也要开两次哦。"
        ]
      },
      "video": "assets/video/mask.mp4"
    },
    {
      "id": "ending",
      "kind": "scene",
      "image": "assets/img/scene-ending.webp",
      "audio": "assets/audio/nar-{lang}-ending.mp3",
      "motion": "breathe",
      "ambient": "snow",
      "lines": {
        "ko": [
          "손 씻고, 따뜻하게 입고, 푹 자면",
          "겨울 감기도 안녕!",
          "건강한 겨울을 보내요."
        ],
        "en": [
          "Wash your hands, stay warm, and sleep well.",
          "The winter cold waves bye-bye.",
          "Have a healthy winter!"
        ],
        "es": [
          "Lávate las manos, abrígate y duerme.",
          "El resfriado de invierno dice adiós.",
          "¡Que tengas un invierno sano!"
        ],
        "zh": [
          "勤洗手，穿暖和，睡个好觉，",
          "冬季感冒也会说再见！",
          "祝你度过健康的冬天。"
        ]
      },
      "video": "assets/video/ending.mp4",
      "ending": true
    }
  ]
};
