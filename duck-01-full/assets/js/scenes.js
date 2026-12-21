/* Story data — Splash, Splash, Rainy Day! (10 pages: cover + 9 scenes)
   narration files: assets/audio/nar-{lang}-{id}.mp3 (en · ko · es · zh) */
window.STORY = {
  "id": "duck-01",
  "title": {
    "en": "Splash, Splash, Rainy Day! · Pip & Puddle",
    "ko": "첨벙첨벙 비 오는 날! · Pip & Puddle",
    "es": "¡Chapotea, chapotea, día de lluvia! · Pip & Puddle",
    "zh": "哗啦哗啦，下雨天！ · Pip & Puddle"
  },
  "titleLines": {
    "en": [
      "Splash, Splash,",
      "Rainy Day!"
    ],
    "ko": [
      "첨벙첨벙,",
      "비 오는 날!"
    ],
    "es": [
      "¡Chapotea, chapotea,",
      "día de lluvia!"
    ],
    "zh": [
      "哗啦哗啦，",
      "下雨天！"
    ]
  },
  "subtitle": {
    "en": "Sharing a rainy day, one splash at a time",
    "ko": "한 번의 첨벙씩, 함께 나누는 비 오는 날",
    "es": "Compartir un día de lluvia, un chapoteo a la vez",
    "zh": "一起分享下雨天，每一下水花都快乐"
  },
  "badge": "RAINY DAY STORY",
  "freeScenes": 3,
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
        "en": [
          "Pitter-patter, splash, splash,",
          "Pip and Puddle love to play!"
        ],
        "ko": [
          "후드득, 첨벙첨벙,",
          "핍과 퍼들은 놀기 좋아해요!"
        ],
        "es": [
          "¡Plic, plic, chapotea, chapotea!",
          "¡A Pip y a Puddle les encanta jugar!"
        ],
        "zh": [
          "滴答滴答，哗啦哗啦，",
          "皮普和帕德最爱玩水啦！"
        ]
      }
    },
    {
      "id": "rain",
      "kind": "scene",
      "image": "assets/img/scene-1-rain.webp",
      "audio": "assets/audio/nar-{lang}-rain.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "Pitter-patter, drip-drop!",
          "Soft raindrops tap the pond.",
          "Pip peeks out. Puddle hides."
        ],
        "ko": [
          "후드득, 뚝뚝!",
          "연못에 빗방울이 톡톡!",
          "핍은 나오고 퍼들은 숨어요."
        ],
        "es": [
          "¡Plic, plic, gota a gota!",
          "Gotitas suaves tocan el estanque.",
          "Pip asoma. Puddle se esconde."
        ],
        "zh": [
          "滴答滴答，滴答滴！",
          "细细的雨点轻轻敲着池塘。",
          "皮普探出头，帕德躲起来。"
        ]
      }
    },
    {
      "id": "raincoat",
      "kind": "scene",
      "image": "assets/img/scene-2-raincoat.webp",
      "audio": "assets/audio/nar-{lang}-raincoat.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "Zip, zip, snap!",
          "Pip buttons up his raincoat,",
          "sunny, bright, and yellow!"
        ],
        "ko": [
          "지퍼 올리고, 똑딱!",
          "핍은 우비 단추를 잠가요,",
          "햇살처럼 환하고 밝은 노랑!"
        ],
        "es": [
          "¡Zas, zas, crac!",
          "Pip se abrocha su impermeable,",
          "¡amarillo, brillante y soleado!"
        ],
        "zh": [
          "拉呀拉，啪嗒！",
          "皮普扣好他的小雨衣，",
          "黄澄澄、亮堂堂，像太阳一样！"
        ]
      }
    },
    {
      "id": "shy",
      "kind": "scene",
      "image": "assets/img/scene-3-shy.webp",
      "audio": "assets/audio/nar-{lang}-shy.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "\"The rain is so loud,\"",
          "says Puddle, hiding under",
          "a big green leaf."
        ],
        "ko": [
          "“빗소리가 너무 커요.”",
          "퍼들은 커다란 초록 잎사귀",
          "밑에 숨어서 말했어요."
        ],
        "es": [
          "“La lluvia hace mucho ruido”,",
          "dice Puddle, escondida bajo",
          "una gran hoja verde."
        ],
        "zh": [
          "“雨声好大呀。”",
          "帕德一边说，一边躲到",
          "一片大大的绿叶下面。"
        ]
      }
    },
    {
      "id": "hood",
      "kind": "scene",
      "image": "assets/img/scene-4-hood.webp",
      "audio": "assets/audio/nar-{lang}-hood.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/hood.mp4",
      "lines": {
        "en": [
          "\"Come under my hood!\"",
          "\"We can share it!\"",
          "Puddle hops in close to Pip."
        ],
        "ko": [
          "“내 모자 안으로 와!”",
          "“같이 쓰면 돼!”",
          "퍼들이 핍 곁으로 폴짝!"
        ],
        "es": [
          "“¡Ven bajo mi capucha!”",
          "“¡Podemos compartirla!”",
          "Puddle salta cerquita de Pip."
        ],
        "zh": [
          "“快躲到我的帽兜里来！”",
          "“我们可以一起用！”",
          "帕德蹦蹦跳跳，靠到皮普身边。"
        ]
      }
    },
    {
      "id": "firstsplash",
      "kind": "scene",
      "image": "assets/img/scene-5-firstsplash.webp",
      "audio": "assets/audio/nar-{lang}-firstsplash.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/firstsplash.mp4",
      "lines": {
        "en": [
          "Splash, splash! Four little feet",
          "hop into one tiny puddle.",
          "Giggles everywhere!"
        ],
        "ko": [
          "첨벙, 첨벙! 작은 발 네 개,",
          "작은 웅덩이에 폴짝!",
          "곳곳에 까르르 웃음소리!"
        ],
        "es": [
          "¡Chapotea, chapotea! Cuatro patas",
          "saltan a un charquito pequeño.",
          "¡Risas por todas partes!"
        ],
        "zh": [
          "哗啦，哗啦！四只小脚丫",
          "跳进一个小水坑里。",
          "咯咯咯，笑声到处飞！"
        ]
      }
    },
    {
      "id": "bigsplash",
      "kind": "scene",
      "image": "assets/img/scene-6-bigsplash.webp",
      "audio": "assets/audio/nar-{lang}-bigsplash.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/bigsplash.mp4",
      "lines": {
        "en": [
          "Splash, splash! A bigger jump!",
          "A bright crown of water drops",
          "sparkles in the air!"
        ],
        "ko": [
          "첨벙, 첨벙! 더 크게 폴짝!",
          "반짝이는 물방울 왕관이",
          "공중에서 반짝반짝!"
        ],
        "es": [
          "¡Chapotea! ¡Un salto más grande!",
          "¡Una corona brillante de gotitas",
          "brilla en el aire!"
        ],
        "zh": [
          "哗啦，哗啦！跳得更高啦！",
          "亮晶晶的水珠王冠",
          "在半空中闪闪发光！"
        ]
      }
    },
    {
      "id": "rainbow",
      "kind": "scene",
      "image": "assets/img/scene-7-rainbow.webp",
      "audio": "assets/audio/nar-{lang}-rainbow.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "The clouds part!",
          "A rainbow made for two!",
          "Puddle's eyes sparkle."
        ],
        "ko": [
          "구름 사이로 해가 비쳐요!",
          "둘을 위한 무지개가 떴어요!",
          "퍼들의 눈이 반짝반짝."
        ],
        "es": [
          "¡Se abren las nubes!",
          "¡Un arcoíris hecho para dos!",
          "A Puddle se le iluminan los ojitos."
        ],
        "zh": [
          "云朵散开啦！",
          "一道属于两个人的彩虹！",
          "帕德的眼睛亮晶晶。"
        ]
      }
    },
    {
      "id": "puddle-turn",
      "kind": "scene",
      "image": "assets/img/scene-8-puddle-turn.webp",
      "audio": "assets/audio/nar-{lang}-puddle-turn.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/puddle-turn.mp4",
      "lines": {
        "en": [
          "Puddle hops in all by herself!",
          "Splash, splash!",
          "Puddle is not shy anymore."
        ],
        "ko": [
          "퍼들이 혼자서도 폴짝!",
          "첨벙, 첨벙!",
          "퍼들은 이제 안 부끄러워요!"
        ],
        "es": [
          "¡Puddle salta solita al charco!",
          "¡Chapotea, chapotea!",
          "Puddle ya no es tímida."
        ],
        "zh": [
          "帕德自己蹦进水坑啦！",
          "哗啦，哗啦！",
          "帕德再也不害羞了。"
        ]
      }
    },
    {
      "id": "tomorrow",
      "kind": "scene",
      "image": "assets/img/scene-9-tomorrow.webp",
      "audio": "assets/audio/nar-{lang}-tomorrow.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "ending": true,
      "lines": {
        "en": [
          "The rain is over. Puddles stay.",
          "\"Same time tomorrow?\"",
          "\"Yes, please!\" Warm hugs!"
        ],
        "ko": [
          "비가 그쳤어요. 웅덩이 남아요.",
          "“내일 같은 시간에 또 볼까?”",
          "“좋아!” 따뜻한 포옹!"
        ],
        "es": [
          "Se fue la lluvia. Quedan charcos.",
          "“¿Mañana a la misma hora?”",
          "“¡Sí, por favor!” ¡Un abrazo cálido!"
        ],
        "zh": [
          "雨停啦，小水坑还在。",
          "“明天还是这个时间？”",
          "“好呀！”暖暖地抱一抱！"
        ]
      }
    }
  ]
};
