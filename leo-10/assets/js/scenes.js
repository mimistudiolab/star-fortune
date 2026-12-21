/* 이야기 데이터 — 쉬야 마려울 땐 화장실로! (10페이지 · 표지 + 9장면 · 한국어/English/Español/中文) */
window.STORY = {
  "id": "leo-10",
  "title": {
    "ko": "쉬야 마려울 땐 화장실로!",
    "en": "When You Gotta Go, Go to the Potty!",
    "es": "¡Al baño, que hay pipí!",
    "zh": "想尿尿的时候，去厕所！"
  },
  "titleLines": {
    "ko": [
      "쉬야 마려울 땐",
      "화장실로!"
    ],
    "en": [
      "When You Gotta Go,",
      "Go to the Potty!"
    ],
    "es": [
      "¡Al baño,",
      "que hay pipí!"
    ],
    "zh": [
      "想尿尿的时候，",
      "去厕所！"
    ]
  },
  "subtitle": {
    "ko": "참지 않고 말하고, 스스로 다녀오는 배변 습관",
    "en": "Saying it out loud and going all by himself",
    "es": "Decirlo en voz alta e ir al baño solito",
    "zh": "不憋着，大声说，自己上厕所的好习惯"
  },
  "badge": {
    "ko": "POTTY STORY",
    "en": "POTTY STORY",
    "es": "HISTORIA DEL BAÑO",
    "zh": "如厕故事"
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
          "블록 놀이 한창!",
          "그런데… 쉬야가?"
        ],
        "en": [
          "Block tower, high and tall!",
          "Uh oh... potty time?"
        ],
        "es": [
          "¡Torre de bloques altísima!",
          "Uy... ¿pipí?"
        ],
        "zh": [
          "积木搭得正高兴！",
          "可是……想尿尿了？"
        ]
      }
    },
    {
      "id": "play",
      "kind": "scene",
      "image": "assets/img/scene-1-play.webp",
      "audio": "assets/audio/nar-{lang}-play.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/play.mp4",
      "lines": {
        "ko": [
          "블록 놀이가 한창 재미있어요.",
          "탑이 점점 높아져요."
        ],
        "en": [
          "Leo stacks the blocks up high.",
          "Higher and higher it goes!"
        ],
        "es": [
          "Leo apila los bloques.",
          "¡La torre sube y sube!"
        ],
        "zh": [
          "雷奥的积木搭得真起劲，",
          "小塔越搭越高啦！"
        ]
      }
    },
    {
      "id": "hold",
      "kind": "scene",
      "image": "assets/img/scene-2-hold.webp",
      "audio": "assets/audio/nar-{lang}-hold.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/hold.mp4",
      "lines": {
        "ko": [
          "조금만 더, 조금만 더…",
          "몸이 꼬물꼬물해져요."
        ],
        "en": [
          "Just a little more, just a little...",
          "Leo wiggles and squirms."
        ],
        "es": [
          "Solo un poquito más...",
          "Leo se mueve y se retuerce."
        ],
        "zh": [
          "再玩一会儿，就一会儿……",
          "身体扭来扭去，憋不住啦。"
        ]
      }
    },
    {
      "id": "tell",
      "kind": "scene",
      "image": "assets/img/scene-3-tell.webp",
      "audio": "assets/audio/nar-{lang}-tell.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/tell.mp4",
      "lines": {
        "ko": [
          "참지 말고 말해요.",
          "\"엄마, 쉬야 마려워요!\""
        ],
        "en": [
          "Don't hold it. Say it out loud!",
          "“Mama, I need the potty!”"
        ],
        "es": [
          "No lo aguantes: ¡dilo!",
          "“¡Mamá, quiero pipí!”"
        ],
        "zh": [
          "不要憋着，要说出来。",
          "“妈妈，我想尿尿！”"
        ]
      }
    },
    {
      "id": "run",
      "kind": "scene",
      "image": "assets/img/scene-4-run.webp",
      "audio": "assets/audio/nar-{lang}-run.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/run.mp4",
      "lines": {
        "ko": [
          "화장실로 총알같이!",
          "다다다, 다다다!"
        ],
        "en": [
          "To the bathroom, quick quick!",
          "Pit-a-pat, pit-a-pat!"
        ],
        "es": [
          "¡Al baño, como una bala!",
          "¡Tac, tac, tac, tac!"
        ],
        "zh": [
          "像小火箭一样冲向厕所！",
          "哒哒哒，哒哒哒！"
        ]
      }
    },
    {
      "id": "sit",
      "kind": "scene",
      "image": "assets/img/scene-5-sit.webp",
      "audio": "assets/audio/nar-{lang}-sit.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/sit.mp4",
      "lines": {
        "ko": [
          "바지를 내리고",
          "변기에 얌전히 앉아요."
        ],
        "en": [
          "Pants down, bottom down.",
          "Sitting nice and calm."
        ],
        "es": [
          "Pantalón abajo,",
          "y sentadito en el baño."
        ],
        "zh": [
          "脱下小裤子，",
          "乖乖坐在小马桶上。"
        ]
      }
    },
    {
      "id": "success",
      "kind": "scene",
      "image": "assets/img/scene-6-success.webp",
      "audio": "assets/audio/nar-{lang}-success.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/success.mp4",
      "lines": {
        "ko": [
          "쉬야 성공!",
          "물소리가 찰랑찰랑."
        ],
        "en": [
          "Potty success!",
          "Splash, splash! Sing, water!"
        ],
        "es": [
          "¡Pipí logrado!",
          "¡Plis, plis! ¡Canta el agua!"
        ],
        "zh": [
          "尿尿成功！",
          "哗啦哗啦，水声真好听。"
        ]
      }
    },
    {
      "id": "flush",
      "kind": "scene",
      "image": "assets/img/scene-7-flush.webp",
      "audio": "assets/audio/nar-{lang}-flush.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/flush.mp4",
      "lines": {
        "ko": [
          "물을 한 번 내리고",
          "손을 깨끗이 씻어요."
        ],
        "en": [
          "Flush once, gently.",
          "Now wash those paws clean."
        ],
        "es": [
          "Baja la palanca una vez,",
          "y láva esas patitas."
        ],
        "zh": [
          "按下冲水键，",
          "把小爪子洗得干干净净。"
        ]
      }
    },
    {
      "id": "oops",
      "kind": "scene",
      "image": "assets/img/scene-8-oops.webp",
      "audio": "assets/audio/nar-{lang}-oops.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/oops.mp4",
      "lines": {
        "ko": [
          "가끔은 조금 늦을 수도 있어요.",
          "괜찮아, 다음엔 더 빨리!"
        ],
        "en": [
          "Sometimes it comes too fast.",
          "That's okay! Next time, sooner."
        ],
        "es": [
          "A veces pasa un poquito tarde.",
          "¡No pasa nada! La próxima, más rápido."
        ],
        "zh": [
          "偶尔也会来不及，",
          "没关系，下次快一点！"
        ]
      }
    },
    {
      "id": "night",
      "kind": "scene",
      "image": "assets/img/scene-9-night.webp",
      "audio": "assets/audio/nar-{lang}-night.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/night.mp4",
      "ending": true,
      "lines": {
        "ko": [
          "잠들기 전에 한 번 더 다녀오기.",
          "이제 기저귀와 안녕!",
          "레오는 씩씩한 형아!"
        ],
        "en": [
          "One more trip before bed.",
          "Goodbye, diaper!",
          "Leo is a big kid now!"
        ],
        "es": [
          "Una vuelta más antes de dormir.",
          "¡Adiós, pañal!",
          "¡Leo es un niño grande!"
        ],
        "zh": [
          "睡觉前再去一次，",
          "和纸尿裤说再见！",
          "雷奥是大哥哥啦！"
        ]
      }
    }
  ]
};
