/* ============================================================
   ✍️ 나만의 레오 스튜디오 / My Leo Studio
   - 성인 힐링관(어른들을 위한) 인터랙티브 체험
   - 이름·기분·테마 색감 → 4컷 힐링 카드 (캔버스, 클라이언트 전용)
   - 선물용 맞춤 감사·위로 카드북 모드
   - 외부 API 키 없이 브라우저 안에서만 동작
   ============================================================ */
(function () {
  'use strict';

  var BASE = (window.PLATFORM_CFG && window.PLATFORM_CFG.base) || '.';

  function asset(p) { return BASE + '/' + p; }

  /* ---------- palette ---------- */
  var PALETTES = [
    { id: 'midnight', ko: '미드나잇 블루', en: 'Midnight Blue', c1: '#0D1530', c2: '#2C3E70', accent: '#F2C879', ink: '#FFF7E8', sub: '#C3CAE4', shade: 'rgba(6,10,26,.72)' },
    { id: 'lavender', ko: '라벤더 드림', en: 'Lavender Dream', c1: '#3B2F6B', c2: '#7C6BC0', accent: '#FFE3B3', ink: '#FFF8F0', sub: '#DAD3F1', shade: 'rgba(24,16,52,.62)' },
    { id: 'sunset', ko: '선셋 코랄', en: 'Sunset Coral', c1: '#7A3546', c2: '#E07A55', accent: '#FFE6C4', ink: '#FFF8F0', sub: '#F6D6C6', shade: 'rgba(46,16,24,.60)' },
    { id: 'forest', ko: '포레스트 세이지', en: 'Forest Sage', c1: '#123B2F', c2: '#3F7A5C', accent: '#F5E1A4', ink: '#F6F1E2', sub: '#C6D9CD', shade: 'rgba(6,24,18,.64)' },
    { id: 'cream', ko: '골드 크림', en: 'Gold Cream', c1: '#F8F0E2', c2: '#E9D6B8', accent: '#B07437', ink: '#3A2C20', sub: '#7C6650', shade: 'rgba(58,40,24,.62)' }
  ];

  /* ---------- moods: 4컷 문구 + 대표 문구 ---------- */
  var MOODS = {
    burnout: {
      ko: '번아웃', en: 'Burnout',
      kicker: { ko: '오늘의 기분 · 번아웃', en: 'TODAY\u2019S MOOD \u00B7 BURNOUT' },
      lines: {
        ko: ['오늘 하루도 정말 애썼어요.', '다 비우지 않아도 괜찮아요.', '따뜻한 차 한 잔, 불을 낮춰요.', '내일의 나는 조금 더 가벼울 거예요.'],
        en: ['You did so much today.', 'It\u2019s okay to leave some things undone.', 'Warm tea. Lamp turned low.', 'Tomorrow\u2019s you will feel a little lighter.']
      },
      main: { ko: '지금은 멈춰도 괜찮은 밤이에요. {name}님, 오늘도 수고했어요.', en: 'It\u2019s okay to stop tonight, {name}. You did well today.' },
      mainPlain: { ko: '지금은 멈춰도 괜찮은 밤이에요. 오늘도 수고했어요.', en: 'It\u2019s okay to stop tonight. You did well today.' },
      images: ['leo-05', 'leo-01', 'leo-07', 'leo-11'],
      giftImage: 'leo-01'
    },
    sleep: {
      ko: '불면', en: 'Sleepless',
      kicker: { ko: '오늘의 기분 · 불면', en: 'TODAY\u2019S MOOD \u00B7 SLEEPLESS' },
      lines: {
        ko: ['생각이 많아지는 밤이에요.', '창밖의 빗소리에 귀를 기울여요.', '숨을 길게, 천천히 내쉬어요.', '잘 자요, 오늘의 나.'],
        en: ['Thoughts get loud at night.', 'Listen to the rain on the window.', 'Breathe out, long and slow.', 'Good night, dear today\u2019s me.']
      },
      main: { ko: '{name}님, 오늘 밤은 아무것도 해결하지 않아도 괜찮아요.', en: '{name}, tonight you don\u2019t have to solve anything.' },
      mainPlain: { ko: '오늘 밤은 아무것도 해결하지 않아도 괜찮아요.', en: 'Tonight you don\u2019t have to solve anything.' },
      images: ['leo-01', 'leo-11', 'leo-06', 'leo-07'],
      giftImage: 'leo-01'
    },
    newstart: {
      ko: '새 출발', en: 'New start',
      kicker: { ko: '오늘의 기분 · 새 출발', en: 'TODAY\u2019S MOOD \u00B7 NEW START' },
      lines: {
        ko: ['작은 첫걸음이면 충분해요.', '문을 열면 새 아침이 있어요.', '천천히, 그러나 꾸준히.', '당신의 계절이 시작됩니다.'],
        en: ['A small first step is enough.', 'Open the door — a new morning is there.', 'Slowly, and steadily.', 'Your season is beginning.']
      },
      main: { ko: '{name}님의 새로운 시작을 응원해요.', en: 'Cheering for your new beginning, {name}.' },
      mainPlain: { ko: '새로운 시작을 응원해요.', en: 'Cheering for your new beginning.' },
      images: ['leo-04', 'leo-09', 'leo-08', 'leo-11'],
      giftImage: 'leo-09'
    },
    thanks: {
      ko: '감사', en: 'Gratitude',
      kicker: { ko: '오늘의 기분 · 감사', en: 'TODAY\u2019S MOOD \u00B7 GRATITUDE' },
      lines: {
        ko: ['함께한 순간들을 떠올려요.', '작은 친절이 오늘을 만들었어요.', '고맙다는 말은 마음을 비춥니다.', '오늘의 감사를 오래 간직해요.'],
        en: ['Remember the moments we shared.', 'Small kindnesses made today.', 'A thank-you lights up the heart.', 'Keep today\u2019s gratitude close.']
      },
      main: { ko: '{name}님, 오늘 하루도 고마웠어요.', en: 'Thank you for today, {name}.' },
      mainPlain: { ko: '오늘 하루도 고마웠어요.', en: 'Thank you for today.' },
      images: ['leo-07', 'leo-03', 'leo-02', 'leo-10'],
      giftImage: 'leo-07'
    }
  };

  var T = {
    ko: {
      title: '나만의 레오 스튜디오',
      sub: '이름과 오늘의 기분, 테마 색감을 고르면 4컷 힐링 카드가 바로 만들어져요. 이미지로 저장하거나, 선물용 카드북으로 보낼 수 있어요.',
      modeSelf: '나를 위한 4컷 카드', modeGift: '선물용 감사·위로 카드북',
      name: '이름 / 호칭', namePh: '오늘의 나',
      mood: '오늘의 기분', palette: '테마 색감',
      to: '받는 사람 이름', toPh: '소중한 사람',
      msg: '전하고 싶은 한마디', msgPh: '오늘 고마웠어요. 따뜻한 밤 보내요.',
      from: '보내는 사람 (선택)', fromPh: '나',
      make: '카드 만들기', download: '이미지 저장', share: '공유하기', save: '내 카드북에 저장',
      saved: '내 카드북에 저장했어요. 상단 \u2018내 서재\u2019에서 다시 볼 수 있어요.',
      savedFail: '저장 공간이 부족해 카드북에 담지 못했어요. 이미지 저장을 이용해 주세요.',
      shared: '공유 창을 열었어요.', shareFallback: '이 브라우저에서는 공유 대신 \u2018이미지 저장\u2019을 이용해 주세요.',
      defaultMain: '오늘도 수고한 나에게',
      hint: '✨ 외부 서버 없이 이 브라우저 안에서만 만들어집니다.'
    },
    en: {
      title: 'My Leo Studio',
      sub: 'Pick a name, a mood and a colour theme — get a 4-cut healing Leo card right away. Save it as an image, or make a gift cardbook for someone you love.',
      modeSelf: '4-cut card for me', modeGift: 'Gift cardbook',
      name: 'Name / nickname', namePh: 'Today\u2019s me',
      mood: 'Today\u2019s mood', palette: 'Colour theme',
      to: 'To', toPh: 'Someone dear',
      msg: 'A short message', msgPh: 'Thank you for today. Have a soft evening.',
      from: 'From (optional)', fromPh: 'Me',
      make: 'Make my card', download: 'Save image', share: 'Share', save: 'Save to my cards',
      saved: 'Saved to My cards. Find it again under \u2018My Library\u2019.',
      savedFail: 'Not enough storage to save. Please use “Save image”.',
      shared: 'Share sheet opened.', shareFallback: 'This browser has no share sheet — use “Save image” instead.',
      defaultMain: 'After a Long Day',
      hint: '✨ Everything is made inside this browser — no server, no upload.'
    }
  };

  /* ---------- canvas utils ---------- */
  function roundRect(ctx, x, y, w, h, r) {
    if (typeof r === 'number') r = { tl: r, tr: r, br: r, bl: r };
    ctx.beginPath();
    ctx.moveTo(x + r.tl, y);
    ctx.lineTo(x + w - r.tr, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r.tr);
    ctx.lineTo(x + w, y + h - r.br); ctx.quadraticCurveTo(x + w, y + h, x + w - r.br, y + h);
    ctx.lineTo(x + r.bl, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r.bl);
    ctx.lineTo(x, y + r.tl); ctx.quadraticCurveTo(x, y, x + r.tl, y);
    ctx.closePath();
  }

  var imgCache = {};
  function loadImg(src) {
    if (imgCache[src]) return Promise.resolve(imgCache[src]);
    return new Promise(function (resolve, reject) {
      var im = new Image();
      im.onload = function () { imgCache[src] = im; resolve(im); };
      im.onerror = function () { reject(new Error('img ' + src)); };
      im.src = src;
    });
  }

  function drawCover(ctx, img, x, y, w, h, r, focusY) {
    var ir = img.width / img.height, tr = w / h, sw, sh, sx, sy;
    if (ir > tr) { sh = img.height; sw = sh * tr; sx = (img.width - sw) / 2; sy = 0; }
    else { sw = img.width; sh = sw / tr; sx = 0; sy = (img.height - sh) * (focusY == null ? 0.4 : focusY); }
    ctx.save();
    roundRect(ctx, x, y, w, h, r);
    ctx.clip();
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    ctx.restore();
  }

  function wrapText(ctx, text, maxWidth) {
    var out = [];
    String(text || '').split('\n').forEach(function (para) {
      var tokens = para.match(/\S+\s*/g) || [''];
      var line = '';
      tokens.forEach(function (tok) {
        var test = line + tok;
        if (ctx.measureText(test).width <= maxWidth) { line = test; return; }
        if (line) { out.push(line.replace(/\s+$/, '')); line = ''; }
        if (ctx.measureText(tok).width <= maxWidth) { line = tok; return; }
        var cur = '';
        tok.replace(/\s+$/, '').split('').forEach(function (ch) {
          if (ctx.measureText(cur + ch).width > maxWidth && cur) { out.push(cur); cur = ch; }
          else cur += ch;
        });
        line = cur + ' ';
      });
      if (line.trim()) out.push(line.replace(/\s+$/, ''));
    });
    return out;
  }

  function font(size, weight, family) {
    return (weight || 700) + ' ' + size + 'px ' + (family || '"Noto Serif KR", "Playfair Display", Georgia, serif');
  }
  var SANS = '"Pretendard Variable", Pretendard, "Noto Sans KR", sans-serif';

  function dateLabel() {
    var d = new Date();
    return d.getFullYear() + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + ('0' + d.getDate()).slice(-2);
  }
  function fileStamp() {
    var d = new Date();
    return '' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2) + '-' + ('0' + d.getHours()).slice(-2) + ('0' + d.getMinutes()).slice(-2);
  }

  /* ---------- card drawing ---------- */
  function drawSelfCard(ctx, opt) {
    var W = 900, H = 1200;
    var pal = opt.palette, mood = opt.mood, lang = opt.lang;
    var t = T[lang], md = MOODS[mood];
    var name = (opt.name || '').trim();

    // background
    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, pal.c1); g.addColorStop(1, pal.c2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // soft glow
    var rg = ctx.createRadialGradient(W * 0.86, H * 0.06, 10, W * 0.86, H * 0.06, 420);
    rg.addColorStop(0, hexA(pal.accent, 0.34)); rg.addColorStop(1, hexA(pal.accent, 0));
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

    // header
    ctx.fillStyle = pal.accent; ctx.font = font(17, 800, SANS);
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    ctx.fillText('MIMI STUDIO LAB \u00B7 LEO HEALING STUDIO', 56, 62);
    ctx.textAlign = 'right'; ctx.fillStyle = pal.sub; ctx.font = font(16, 600, SANS);
    ctx.fillText(dateLabel(), W - 56, 62);

    // headline
    ctx.textAlign = 'left'; ctx.fillStyle = pal.ink; ctx.font = font(50, 900);
    var head = name ? (lang === 'ko' ? (name + '\ub2d8\uc758 \uc624\ub298') : ('Today, ' + name))
                    : (lang === 'ko' ? '\uc624\ub298\ub3c4 \uc218\uace0\ud55c \ub098\uc5d0\uac8c' : 'After a Long Day');
    ctx.fillText(head, 56, 138);

    ctx.fillStyle = pal.accent; ctx.font = font(20, 700, SANS);
    ctx.fillText(md.kicker[lang], 58, 176);

    // 2x2 panels
    var imgs = opt.images;
    var x0 = 56, y0 = 206, cw = 384, ch = 344, gp = 20;
    for (var i = 0; i < 4; i++) {
      var cx = x0 + (i % 2) * (cw + gp);
      var cy = y0 + Math.floor(i / 2) * (ch + gp);
      drawCover(ctx, imgs[i], cx, cy, cw, ch, 24, 0.42);
      // bottom shade for caption
      var sg = ctx.createLinearGradient(0, cy + ch - 140, 0, cy + ch);
      sg.addColorStop(0, 'rgba(6,10,24,0)'); sg.addColorStop(1, pal.shade);
      ctx.save(); roundRect(ctx, cx, cy, cw, ch, 24); ctx.clip();
      ctx.fillStyle = sg; ctx.fillRect(cx, cy + ch - 150, cw, 150);
      ctx.restore();
      // numerals
      ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.font = font(17, 800, SANS); ctx.textAlign = 'left';
      ctx.fillText('0' + (i + 1), cx + 18, cy + 30);
      // caption
      ctx.fillStyle = '#FFF9EE'; ctx.font = font(lang === 'ko' ? 24 : 22, 700);
      var capLines = wrapText(ctx, md.lines[lang][i], cw - 36);
      var baseY = cy + ch - 20 - (capLines.length - 1) * 30;
      for (var k = 0; k < capLines.length && k < 3; k++) ctx.fillText(capLines[k], cx + 18, baseY + k * 30);
    }

    // main message
    var mainText = name ? md.main[lang].replace('{name}', name) : md.mainPlain[lang];
    ctx.fillStyle = pal.ink; ctx.textAlign = 'center'; ctx.font = font(lang === 'ko' ? 30 : 27, 700);
    var ml = wrapText(ctx, mainText, 760);
    var my = 1000 - Math.max(0, (ml.length - 2)) * 20;
    for (var m = 0; m < ml.length; m++) { ctx.fillText(ml[m], W / 2, my + m * 40); }

    // footer
    ctx.fillStyle = pal.sub; ctx.font = font(15, 600, SANS); ctx.textAlign = 'left';
    ctx.fillText('\ubbf8\ubbf8\uc2a4\ud1a0\ub514\uc624\ub7a9 \u00B7 Mimi Studio Lab', 56, 1160);
    ctx.textAlign = 'right';
    ctx.fillText('mimistudiolab.github.io/star-fortune/platform', W - 56, 1160);
  }

  function drawGiftCard(ctx, opt) {
    var W = 900, H = 1200;
    var pal = opt.palette, mood = opt.mood, lang = opt.lang, t = T[lang];
    var to = (opt.to || '').trim() || t.toPh;
    var from = (opt.from || '').trim();
    var msg = (opt.msg || '').trim() || (lang === 'ko'
      ? to + '\ub2d8, \uc624\ub298\ub3c4 \uace0\ub9c8\uc6cc\uc694. \ub2f9\uc2e0\uc758 \ud558\ub8e8\uac00 \ud3ec\uADfc\ud558\uae30\ub97c \ubc14\ub77c\uc694.'
      : 'Thank you for today, ' + to + '. I hope your evening is soft and warm.');

    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, pal.c1); g.addColorStop(1, pal.c2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var rg = ctx.createRadialGradient(W * 0.12, H * 0.92, 10, W * 0.12, H * 0.92, 460);
    rg.addColorStop(0, hexA(pal.accent, 0.30)); rg.addColorStop(1, hexA(pal.accent, 0));
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

    ctx.textAlign = 'left'; ctx.fillStyle = pal.accent; ctx.font = font(17, 800, SANS);
    ctx.fillText('A GIFT CARD FROM MIMI STUDIO LAB', 56, 62);
    ctx.textAlign = 'right'; ctx.fillStyle = pal.sub; ctx.font = font(16, 600, SANS);
    ctx.fillText(dateLabel(), W - 56, 62);

    ctx.textAlign = 'left'; ctx.fillStyle = pal.accent; ctx.font = font(22, 700, SANS);
    ctx.fillText(lang === 'ko' ? '\uC120\uBB3C\uD558\uB294 \uB9C8\uC74C' : 'A LITTLE GIFT', 58, 112);
    ctx.fillStyle = pal.ink; ctx.font = font(lang === 'ko' ? 56 : 54, 900);
    ctx.fillText((lang === 'ko' ? 'To. ' : 'To, ') + to, 56, 186);

    // hero image
    drawCover(ctx, opt.image, 56, 226, W - 112, 470, 28, 0.36);

    // message
    ctx.fillStyle = pal.ink; ctx.textAlign = 'center'; ctx.font = font(lang === 'ko' ? 34 : 31, 700);
    var lines = wrapText(ctx, '\u201C' + msg + '\u201D', 740);
    var startY = 770;
    for (var i = 0; i < lines.length && i < 5; i++) ctx.fillText(lines[i], W / 2, startY + i * 50);

    // from
    if (from) {
      ctx.textAlign = 'center'; ctx.fillStyle = pal.accent; ctx.font = font(24, 700);
      ctx.fillText('\u2014 ' + (lang === 'ko' ? 'From. ' : 'From, ') + from, W / 2, 1040);
    }
    ctx.fillStyle = pal.sub; ctx.font = font(15, 600, SANS); ctx.textAlign = 'left';
    ctx.fillText('\ubbf8\ubbf8\uc2a4\ud1a0\ub514\uc624\ub7a9 \u00B7 Mimi Studio Lab', 56, 1160);
    ctx.textAlign = 'right';
    ctx.fillText('mimistudiolab.github.io/star-fortune/platform', W - 56, 1160);
  }

  function hexA(hex, a) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  /* ---------- mount ---------- */
  function mount(el, lang) {
    lang = lang === 'en' ? 'en' : 'ko';
    var t = T[lang];
    var st = { mode: 'self', mood: 'burnout', palette: 'midnight', name: '', to: '', msg: '', from: '' };
    var canvas = null, ctx = null, lastBlob = null, lastUrl = null, busy = false;

    function html() {
      var palOpts = PALETTES.map(function (p, i) {
        return '<button type="button" class="swatch' + (i === 0 ? ' on' : '') + '" data-pal="' + p.id + '" aria-label="' + (lang === 'ko' ? p.ko : p.en) + '" style="background:linear-gradient(135deg,' + p.c1 + ',' + p.c2 + ')"></button>';
      }).join('');
      var moodOpts = Object.keys(MOODS).map(function (k, i) {
        return '<button type="button" class="opt' + (i === 0 ? ' on' : '') + '" data-mood="' + k + '">' + (lang === 'ko' ? MOODS[k].ko : MOODS[k].en) + '</button>';
      }).join('');

      return '<div class="studio">' +
        '<div class="studio-controls">' +
        '<h4>' + t.title + '</h4>' +
        '<p class="studio-sub">' + t.sub + '</p>' +
        '<div class="studio-mode" id="stMode">' +
        '<button type="button" data-mode="self" class="on">' + t.modeSelf + '</button>' +
        '<button type="button" data-mode="gift">' + t.modeGift + '</button>' +
        '</div>' +
        '<label for="stName">' + t.name + '</label>' +
        '<input type="text" id="stName" maxlength="14" placeholder="' + t.namePh + '" autocomplete="off">' +
        '<div id="stGiftFields" hidden>' +
        '<label for="stTo">' + t.to + '</label>' +
        '<input type="text" id="stTo" maxlength="14" placeholder="' + t.toPh + '" autocomplete="off">' +
        '<label for="stMsg">' + t.msg + '</label>' +
        '<textarea id="stMsg" maxlength="120" placeholder="' + t.msgPh + '"></textarea>' +
        '<label for="stFrom">' + t.from + '</label>' +
        '<input type="text" id="stFrom" maxlength="14" placeholder="' + t.fromPh + '" autocomplete="off">' +
        '</div>' +
        '<label>' + t.mood + '</label>' +
        '<div class="opt-row" id="stMoods">' + moodOpts + '</div>' +
        '<label>' + t.palette + '</label>' +
        '<div class="opt-row" id="stPals">' + palOpts + '</div>' +
        '<div class="mt14"><button type="button" class="btn accent block" id="stMake">\u2728 ' + t.make + '</button></div>' +
        '<p class="studio-msg mt6">' + t.hint + '</p>' +
        '</div>' +
        '<div class="studio-preview">' +
        '<div class="studio-canvas-wrap"><canvas id="stCanvas" width="900" height="1200" aria-label="Leo healing card preview"></canvas></div>' +
        '<div class="studio-actions">' +
        '<button type="button" class="btn primary" id="stDownload">\u2B07 ' + t.download + '</button>' +
        '<button type="button" class="btn" id="stShare">\u21AA ' + t.share + '</button>' +
        '<button type="button" class="btn" id="stSaveCard">\u2661 ' + t.save + '</button>' +
        '</div>' +
        '<div class="studio-msg" id="stMsg"></div>' +
        '</div></div>';
    }

    el.innerHTML = html();
    canvas = el.querySelector('#stCanvas');
    ctx = canvas.getContext('2d');

    function $(s) { return el.querySelector(s); }
    function $$(s) { return Array.prototype.slice.call(el.querySelectorAll(s)); }
    function palById(id) { for (var i = 0; i < PALETTES.length; i++) if (PALETTES[i].id === id) return PALETTES[i]; return PALETTES[0]; }

    function render() {
      if (!ctx) return;
      var pal = palById(st.palette);
      if (busy) return;
      busy = true;
      try { canvas.width = canvas.width; } catch (e) {}

      if (st.mode === 'self') {
        var md = MOODS[st.mood];
        var srcs = md.images.map(function (id) { return asset('assets/leo/' + id + '/cover.webp'); });
        Promise.all(srcs.map(loadImg)).then(function (imgs) {
          drawSelfCard(ctx, { palette: pal, mood: st.mood, lang: lang, name: st.name, images: imgs });
          busy = false; lastBlob = null; lastUrl = null;
        }).catch(function (err) { busy = false; console.warn(err); });
      } else {
        var imgSrc = asset('assets/leo/' + MOODS[st.mood].giftImage + '/cover.webp');
        loadImg(imgSrc).then(function (img) {
          drawGiftCard(ctx, { palette: pal, mood: st.mood, lang: lang, to: st.to, msg: st.msg, from: st.from, image: img });
          busy = false; lastBlob = null; lastUrl = null;
        }).catch(function (err) { busy = false; console.warn(err); });
      }
    }

    function readInputs() {
      st.name = ($('#stName') || {}).value || '';
      var toEl = $('#stTo'), msgEl = $('#stMsg'), fromEl = $('#stFrom');
      st.to = toEl ? toEl.value : '';
      st.msg = msgEl ? msgEl.value : '';
      st.from = fromEl ? fromEl.value : '';
    }

    // mode toggle
    $$('#stMode button').forEach(function (b) {
      b.addEventListener('click', function () {
        st.mode = b.dataset.mode;
        $$('#stMode button').forEach(function (x) { x.classList.toggle('on', x === b); });
        $('#stGiftFields').hidden = st.mode !== 'gift';
        render();
      });
    });
    // mood
    $$('#stMoods .opt').forEach(function (b) {
      b.addEventListener('click', function () {
        st.mood = b.dataset.mood;
        $$('#stMoods .opt').forEach(function (x) { x.classList.toggle('on', x === b); });
        render();
      });
    });
    // palette
    $$('#stPals .swatch').forEach(function (b) {
      b.addEventListener('click', function () {
        st.palette = b.dataset.pal;
        $$('#stPals .swatch').forEach(function (x) { x.classList.toggle('on', x === b); });
        render();
      });
    });
    // inputs live update (debounced)
    var tid = null;
    ['stName', 'stTo', 'stMsg', 'stFrom'].forEach(function (id) {
      var inp = el.querySelector('#' + id);
      if (!inp) return;
      inp.addEventListener('input', function () {
        readInputs();
        clearTimeout(tid); tid = setTimeout(render, 260);
      });
    });
    $('#stMake').addEventListener('click', function () { readInputs(); render(); });

    function toBlob() {
      return new Promise(function (resolve) { canvas.toBlob(function (b) { resolve(b); }, 'image/png'); });
    }
    $('#stDownload').addEventListener('click', function () {
      toBlob().then(function (blob) {
        if (!blob) return;
        var a = document.createElement('a');
        var url = URL.createObjectURL(blob);
        a.href = url;
        a.download = 'mimi-leo-' + (st.mode === 'gift' ? 'gift' : st.mood) + '-' + fileStamp() + '.png';
        document.body.appendChild(a); a.click();
        setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 400);
        $('#stMsg').textContent = lang === 'ko' ? '이미지로 저장했어요.' : 'Image saved.';
      });
    });
    $('#stShare').addEventListener('click', function () {
      toBlob().then(function (blob) {
        if (!blob) return;
        var file = new File([blob], 'mimi-leo-card.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: 'Mimi Studio Lab \u00B7 Leo Card', text: lang === 'ko' ? '오늘의 레오 힐링 카드' : 'A healing Leo card for today' })
            .then(function () { $('#stMsg').textContent = t.shared; })
            .catch(function () {});
        } else {
          $('#stMsg').textContent = t.shareFallback;
        }
      });
    });
    $('#stSaveCard').addEventListener('click', function () {
      try {
        var arr = JSON.parse(localStorage.getItem('msl.cards.v1') || '[]');
        var id = 'c' + Date.now();
        var title = st.mode === 'gift'
          ? (lang === 'ko' ? '선물 카드 \u00B7 ' + (st.to || t.toPh) : 'Gift card \u00B7 ' + (st.to || t.toPh))
          : (lang === 'ko' ? (st.name || t.namePh) + '\ub2d8\uc758 4\ucef7' : '4-cut \u00B7 ' + (st.name || t.namePh));
        var dataUrl = canvas.toDataURL('image/jpeg', 0.86);
        arr.unshift({ id: id, title: title, dataUrl: dataUrl, ts: new Date().toISOString(), file: 'mimi-leo-card-' + id + '.jpg' });
        if (arr.length > 8) arr = arr.slice(0, 8);
        localStorage.setItem('msl.cards.v1', JSON.stringify(arr));
        $('#stMsg').textContent = t.saved;
        if (window.MSLPlatform && window.MSLPlatform.openDrawer) { /* drawer re-render on next open */ }
        if (window.MSLPlatform) { try { window.MSLPlatform.renderDrawer && window.MSLPlatform.renderDrawer(); } catch (e) {} }
      } catch (e) {
        $('#stMsg').textContent = t.savedFail;
      }
    });

    // font loading then first render
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { render(); });
    }
    render();
  }

  window.MSLStudio = { mount: mount };
})();
