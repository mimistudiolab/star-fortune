/* 이야기 데이터 — 『달콤한 건 조금만!』 (10페이지 · 표지 + 9장면 · 싱어롱 동요 · 한국어/English/Español/中文)
   낭독 파일: assets/audio/nar-{lang}-{id}.mp3 / 노래 클립: assets/audio/sing-{lang}-{id}.mp3 / 전체 동요: assets/audio/song-{lang}.mp3 */
window.STORY = {
  "id": "leo-15",
  "title": {
    "ko": "달콤한 건 조금만!",
    "en": "Just a Little Sweet Treat!",
    "es": "¡Solo un poquito de dulce!",
    "zh": "甜甜的，只吃一点点！"
  },
  "titleLines": {
    "ko": [
      "달콤한 건",
      "조금만!"
    ],
    "en": [
      "Just a Little",
      "Sweet Treat!"
    ],
    "es": [
      "¡Solo un poquito",
      "de dulce!"
    ],
    "zh": [
      "甜甜的，",
      "只吃一点点！"
    ]
  },
  "subtitle": {
    "ko": "간식도 화면도 약속만큼만! 신나는 노래 동화",
    "en": "Sweets and screens, just as promised — a sing-along story!",
    "es": "Dulces y pantallas, ¡solo lo prometido! Un cuento cantado",
    "zh": "零食和屏幕，都按约定来！雷奥的唱歌绘本"
  },
  "badge": "SING-ALONG STORY",
  "freeScenes": 2,
  "bgm": "assets/audio/bgm.mp3",
  "singalong": true,
  "song": {
    "ko": {
      "src": "assets/audio/song-ko.mp3",
      "start": [
        0.0,
        20.088,
        40.416,
        61.08,
        81.168,
        99.48,
        119.808,
        140.256,
        161.52,
        181.656
      ],
      "dur": [
        20.088,
        20.328,
        20.664,
        20.088,
        18.312,
        20.328,
        20.448,
        21.264,
        20.136,
        21.456
      ],
      "total": 203.112
    },
    "en": {
      "src": "assets/audio/song-en.mp3",
      "start": [
        0.0,
        20.328,
        40.656,
        61.32,
        81.456,
        101.952,
        122.088,
        142.536,
        163.152,
        184.44
      ],
      "dur": [
        20.328,
        20.328,
        20.664,
        20.136,
        20.496,
        20.136,
        20.448,
        20.616,
        21.288,
        20.376
      ],
      "total": 204.816
    },
    "es": {
      "src": "assets/audio/song-es.mp3",
      "start": [
        0.0,
        20.136,
        40.344,
        60.84,
        81.264,
        101.28,
        121.896,
        142.32,
        162.936,
        182.784
      ],
      "dur": [
        20.136,
        20.208,
        20.496,
        20.424,
        20.016,
        20.616,
        20.424,
        20.616,
        19.848,
        20.448
      ],
      "total": 203.232
    },
    "zh": {
      "src": "assets/audio/song-zh.mp3",
      "start": [
        0.0,
        20.496,
        41.064,
        62.328,
        82.344,
        102.768,
        122.832,
        143.256,
        163.56,
        183.744
      ],
      "dur": [
        20.496,
        20.568,
        21.264,
        20.016,
        20.424,
        20.064,
        20.424,
        20.304,
        20.184,
        19.968
      ],
      "total": 203.712
    }
  },
  "scenes": [
    {
      "id": "cover",
      "kind": "cover",
      "image": "assets/img/scene-0-cover.webp",
      "audio": "assets/audio/nar-{lang}-cover.mp3",
      "motion": "kenburns",
      "ambient": "sparkle",
      "sing": {
        "ko": "assets/audio/sing-ko-cover.mp3",
        "en": "assets/audio/sing-en-cover.mp3",
        "es": "assets/audio/sing-es-cover.mp3",
        "zh": "assets/audio/sing-zh-cover.mp3"
      },
      "video": "assets/video/cover.mp4",
      "lines": {
        "ko": [
          "달콤한 건 조금만!",
          "레오의 신나는 약속 노래!"
        ],
        "en": [
          "Just a little sweet, hooray!",
          "Leo's happy promise song!"
        ],
        "es": [
          "¡Solo un poquito de dulce!",
          "¡La canción de la promesa de Leo!"
        ],
        "zh": [
          "甜甜的，只吃一点点！",
          "雷奥的快乐约定歌！"
        ]
      }
    },
    {
      "id": "candy",
      "kind": "scene",
      "image": "assets/img/scene-1-candy.webp",
      "audio": "assets/audio/nar-{lang}-candy.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "sing": {
        "ko": "assets/audio/sing-ko-candy.mp3",
        "en": "assets/audio/sing-en-candy.mp3",
        "es": "assets/audio/sing-es-candy.mp3",
        "zh": "assets/audio/sing-zh-candy.mp3"
      },
      "video": "assets/video/candy.mp4",
      "lines": {
        "ko": [
          "사탕 하나, 초콜릿 하나",
          "달콤한 냄새 솔솔솔!"
        ],
        "en": [
          "One candy, one chocolate bar,",
          "sweet smells floating in the air!"
        ],
        "es": [
          "Un caramelo, un chocolate,",
          "¡qué dulce huele el aire!"
        ],
        "zh": [
          "一颗糖，一块巧克力，",
          "甜甜的香味飘呀飘！"
        ]
      }
    },
    {
      "id": "ask",
      "kind": "scene",
      "image": "assets/img/scene-2-ask.webp",
      "audio": "assets/audio/nar-{lang}-ask.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "sing": {
        "ko": "assets/audio/sing-ko-ask.mp3",
        "en": "assets/audio/sing-en-ask.mp3",
        "es": "assets/audio/sing-es-ask.mp3",
        "zh": "assets/audio/sing-zh-ask.mp3"
      },
      "video": "assets/video/ask.mp4",
      "lines": {
        "ko": [
          "또 먹고 싶어 손이 가요",
          "“하나 더 먹어도 돼요?”"
        ],
        "en": [
          "Leo reaches for just one more.",
          "“Can I have one more, please?”"
        ],
        "es": [
          "Leo estira la patita.",
          "“¿Puedo comer uno más?”"
        ],
        "zh": [
          "雷奥还想吃，小手伸过去。",
          "“我可以再吃一个吗？”"
        ]
      }
    },
    {
      "id": "promise",
      "kind": "scene",
      "image": "assets/img/scene-3-promise.webp",
      "audio": "assets/audio/nar-{lang}-promise.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "sing": {
        "ko": "assets/audio/sing-ko-promise.mp3",
        "en": "assets/audio/sing-en-promise.mp3",
        "es": "assets/audio/sing-es-promise.mp3",
        "zh": "assets/audio/sing-zh-promise.mp3"
      },
      "video": "assets/video/promise.mp4",
      "lines": {
        "ko": [
          "엄마가 웃으며 말했어요",
          "“단 건 딱 하나만, 약속!”"
        ],
        "en": [
          "Mommy smiles and says to Leo,",
          "“Just one sweet treat, that's our promise!”"
        ],
        "es": [
          "Mamá sonríe y le dice:",
          "“¡Solo un dulce, es nuestra promesa!”"
        ],
        "zh": [
          "妈妈笑着说：",
          "“甜甜的只吃一个，拉钩约定！”"
        ]
      }
    },
    {
      "id": "screen",
      "kind": "scene",
      "image": "assets/img/scene-4-screen.webp",
      "audio": "assets/audio/nar-{lang}-screen.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "sing": {
        "ko": "assets/audio/sing-ko-screen.mp3",
        "en": "assets/audio/sing-en-screen.mp3",
        "es": "assets/audio/sing-es-screen.mp3",
        "zh": "assets/audio/sing-zh-screen.mp3"
      },
      "video": "assets/video/screen.mp4",
      "lines": {
        "ko": [
          "티비는 타이머 종이 땡!",
          "“한 편만 보고 끄기로 약속!”"
        ],
        "en": [
          "Ding! The timer rings for TV time.",
          "“One show, then off — that's our promise!”"
        ],
        "es": [
          "¡Din! Suena el reloj para la tele.",
          "“¡Un capítulo y se apaga, prometido!”"
        ],
        "zh": [
          "叮！计时器响啦！",
          "“只看一集就关掉，说好了哦！”"
        ]
      }
    },
    {
      "id": "think",
      "kind": "scene",
      "image": "assets/img/scene-5-think.webp",
      "audio": "assets/audio/nar-{lang}-think.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "sing": {
        "ko": "assets/audio/sing-ko-think.mp3",
        "en": "assets/audio/sing-en-think.mp3",
        "es": "assets/audio/sing-es-think.mp3",
        "zh": "assets/audio/sing-zh-think.mp3"
      },
      "video": "assets/video/think.mp4",
      "lines": {
        "ko": [
          "심장이 쿵쿵, 아쉬워요",
          "“내일 또 먹으면 되잖아!”"
        ],
        "en": [
          "Leo's heart goes thump, a little sad.",
          "“But tomorrow, I can have some again!”"
        ],
        "es": [
          "Le da un poquito de pena,",
          "“¡Mañana otra vez será!”"
        ],
        "zh": [
          "心里扑通扑通，有点舍不得。",
          "“没关系，明天还可以吃呀！”"
        ]
      }
    },
    {
      "id": "fruit",
      "kind": "scene",
      "image": "assets/img/scene-6-fruit.webp",
      "audio": "assets/audio/nar-{lang}-fruit.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "sing": {
        "ko": "assets/audio/sing-ko-fruit.mp3",
        "en": "assets/audio/sing-en-fruit.mp3",
        "es": "assets/audio/sing-es-fruit.mp3",
        "zh": "assets/audio/sing-zh-fruit.mp3"
      },
      "video": "assets/video/fruit.mp4",
      "lines": {
        "ko": [
          "달콤한 사과, 딸기 한 입",
          "“이것도 참 달콤한데!”"
        ],
        "en": [
          "A crunchy apple, a juicy strawberry,",
          "“These are sweet too — yum, yum, yum!”"
        ],
        "es": [
          "Una manzana y una fresa jugosa,",
          "“¡Esto también está dulce, qué rico!”"
        ],
        "zh": [
          "甜甜的苹果，草莓咬一口，",
          "“这个也很甜呢！”"
        ]
      }
    },
    {
      "id": "play",
      "kind": "scene",
      "image": "assets/img/scene-7-play.webp",
      "audio": "assets/audio/nar-{lang}-play.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "sing": {
        "ko": "assets/audio/sing-ko-play.mp3",
        "en": "assets/audio/sing-en-play.mp3",
        "es": "assets/audio/sing-es-play.mp3",
        "zh": "assets/audio/sing-zh-play.mp3"
      },
      "video": "assets/video/play.mp4",
      "lines": {
        "ko": [
          "밖으로 나가 신나게 뛰놀기",
          "“몸도 마음도 아주 상쾌!”"
        ],
        "en": [
          "Run outside and play in the sun,",
          "“Moving and laughing is so much fun!”"
        ],
        "es": [
          "¡Sal a jugar y a correr al sol!",
          "“¡El cuerpo y el corazón se sienten genial!”"
        ],
        "zh": [
          "跑到外面开心地玩一玩，",
          "“身体和心情都清爽极了！”"
        ]
      }
    },
    {
      "id": "teeth",
      "kind": "scene",
      "image": "assets/img/scene-8-teeth.webp",
      "audio": "assets/audio/nar-{lang}-teeth.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "sing": {
        "ko": "assets/audio/sing-ko-teeth.mp3",
        "en": "assets/audio/sing-en-teeth.mp3",
        "es": "assets/audio/sing-es-teeth.mp3",
        "zh": "assets/audio/sing-zh-teeth.mp3"
      },
      "video": "assets/video/teeth.mp4",
      "lines": {
        "ko": [
          "달콤한 뒤엔 치카치카",
          "“이가 반짝반짝, 싱글싱글!”"
        ],
        "en": [
          "After sweets, it's brush-brush time!",
          "“Sparkling teeth, sparkle-shine!”"
        ],
        "es": [
          "Después de lo dulce, ¡a cepillarse!",
          "“¡Dientes brillantes, a sonreír!”"
        ],
        "zh": [
          "吃完甜的，刷刷刷！",
          "“牙齿亮晶晶，笑哈哈！”"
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
      "sing": {
        "ko": "assets/audio/sing-ko-bye.mp3",
        "en": "assets/audio/sing-en-bye.mp3",
        "es": "assets/audio/sing-es-bye.mp3",
        "zh": "assets/audio/sing-zh-bye.mp3"
      },
      "video": "assets/video/bye.mp4",
      "ending": true,
      "lines": {
        "ko": [
          "달콤한 건 조금만, 약속해요!",
          "화면도 정한 만큼만, 딱 지켜요!",
          "내일도 웃으며 또 만나요!"
        ],
        "en": [
          "Just a little sweet — that's our promise!",
          "A little screen time, then we're done!",
          "See you tomorrow, with a big smile!"
        ],
        "es": [
          "¡Solo un poquito de dulce, prometido!",
          "¡Pantalla solo lo acordado, y listo!",
          "¡Mañana nos vemos con una sonrisa!"
        ],
        "zh": [
          "甜甜的只吃一点点，约好了！",
          "屏幕时间也按约定，说到做到！",
          "明天也要笑着见面哦！"
        ]
      }
    }
  ]
};
