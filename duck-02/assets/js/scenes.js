/* Story data — Little Duckling's Sunny Pond (10 pages: cover + 9 scenes)
   narration files: assets/audio/nar-{lang}-{id}.mp3 (en · ko · es · zh) */
window.STORY = {
  "id": "duck-02",
  "title": {
    "en": "Little Duckling's Sunny Pond · Pip & Puddle",
    "ko": "아기 오리의 햇살 연못 · Pip & Puddle",
    "es": "El estanque soleado del patito · Pip & Puddle",
    "zh": "小鸭子的阳光池塘 · Pip & Puddle"
  },
  "titleLines": {
    "en": [
      "Little Duckling's",
      "Sunny Pond"
    ],
    "ko": [
      "아기 오리의",
      "햇살 연못"
    ],
    "es": [
      "El estanque soleado",
      "del patito"
    ],
    "zh": [
      "小鸭子的",
      "阳光池塘"
    ]
  },
  "subtitle": {
    "en": "A cozy sunshiny day for two",
    "ko": "둘만의 포근하고 햇살 좋은 하루",
    "es": "Un día acogedor y soleado para dos",
    "zh": "属于两个人的温暖阳光日"
  },
  "badge": "SUNNY POND STORY",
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
          "Good morning, sunny pond!",
          "Pip and Puddle float along."
        ],
        "ko": [
          "좋은 아침이야, 햇살 연못!",
          "핍과 퍼들이 둥둥 떠다녀요."
        ],
        "es": [
          "¡Buenos días, estanque soleado!",
          "Pip y Puddle flotan suavemente."
        ],
        "zh": [
          "早上好，阳光池塘！",
          "皮普和帕德一起漂呀漂。"
        ]
      }
    },
    {
      "id": "morning",
      "kind": "scene",
      "image": "assets/img/scene-1-morning.webp",
      "audio": "assets/audio/nar-{lang}-morning.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "The sun peeks up! Hello, day!",
          "Pip stretches his wings wide.",
          "Wake up, sleepy little Puddle."
        ],
        "ko": [
          "해님이 살짝! 안녕, 아침!",
          "핍은 날개를 활짝 펴요.",
          "일어나, 잠꾸러기 퍼들아."
        ],
        "es": [
          "¡Asoma el sol! ¡Hola, día!",
          "Pip estira sus alitas.",
          "Despierta, Puddle dormilona."
        ],
        "zh": [
          "太阳探出头！你好，新的一天！",
          "皮普张开小翅膀伸个懒腰。",
          "起床啦，爱睡觉的小帕德。"
        ]
      }
    },
    {
      "id": "lilypad",
      "kind": "scene",
      "image": "assets/img/scene-2-lilypad.webp",
      "audio": "assets/audio/nar-{lang}-lilypad.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "Look! A tiny yellow water lily!",
          "It opens wide for the sun.",
          "Puddle's eyes shine bright!"
        ],
        "ko": [
          "봐! 작고 노란 수련꽃!",
          "해님을 향해 활짝 피었어요.",
          "퍼들의 눈이 반짝반짝!"
        ],
        "es": [
          "¡Mira! ¡Un nenúfar amarillo!",
          "Se abre grande al sol.",
          "¡A Puddle se le iluminan los ojos!"
        ],
        "zh": [
          "看！一朵小小的黄色睡莲！",
          "它对着太阳张开花瓣。",
          "帕德的眼睛亮闪闪！"
        ]
      }
    },
    {
      "id": "paddle",
      "kind": "scene",
      "image": "assets/img/scene-3-paddle.webp",
      "audio": "assets/audio/nar-{lang}-paddle.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "Paddle, paddle, little feet!",
          "Little rings of ripples grow.",
          "One, two, three! Here they go!"
        ],
        "ko": [
          "파닥파닥, 작은 발!",
          "동그란 물결이 점점 커져요.",
          "하나, 둘, 셋! 출발!"
        ],
        "es": [
          "¡Patita, patita, rema, rema!",
          "Pequeños anillos de ondas crecen.",
          "¡Uno, dos, tres! ¡Allá van!"
        ],
        "zh": [
          "划呀划，小脚丫！",
          "一圈圈小波纹荡开啦。",
          "一、二、三！出发喽！"
        ]
      }
    },
    {
      "id": "dragonfly",
      "kind": "scene",
      "image": "assets/img/scene-4-dragonfly.webp",
      "audio": "assets/audio/nar-{lang}-dragonfly.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/dragonfly.mp4",
      "lines": {
        "en": [
          "Zoom! A dragonfly zips by!",
          "It lands on Puddle's little beak.",
          "Puddle giggles! Hello there!"
        ],
        "ko": [
          "슝! 잠자리가 쌩 지나가요!",
          "퍼들의 부리에 살짝 앉았어요.",
          "퍼들이 까르르! 안녕!"
        ],
        "es": [
          "¡Zum! ¡Una libélula pasa volando!",
          "Se posa en el piquito de Puddle.",
          "¡Puddle se ríe! ¡Hola, hola!"
        ],
        "zh": [
          "嗖！一只蜻蜓飞过来啦！",
          "它落在帕德的小嘴尖上。",
          "帕德咯咯笑！你好呀！"
        ]
      }
    },
    {
      "id": "splashy",
      "kind": "scene",
      "image": "assets/img/scene-5-splashy.webp",
      "audio": "assets/audio/nar-{lang}-splashy.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/splashy.mp4",
      "lines": {
        "en": [
          "Ready, set, jump... SPLASH!",
          "Water drops dance in the sun!",
          "Pip and Puddle laugh out loud!"
        ],
        "ko": [
          "준비, 하나, 둘... 첨벙!",
          "햇살 속에서 물방울이 춤춰요!",
          "핍과 퍼들이 크게 웃어요!"
        ],
        "es": [
          "Preparados, listos, ¡salto... CHAS!",
          "¡Las gotitas bailan al sol!",
          "¡Pip y Puddle se ríen a carcajadas!"
        ],
        "zh": [
          "准备好，跳……哗啦！",
          "小水珠在阳光下跳舞！",
          "皮普和帕德哈哈大笑！"
        ]
      }
    },
    {
      "id": "peekaboo",
      "kind": "scene",
      "image": "assets/img/scene-6-peekaboo.webp",
      "audio": "assets/audio/nar-{lang}-peekaboo.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/peekaboo.mp4",
      "lines": {
        "en": [
          "Who is peeking from the pad?",
          "Ribbit! Hello, shy little frog!",
          "Come and play with us today!"
        ],
        "ko": [
          "연잎 뒤에서 누가 훔쳐보지?",
          "개굴! 안녕, 수줍은 개구리!",
          "오늘 같이 놀자!"
        ],
        "es": [
          "¿Quién asoma entre la hoja?",
          "¡Croac! ¡Hola, ranita tímida!",
          "¡Ven a jugar con nosotros hoy!"
        ],
        "zh": [
          "是谁在荷叶后面偷看呀？",
          "呱呱！你好，害羞的小青蛙！",
          "今天来和我们一起玩吧！"
        ]
      }
    },
    {
      "id": "sunnap",
      "kind": "scene",
      "image": "assets/img/scene-7-sunnap.webp",
      "audio": "assets/audio/nar-{lang}-sunnap.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "Warm sun and soft feathers...",
          "Shhh... it's time for a sun nap.",
          "Puddle snuggles close to Pip."
        ],
        "ko": [
          "따뜻한 햇살과 보송보송 깃털...",
          "쉿... 낮잠 잘 시간이에요.",
          "퍼들이 핍에게 바짝 기대어요."
        ],
        "es": [
          "Sol calentito y plumas suaves...",
          "Shhh... es hora de una siesta al sol.",
          "Puddle se acurruca junto a Pip."
        ],
        "zh": [
          "暖暖的阳光，软软的羽毛……",
          "嘘……该睡个阳光午觉啦。",
          "帕德紧紧挨着皮普。"
        ]
      }
    },
    {
      "id": "sunset",
      "kind": "scene",
      "image": "assets/img/scene-8-sunset.webp",
      "audio": "assets/audio/nar-{lang}-sunset.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "The sky turns pink and gold.",
          "Goodnight, sun! What a day!",
          "Thank you, pond, for today."
        ],
        "ko": [
          "하늘이 분홍빛, 금빛으로 물들어요.",
          "잘 자, 해님! 정말 멋진 하루였어!",
          "연못아, 오늘 고마워."
        ],
        "es": [
          "El cielo se vuelve rosa y dorado.",
          "¡Buenas noches, sol! ¡Qué día!",
          "Gracias, estanque, por este día."
        ],
        "zh": [
          "天空变成粉色和金色。",
          "晚安，太阳！今天真开心！",
          "谢谢你，池塘，谢谢今天。"
        ]
      }
    },
    {
      "id": "goodnight",
      "kind": "scene",
      "image": "assets/img/scene-9-goodnight.webp",
      "audio": "assets/audio/nar-{lang}-goodnight.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/goodnight.mp4",
      "ending": true,
      "lines": {
        "en": [
          "Twinkle, twinkle, little stars.",
          "Goodnight, little sunny pond.",
          "\"Same time tomorrow?\" \"Yes!\""
        ],
        "ko": [
          "반짝반짝, 작은 별들.",
          "잘 자, 작은 햇살 연못.",
          "“내일 같은 시간에?” “응!”"
        ],
        "es": [
          "Brilla, brilla, estrellita.",
          "Buenas noches, estanque soleado.",
          "“¿Mañana a la misma hora?” “¡Sí!”"
        ],
        "zh": [
          "一闪一闪，小星星。",
          "晚安，小小的阳光池塘。",
          "“明天同一时间？”“好！”"
        ]
      }
    }
  ]
};
