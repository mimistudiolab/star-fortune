/* ============================================================
   Mimi Studio Lab — Content Platform (hub / kr / en)
   - catalog.json 한 곳에서 카탈로그를 불러와 세 뷰를 렌더링
   - 레오 12편 이후 추가: catalog.json 의 leo 배열에 한 줄만 추가
   ============================================================ */
(function () {
  'use strict';

  var CFG = window.PLATFORM_CFG || { view: 'hub', base: '.', lang: 'ko' };
  var VIEW = CFG.view;
  var BASE = CFG.base;
  var PLAT = window.PLATFORM_CONFIG || { toss: { clientKey: '' } };
  var LANG = CFG.lang || 'ko';
  var QS = new URLSearchParams(location.search);
  if (VIEW === 'hub') {
    LANG = QS.get('lang') || CFG.lang || ((navigator.language || '').toLowerCase().indexOf('ko') === 0 ? 'ko' : 'en');
  }
  var CAT = null;
  var state = { filter: 'all', q: '', drawerTab: 'library' };

  /* ---------- tiny helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function asset(p) { return BASE + '/' + p; }
  function L(ko, en) { return LANG === 'ko' ? ko : en; }
  function fmtKrw(n) { return '\u20A9' + Number(n).toLocaleString('ko-KR'); }
  function fmtUsd(n) { return '$' + Number(n).toFixed(2); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function getLS(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function setLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate());
  }
  function toast(msg) {
    var el = $('#toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }
  function viewUrl(v) {
    if (v === 'kr') return BASE + '/kr/index.html';
    if (v === 'en') return BASE + '/en/index.html';
    return BASE + '/index.html';
  }
  function readerUrl(it, lang) {
    return CAT.readerBase + it.dir + '/' + (lang === 'en' ? '?lang=en' : '');
  }

  /* ---------- catalog lookup ---------- */
  function findLeo(id) { for (var i = 0; i < CAT.leo.length; i++) if (CAT.leo[i].id === id) return CAT.leo[i]; return null; }
  function findColoring(id) { for (var i = 0; i < CAT.coloring.length; i++) if (CAT.coloring[i].id === id) return CAT.coloring[i]; return null; }
  function findEbook(id) { for (var i = 0; i < CAT.ebooks.length; i++) if (CAT.ebooks[i].id === id) return CAT.ebooks[i]; return null; }
  function findHealing(id) { for (var i = 0; i < CAT.healing.items.length; i++) if (CAT.healing.items[i].id === id) return CAT.healing.items[i]; return null; }

  /* ============================================================
     CATALOG RENDERING
     ============================================================ */
  function leoCard(it) {
    var t = it[LANG];
    var other = it[LANG === 'ko' ? 'en' : 'ko'];
    var priceHtml;
    if (VIEW === 'en') {
      priceHtml = '<span class="price">' + fmtUsd(it.priceUsd) + '</span>';
    } else if (VIEW === 'kr') {
      priceHtml = '<span class="price"><span class="free">' + L('무료 열람', '\uBB34\uB8CC') + '</span></span>';
    } else {
      priceHtml = '<span class="price"><span class="free">' + L('무료 열람', 'Free') + '</span> <em>\u00B7 ' + fmtUsd(it.priceUsd) + '</em></span>';
    }
    return '<article class="card leo-card" id="item-' + it.id + '" data-id="' + it.id + '" data-type="leo" tabindex="0" role="button" aria-label="' + esc(t.title) + '">' +
      '<div class="thumb ar-916"><img loading="lazy" src="' + asset(it.cover) + '" alt="' + esc(t.title) + '">' +
      '<span class="num">' + pad2(it.num) + '</span>' +
      '<span class="tag">' + esc(it.badge) + '</span>' +
      '<span class="play-hint">\u25B6 ' + L('맛보기', 'Preview') + '</span></div>' +
      '<div class="card-body">' +
      '<h3>' + esc(t.title) + '</h3>' +
      '<p class="sub">' + esc(t.sub) + '</p>' +
      '<div class="card-foot">' + priceHtml + '<span class="cta">' + L('1장면 맛보기', 'Preview') + '</span></div>' +
      '</div></article>';
  }

  function coloringCard(it) {
    var t = it[LANG];
    var price;
    if (VIEW === 'en') price = fmtUsd(it.priceUsd);
    else if (VIEW === 'kr') price = fmtKrw(it.priceKrw);
    else price = fmtKrw(it.priceKrw) + ' <em>\u00B7 ' + fmtUsd(it.priceUsd) + '</em>';
    return '<article class="card" id="item-' + it.id + '" data-id="' + it.id + '" data-type="coloring" tabindex="0" role="button" aria-label="' + esc(t.title) + '">' +
      '<div class="thumb ar-169"><img loading="lazy" src="' + asset(it.cover) + '" alt="' + esc(t.title) + '"></div>' +
      '<div class="card-body">' +
      '<span class="k">' + L('Cozy 컬러링북', 'COZY COLORING BOOK') + '</span>' +
      '<h3>' + esc(t.title) + '</h3>' +
      '<p class="sub">' + esc(t.sub) + '</p>' +
      '<div class="card-foot"><span class="price">' + price + '</span><span class="cta">' + L('미리보기', 'View') + '</span></div>' +
      '</div></article>';
  }

  function ebookCard(it) {
    return '<article class="card book-card" id="item-' + it.id + '" data-id="' + it.id + '" data-type="ebook" tabindex="0" role="button" aria-label="' + esc(it.title) + '">' +
      '<div class="thumb ar-57"><img loading="lazy" src="' + asset(it.cover) + '" alt="' + esc(it.title) + '"></div>' +
      '<div class="card-body">' +
      '<span class="k">' + L('실무 전자책', 'PRACTICAL EBOOK') + '</span>' +
      '<h3>' + esc(it.title) + '</h3>' +
      '<p class="sub">' + esc(it.subtitle) + '</p>' +
      '<div class="card-foot"><span class="price">' + fmtKrw(it.priceKrw) + '</span><span class="cta">' + L('결제하기', 'Details') + '</span></div>' +
      '</div></article>';
  }

  function secHead(kicker, title, sub, count) {
    return '<div class="sec-head"><div><span class="kicker">' + kicker + '</span><h2>' + title + '</h2>' +
      (sub ? '<p class="sub">' + sub + '</p>' : '') + '</div>' +
      (count ? '<span class="count">' + count + '</span>' : '') + '</div>';
  }

  function leoSectionHTML() {
    var cards = CAT.leo.map(leoCard).join('');
    var count = '<b>' + CAT.leo.length + '</b>' + L('\uD3B8', ' stories');
    return '<section class="sec" data-cat="leo">' + secHead('LITTLE LEO · MOTION STORYBOOKS',
      L('레오 모션 동화', 'Little Leo Motion Storybooks'),
      L('아기 사자 레오의 움직이는 동화 전 11편 \u00B7 1장면 바로 맛보기 \u00B7 국내 무료 전체 열람', 'Interactive motion storybooks with narration \u00B7 preview a scene right here'),
      count) + '<div class="grid leo-grid">' + cards + '</div></section>';
  }
  function coloringSectionHTML() {
    var cards = CAT.coloring.map(coloringCard).join('');
    return '<section class="sec" data-cat="coloring">' + secHead('COZY COLORING BOOKS',
      L('Cozy 컬러링북', 'Cozy Coloring Books'),
      L('45~48장의 굵고 쉬운 도안 \u00B7 인쇄용 PDF 3종', '3 printable PDF coloring books \u00B7 45\u201348 pages \u00B7 bold & easy'),
      '<b>' + CAT.coloring.length + '</b>' + L('\uC885', ' books')) +
      '<div class="grid col3">' + cards + '</div></section>';
  }
  function ebooksSectionHTML() {
    var cards = CAT.ebooks.map(ebookCard).join('');
    return '<section class="sec" data-cat="ebooks">' + secHead('PRACTICAL EBOOKS', L('실무 전자책', 'Practical Ebooks'),
      L('AI 프롬프트 \u00B7 그록봇 \u00B7 전자책 작가 \u00B7 안전보건 \u00B7 에세이 6권', 'Korean-language practical ebooks'),
      '<b>' + CAT.ebooks.length + '</b>' + L('\uAD8C', ' books')) +
      '<div class="grid col3">' + cards + '</div></section>';
  }

  function membershipHTML() {
    var m = CAT.membership;
    var live = Date.now() >= new Date(m.launchAt).getTime();
    var cta;
    if (VIEW === 'en') {
      cta = live
        ? '<a class="btn gumroad-button" href="' + esc(m.gumroad) + '">Join \u2014 $4.99 / month</a>'
        : '<span class="btn" aria-disabled="true" style="opacity:.62">Opens Dec 19 \u00B7 7:30 AM KST</span><span class="soon">Gumroad product opens Dec 19, 7:30 AM KST</span>';
    } else if (VIEW === 'hub') {
      cta = '<a class="btn accent" href="' + viewUrl('en') + '#membership">' + L('영문 멤버십 보기 (Global)', 'View on Global') + ' \u2192</a>';
    } else {
      cta = '<a class="btn accent" href="' + viewUrl('en') + '#membership">Global \u00B7 $4.99 / month \u2192</a>';
    }
    var includes = m.includes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    return '<div class="member" id="membership">' +
      '<div class="m-cover"><img loading="lazy" src="' + asset(m.cover) + '" alt="Little Leo All-Access Monthly"></div>' +
      '<div class="m-body"><span class="kicker">MEMBERSHIP \u00B7 $4.99 / MONTH</span>' +
      '<h3>Little Leo All-Access Monthly</h3><p>' + esc(m.summary) + '</p><ul>' + includes + '</ul>' +
      '<div class="m-cta"><span class="m-price">$4.99 <small>/ month</small></span>' + cta + '</div></div></div>';
  }

  /* ============================================================
     ADULT HEALING LOUNGE
     ============================================================ */
  var ESSAY = {
    ko: [
      '\uD1F4\uADFC\uAE38, \uBC84\uC2A4 \uCC3D\uC5D0 \uBE44\uCE5C \uC5BC\uAD74\uC774 \uC870\uAE08 \uB0AF\uC124\uAC8C \uB290\uAECD\uC9C8 \uB54C\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uD558\uB8E8 \uC885\uC77C \uB204\uAD70\uAC00\uC758 \uC694\uCCAD\uC5D0 \uB300\uB2F5\uD558\uB290\uB77C \uC815\uC791 \uB098\uC5D0\uAC8C\uB294 \uC544\uBB34 \uB9D0\uB3C4 \uAC74\uB124\uC9C0 \uBABB\uD55C \uB0A0\uC774\uC5C8\uC744 \uAC83\uC785\uB2C8\uB2E4.',
      '\uBC88\uC544\uC6C3\uC740 \uAC11\uC790\uAE30 \uCC3E\uC544\uC624\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC544\uCE68\uC5D0 \uC77C\uC5B4\uB098\uB294 \uC77C\uC774 \uC870\uAE08 \uBB34\uAC70\uC6CC\uC9C0\uACE0, \uC88B\uC544\uD558\uB358 \uC77C\uC774 \uC219\uC81C\uCC98\uB7FC \uB290\uAECD\uC9C0\uACE0, \uC8FC\uB9D0\uC774 \uC9C0\uB098\uAC00\uB294 \uC18D\uB3C4\uAC00 \uC774\uC0C1\uD558\uAC8C \uBE68\uB77C\uC9C0\uB294 \uAC83. \uADF8\uB7F0 \uC791\uC740 \uC2E0\uD638\uAC00 \uC313\uC5EC \uC5B4\uB290 \uB0A0 \uBB38\uB4DD \u2018\uBAA8\uB974\uACA6\uB2E4\u2019\uB294 \uD55C\uB9C8\uB514\uB85C \uD130\uC838 \uB098\uC635\uB2C8\uB2E4.',
      '\uC9C0\uAE08 \uD544\uC694\uD55C \uAC83\uC740 \uB354 \uC798\uD558\uB294 \uBC29\uBC95\uC774 \uC544\uB2D9\uB2C8\uB2E4. \uC7A0\uEA4C \uBA48\uCD94\uB294 \uC2DC\uAC04\uC785\uB2C8\uB2E4. \uB530\uB73B\uD55C \uBB3C \uD55C \uC794, \uBD88\uC744 \uC870\uAE08 \uB0AE\uCD98 \uBC29, \uC544\uBB34\uC5D0\uAC8C\uB3C4 \uB300\uB2F5\uD558\uC9C0 \uC54A\uC544\uB3C4 \uB418\uB294 3\uBD84.',
      '\uC544\uB798 \uC138 \uAC00\uC9C0 \uC9C8\uBB38\uC5D0 \uCC9C\uCC9C\uD788 \uB2F5\uC744 \uC801\uC5B4 \uBCF4\uC138\uC694. \uC815\uB2F5\uC740 \uC5C6\uC2B5\uB2C8\uB2E4. \uC624\uB298 \uB098\uB97C \uAC00\uC7A5 \uC9C0\uCE58\uAC8C \uD55C \uAC83\uC740 \uBB34\uC5C7\uC774\uC5C8\uB098\uC694? \uADF8 \uC21C\uAC04\uC5D0 \uB098\uB294 \uC5B4\uB5A4 \uB9C8\uC74C\uC774\uC5C8\uB098\uC694? \uB0B4\uC77C\uC758 \uB098\uC5D0\uAC8C \uC9C0\uAE08 \uAC00\uC7A5 \uD544\uC694\uD55C \uD55C \uAC00\uC9C0\uB294 \uBB34\uC5C7\uC778\uAC00\uC694?',
      '\uB2E4 \uC801\uC9C0 \uBABB\uD574\uB3C4 \uAFF8\uCC2E\uC2B5\uB2C8\uB2E4. \uD55C \uC904\uC774\uBA74 \uCDA9\uBD84\uD569\uB2C8\uB2E4. \uC624\uB298\uB3C4 \uC218\uACE0\uD588\uC5B4\uC694.'
    ],
    en: [
      'On the way home, the face in the bus window can look unfamiliar. You spent all day answering other people\u2019s requests, and never once asked yourself how you were.',
      'Burnout does not arrive all at once. Mornings feel heavier, work you used to love feels like homework, and weekends pass strangely fast. Those small signals pile up until one day you hear yourself say, \u201CI don\u2019t know anymore.\u201D',
      'What you need now is not a better method. It is a moment to stop. A warm cup, a lamp turned low, and three minutes where nobody needs an answer.',
      'Take your time with the three questions below. There are no wrong answers. What drained you most today? What were you feeling in that moment? What is the one thing tomorrow\u2019s you needs most right now?',
      'You do not have to fill in every line. One sentence is enough. You did well today.'
    ]
  };

  function healingCardHTML(it) {
    var isEssay = it.kind === 'essay';
    var t = it[LANG];
    var cover = it.cover && it.cover[LANG] ? it.cover[LANG] : (isEssay ? it.cover.ko : it.cover);
    var priceHtml = VIEW === 'en'
      ? '<span class="krw">' + fmtUsd(it.priceUsd) + '</span>'
      : (VIEW === 'kr' ? '<span class="krw">' + fmtKrw(it.priceKrw) + '</span>'
        : '<span class="krw">' + fmtKrw(it.priceKrw) + '</span><span class="usd">' + fmtUsd(it.priceUsd) + '</span>');
    var meta = (t.meta || '').split('\u00B7').map(function (s) { return '<span>' + esc(s.trim()) + '</span>'; }).join('');
    var buyBtn;
    if (VIEW === 'kr') {
      buyBtn = '<button class="btn gold" data-heal-buy="' + it.id + '">' + L('결제하기', 'Buy') + '</button>';
    } else if (VIEW === 'en') {
      buyBtn = it.gumroad
        ? '<a class="btn gumroad-button" href="' + esc(it.gumroad) + '">Buy now \u2014 ' + fmtUsd(it.priceUsd) + '</a>'
        : '<button class="btn gold" data-heal-notify="' + it.id + '">' + L('Coming soon \u00B7 Notify me', 'Coming soon \u00B7 Notify me') + '</button>';
    } else {
      buyBtn = '<a class="btn gold" href="' + viewUrl('kr') + '#item-' + it.id + '">' + L('국내 \u00B7 \u20A9', 'KR \u00B7 \u20A9') + '</a>' +
        '<a class="btn" href="' + viewUrl('en') + '#item-' + it.id + '">Global \u00B7 ' + fmtUsd(it.priceUsd) + '</a>';
    }
    var extra = isEssay
      ? '<a class="btn small" href="' + asset(it.journal[LANG] || it.journal.ko) + '" download data-journal-dl>' + L('\uBB34\uB8CC \uC800\uB110\uB9C1 PDF \uBC1B\uAE30', 'Free journal PDF') + '</a>'
      : '<button class="btn small" data-asmr-play="' + esc(it.asmr.audio) + '">\u25B6 ' + L('ASMR \uC0D8\uD50C \uB4E3\uAE30', 'Play ASMR sample') + '</button>';
    return '<div class="heal-grid" id="item-' + it.id + '">' +
      '<div class="heal-cover" data-heal="' + it.id + '" role="button" tabindex="0" aria-label="' + esc(t.title) + '">' +
      '<img loading="lazy" src="' + asset(cover) + '" alt="' + esc(t.title) + '">' +
      '<span class="play-badge">\u25B6 ' + (isEssay ? L('1장면 맛보기 재생', 'Play scene preview') : L('ASMR \uB4E3\uAE30', 'Play ASMR sample')) + '</span></div>' +
      '<div class="heal-info">' +
      '<div class="title">' + esc(t.title) + '</div>' +
      '<div class="sub">' + esc(t.sub) + '</div>' +
      '<p class="desc">' + esc(t.desc) + '</p>' +
      '<div class="heal-meta">' + meta + '</div>' +
      '<div class="heal-price">' + priceHtml + '</div>' +
      '<div class="heal-actions">' +
      '<button class="btn accent" data-heal-preview="' + it.id + '">\u25B6 ' + (isEssay ? L('1장면 맛보기 재생', 'Play scene preview') : L('ASMR \uC0D8\uD50C \uB4E3\uAE30', 'Play ASMR sample')) + '</button>' +
      buyBtn + extra + '</div></div></div>';
  }

  function healingHTML() {
    var essay = findHealing('healing-essay-01');
    var coloring = findHealing('healing-coloring-asmr');
    var t = essay[LANG];
    var ep = ESSAY[LANG];
    var journal = essay.journal[LANG] || essay.journal.ko;
    var title1 = L('밤 11시 수면 \u00B7 빗소리 ASMR 오디오북', '11pm Sleep \u00B7 Rain ASMR Audiobook');
    var title2 = L('퇴근 후 3분 번아웃 위로 에세이 + 저널링 PDF', 'Three quiet minutes after work: a burnout comfort essay + journaling PDF');
    var title3 = L('\u270D\uFE0F \uB098\uB9CC\uC758 \uB808\uC624 \uC2A4\uD29C\uB514\uC624 \u00B7 \uC120\uBB3C \uCE74\uB4DC\uBD81', '\u270D\uFE0F My Leo Studio \u00B7 Gift Cardbook');

    return '<section class="lounge" id="healing">' +
      '<div class="lounge-in">' +
      '<span class="kicker">\uD83C\uDF19 ADULT HEALING LOUNGE</span>' +
      '<h2>' + L('성인 힐링관', 'Adult Healing Lounge') + '</h2>' +
      '<p class="lounge-lede">' + L('어른들을 위한 조용한 이야기. 밤 11시 빗소리에 기대어 듣는 수면\u00B7릴랙스 에세이, 퇴근 후 3분 번아웃 위로 에세이와 저널링 PDF, 그리고 내 이름과 기분으로 만드는 나만의 레오 카드북.', 'A quiet corner for grown-ups: an 11pm rain-and-sleep motion essay, a three-minute burnout comfort essay with a journaling PDF, and a studio that turns your name and mood into your own Leo card.') + '</p>' +
      '<div class="theme-row">' +
      '<span class="theme-pill"><b>01</b> ' + L('밤 11시 수면 \u00B7 빗소리 ASMR 오디오북', '11pm Sleep \u00B7 Rain ASMR') + '</span>' +
      '<span class="theme-pill"><b>02</b> ' + L('퇴근 후 3분 번아웃 위로 에세이 + 저널링 PDF', '3-min Burnout Comfort Essay + Journaling PDF') + '</span>' +
      '<span class="theme-pill"><b>03</b> ' + L('\u270D\uFE0F 나만의 레오 스튜디오 \u00B7 선물 카드북', '\u270D\uFE0F My Leo Studio \u00B7 Gift Cardbook') + '</span>' +
      '</div>' +

      /* THEME 01 */
      '<div class="theme-block" id="theme-sleep">' +
      '<div class="theme-title"><span class="no">THEME 01</span><h3>' + title1 + '</h3><span>' + esc(t.sub) + '</span></div>' +
      healingCardHTML(essay) +
      '</div>' +

      /* THEME 02 */
      '<div class="theme-block" id="theme-burnout">' +
      '<div class="theme-title"><span class="no">THEME 02</span><h3>' + title2 + '</h3><span>' + L('3분 에세이 + 4쪽 저널링 노트', '3-minute essay + 4-page journal') + '</span></div>' +
      '<div class="essay-panel"><div class="essay-read"><div class="essay-label">3-MINUTE COMFORT ESSAY</div>' +
      '<p class="lead">' + esc(ep[0]) + '</p>' +
      '<p>' + esc(ep[1]) + '</p>' +
      '<details><summary>' + L('3분 에세이 마저 읽기', 'Read the rest of the essay') + '</summary>' +
      '<p>' + esc(ep[2]) + '</p><p>' + esc(ep[3]) + '</p><p>' + esc(ep[4]) + '</p></details>' +
      '</div>' +
      '<div class="journal-box"><h4>' + L('저널링 PDF \u00B7 4쪽 무료 맛보기', 'Journaling PDF \u00B7 4 free pages') + '</h4>' +
      '<p>' + L('퇴근 후 3분, 세 가지 질문에 천천히 답을 적어 보세요. 내려받아 인쇄해도 좋습니다.', 'Three questions for a slow three-minute evening. Download, print, or write on your phone.') + '</p>' +
      '<a class="btn gold block" href="' + asset(journal) + '" download data-journal-dl>' + L('\uC800\uB110\uB9C1 PDF \uBC1B\uAE30 (무료)', 'Download journal PDF (free)') + '</a>' +
      '<button class="btn small block mt10" data-journal-save>' + L('내 서재에 담기', 'Save to my library') + '</button>' +
      '</div></div></div>' +

      /* THEME 03 */
      '<div class="theme-block" id="theme-studio">' +
      '<div class="theme-title"><span class="no">THEME 03</span><h3>' + title3 + '</h3><span>' + L('이름과 기분을 고르면 4컷 힐링 카드가 완성됩니다', 'Pick a name and a mood — get a 4-cut healing Leo card') + '</span></div>' +
      '<div id="studioMount"></div>' +
      '</div>' +

      /* PACKAGE */
      '<div class="theme-block" id="theme-coloring">' +
      '<div class="theme-title"><span class="no">PACKAGE</span><h3>' + L('성인 힐링 컬러링 + ASMR 오디오북 패키지', 'Grown-up Healing Coloring + ASMR Audiobook') + '</h3><span>' + L('보태니컬\u00B7만다라 도안 + 빗소리/\uBCBD\uB09C\uB85C ASMR \uB0AD\uB3C5', 'Botanical & mandala pages + rain/fireplace ASMR narration') + '</span></div>' +
      healingCardHTML(coloring) +
      '</div>' +
      '</div></section>';
  }

  /* ============================================================
     VIEW RENDERERS
     ============================================================ */
  function renderHub() {
    var parts = [];
    if (state.filter === 'all' || state.filter === 'leo') parts.push(leoSectionHTML());
    if (state.filter === 'all' || state.filter === 'coloring') parts.push(coloringSectionHTML());
    if (state.filter === 'all' || state.filter === 'ebooks') parts.push(ebooksSectionHTML());
    $('#catalog').innerHTML = parts.join('') + (state.filter === 'all' ? membershipHTML() : '');
    $('#healingMount').innerHTML = (state.filter === 'all' || state.filter === 'healing') ? healingHTML() : '';
    applySearch();
    mountStudio();
  }

  function renderKR() {
    var html = '';
    html += '<div id="healingMount">' + healingHTML() + '</div>' +
      leoSectionHTML() + coloringSectionHTML() + ebooksSectionHTML();
    $('#catalog').innerHTML = html;
    mountStudio();
  }

  function renderEN() {
    var html = leoSectionHTML() + membershipHTML() + coloringSectionHTML() + '<div id="healingMount">' + healingHTML() + '</div>';
    $('#catalog').innerHTML = html;
    mountStudio();
    ensureGumroad();
  }

  function mountStudio() {
    var el = $('#studioMount');
    if (el && window.MSLStudio) window.MSLStudio.mount(el, LANG);
  }

  function ensureGumroad() {
    if (document.getElementById('gumroad-js')) return;
    var s = document.createElement('script');
    s.id = 'gumroad-js';
    s.src = 'https://gumroad.com/js/gumroad.js';
    s.charset = 'utf-8';
    document.body.appendChild(s);
  }

  function applySearch() {
    var q = state.q.trim().toLowerCase();
    $$('#catalog .card').forEach(function (c) {
      if (!q) { c.hidden = false; return; }
      c.hidden = c.textContent.toLowerCase().indexOf(q) === -1;
    });
  }

  function renderAll() {
    document.documentElement.dataset.uiLang = LANG;
    document.documentElement.lang = LANG;
    $$('#langSwitch button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === LANG); });
    if (VIEW === 'hub') renderHub();
    else if (VIEW === 'kr') renderKR();
    else renderEN();
    renderDrawer();
  }

  /* ============================================================
     MODALS
     ============================================================ */
  function openModal(html) {
    var m = $('#modal');
    $('#modalSheet').innerHTML = '<button class="modal-close" data-close-modal aria-label="\uB2EB\uAE30">\u2715</button>' + html;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
    $('#modalSheet').scrollTop = 0;
  }
  function closeModal() {
    var m = $('#modal');
    if (!m.classList.contains('open')) return;
    $$('#modal video, #modal audio').forEach(function (v) { try { v.pause(); } catch (e) {} });
    m.classList.remove('open');
    $('#modalSheet').innerHTML = '';
    document.body.style.overflow = '';
  }

  /* ---------- Leo motion storybook preview ---------- */
  function openLeoModal(id) {
    var it = findLeo(id);
    if (!it) return;
    var pLang = VIEW === 'en' ? 'en' : (VIEW === 'kr' ? 'ko' : LANG);
    var title = it[LANG].title, other = it[LANG === 'ko' ? 'en' : 'ko'].title;
    var sub = it[LANG].sub;
    var priceRow = VIEW === 'en'
      ? '<span class="price-big">' + fmtUsd(it.priceUsd) + '</span><span class="price-usd">' + L('1\uD3B8 \uC18C\uC7A5', 'one storybook') + '</span>'
      : (VIEW === 'kr'
        ? '<span class="price-big" style="color:var(--teal)">' + L('\uBB34\uB8CC \uC5F4\uB78C', 'Free') + '</span><span class="price-usd">' + L('한국어 웹 동화 \u00B7 전체 \uC5F4\uB78C', 'Korean web edition \u00B7 free to read') + '</span>'
        : '<span class="price-big" style="color:var(--teal)">' + L('\uBB34\uB8CC \uC5F4\uB78C', 'Free') + '</span><span class="price-usd">KR \u00B7 ' + fmtUsd(it.priceUsd) + ' Global</span>');
    var actions = '';
    if (VIEW === 'kr') {
      actions = '<a class="btn accent" href="' + readerUrl(it, 'ko') + '" target="_blank" rel="noopener">' + L('\uC804\uCCB4 \uC5F4\uB78C\uD558\uAE30 (\uBB34\uB8CC)', 'Read the full story') + ' \u2192</a>' +
        '<button class="btn" data-open-heal-studio>' + L('\u270D\uFE0F \uB808\uC624 \uC2A4\uD29C\uB514\uC624\uC5D0\uC11C \uCE74\uB4DC \uB9CC\uB4E4\uAE30', '\u270D\uFE0F Make a Leo card') + '</button>';
    } else if (VIEW === 'en') {
      actions = '<a class="btn gumroad-button" href="' + esc(it.gumroad) + '">Buy now \u2014 ' + fmtUsd(it.priceUsd) + '</a>' +
        '<a class="btn" href="' + readerUrl(it, 'en') + '" target="_blank" rel="noopener">' + L('Read the storybook', 'Read the storybook') + ' \u2192</a>';
    } else {
      actions = '<a class="btn accent" href="' + readerUrl(it, LANG) + '" target="_blank" rel="noopener">' + L('\uC804\uCCB4 \uC5F4\uB78C\uD558\uAE30', 'Read the full story') + ' \u2192</a>' +
        '<a class="btn" href="' + viewUrl('kr') + '#item-' + it.id + '">' + L('\uAD6D\uB0B4 \uD398\uC774\uC9C0', 'KR page') + '</a>' +
        '<a class="btn" href="' + viewUrl('en') + '#item-' + it.id + '">Global \u00B7 ' + fmtUsd(it.priceUsd) + '</a>';
    }
    var html = '<div class="detail">' +
      '<div class="detail-media"><div class="player portrait" id="pvPlayer">' +
      '<video id="pvVideo" playsinline muted loop preload="metadata" poster="' + asset(it.cover) + '" src="' + asset(it.video) + '"></video>' +
      '<div class="pv-cap" id="pvCap"></div>' +
      '<button class="pv-play" id="pvPlayBig" aria-label="\uC7AC\uC0DD"><i>\u25B6</i></button>' +
      '</div><div class="pv-bar">' +
      '<button class="btn small primary" id="pvToggle">\u25B6 ' + L('1장면 맛보기 재생', 'Play scene preview') + '</button>' +
      '<div class="seg" id="pvLang"><button data-l="ko">\uD55C\uAD6D\uC5B4</button><button data-l="en">English</button></div>' +
      '</div></div>' +
      '<div class="detail-info">' +
      '<span class="kicker">LEO MOTION STORYBOOK \u00B7 ' + pad2(it.num) + '</span>' +
      '<h2>' + esc(title) + '</h2>' +
      '<div class="en-title">' + esc(other) + '</div>' +
      '<p class="lede">' + esc(sub) + '</p>' +
      '<p class="meta">' + L('10페이지 모션 그림책 \u00B7 한/\uC601 \uB0AD\uB3C5 \u00B7 \uC6C0\uC9C1\uC774\uB294 \uADF8\uB9BC\uACFC \uC18C\uB9AC', '10 animated pages \u00B7 English & Korean narration \u00B7 gentle music') + '</p>' +
      '<div class="price-row">' + priceRow + '</div>' +
      '<div class="action-row">' + actions + '</div>' +
      '<p class="fineprint">' + L('미리보기는 표지 장면 1장면입니다. 전체 이야기는 동화 페이지에서 이어집니다.', 'This preview plays the cover scene. The full story continues on the storybook page.') + '</p>' +
      '</div></div>';
    openModal(html);
    wirePlayer(it, pLang);
  }

  function wirePlayer(it, pLang) {
    var video = $('#pvVideo'), player = $('#pvPlayer'), cap = $('#pvCap');
    var btn = $('#pvToggle'), big = $('#pvPlayBig');
    var audio = new Audio();
    audio.preload = 'auto';
    var curLang = pLang, playing = false;

    function paintCap() {
      cap.innerHTML = it[curLang].lines.map(function (s) { return '<span class="line">' + esc(s) + '</span>'; }).join('');
    }
    function setLang(l) {
      curLang = l;
      $$('#pvLang button').forEach(function (b) { b.classList.toggle('on', b.dataset.l === l); });
      paintCap();
      audio.src = asset(it.audio[curLang]);
      audio.currentTime = 0;
      if (playing) audio.play().catch(function () {});
    }
    function play() {
      playing = true;
      video.play().catch(function () {});
      audio.play().catch(function () {});
      player.classList.add('playing');
      btn.textContent = '\u275A\u275A ' + L('\uC77C\uC2DC\uC815\uC9C0', 'Pause');
    }
    function pause() {
      playing = false;
      video.pause(); audio.pause();
      player.classList.remove('playing');
      btn.textContent = '\u25B6 ' + L('1\uC7A5\uBA74 \uB9DB\uBCF4\uAE30 \uC7AC\uC0DD', 'Play scene preview');
    }
    function toggle() { if (playing) pause(); else play(); }

    $$('#pvLang button').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); setLang(b.dataset.l); }); });
    btn.addEventListener('click', toggle);
    big.addEventListener('click', toggle);
    video.addEventListener('ended', function () { video.currentTime = 0; video.play().catch(function () {}); });

    setLang(pLang);
    // 카드에서 열었으니 바로 재생 시도 (사용자 클릭 직후라 대부분 허용됨)
    play();
  }

  /* ---------- healing item modal ---------- */
  function openHealingModal(id) {
    var it = findHealing(id);
    if (!it) return;
    var t = it[LANG];
    var isEssay = it.kind === 'essay';
    var cover = isEssay ? it.cover[LANG] : it.cover;
    var pLang = VIEW === 'en' ? 'en' : (VIEW === 'kr' ? 'ko' : LANG);

    var priceRow = VIEW === 'en'
      ? '<span class="price-big">' + fmtUsd(it.priceUsd) + '</span>'
      : (VIEW === 'kr' ? '<span class="price-big">' + fmtKrw(it.priceKrw) + '</span>'
        : '<span class="price-big">' + fmtKrw(it.priceKrw) + '</span><span class="price-usd">' + fmtUsd(it.priceUsd) + '</span>');

    var actions = '';
    if (VIEW === 'kr') {
      actions += '<button class="btn accent" data-heal-buy="' + it.id + '">' + L('결제하기', 'Buy now') + '</button>';
      actions += isEssay
        ? '<a class="btn" href="' + asset(it.journal[LANG]) + '" download data-journal-dl>' + L('\uC800\uB110\uB9C1 PDF \uBB34\uB8CC \uBC1B\uAE30', 'Free journal PDF') + '</a>'
        : '<button class="btn" data-asmr-play="' + esc(it.asmr.audio) + '">\u25B6 ' + L('ASMR \uC0D8\uD50C \uB4E3\uAE30', 'Play ASMR sample') + '</button>';
    } else if (VIEW === 'en') {
      actions += it.gumroad
        ? '<a class="btn gumroad-button" href="' + esc(it.gumroad) + '">Buy now \u2014 ' + fmtUsd(it.priceUsd) + '</a>'
        : '<button class="btn gold" data-heal-notify="' + it.id + '">' + L('Coming soon \u00B7 Notify me', 'Coming soon \u00B7 Notify me') + '</button>';
      actions += isEssay
        ? '<a class="btn" href="' + asset(it.journal.en) + '" download data-journal-dl>' + L('Free journal PDF', 'Free journal PDF') + '</a>'
        : '<button class="btn" data-asmr-play="' + esc(it.asmr.audio) + '">\u25B6 ' + L('Play ASMR sample', 'Play ASMR sample') + '</button>';
    } else {
      actions += '<a class="btn accent" href="' + viewUrl('kr') + '#item-' + it.id + '">' + L('\uAD6D\uB0B4 \u00B7 ' + fmtKrw(it.priceKrw), 'KR \u00B7 ' + fmtKrw(it.priceKrw)) + '</a>' +
        '<a class="btn" href="' + viewUrl('en') + '#item-' + it.id + '">Global \u00B7 ' + fmtUsd(it.priceUsd) + '</a>';
      actions += isEssay
        ? '<a class="btn" href="' + asset(it.journal[LANG]) + '" download data-journal-dl>' + L('\uC800\uB110\uB9C1 PDF \uBB34\uB8CC \uBC1B\uAE30', 'Free journal PDF') + '</a>'
        : '<button class="btn" data-asmr-play="' + esc(it.asmr.audio) + '">\u25B6 ' + L('ASMR \uC0D8\uD50C \uB4E3\uAE30', 'Play ASMR sample') + '</button>';
    }

    var media;
    if (isEssay) {
      media = '<div class="player wide" id="pvPlayer">' +
        '<video id="pvVideo" playsinline muted loop preload="metadata" poster="' + asset(it.poster) + '" src="' + asset(it.video[pLang]) + '"></video>' +
        '<div class="pv-cap" id="pvCap">' + it.lines[pLang].map(function (s) { return '<span class="line">' + esc(s) + '</span>'; }).join('') + '</div>' +
        '<button class="pv-play" id="pvPlayBig" aria-label="\uC7AC\uC0DD"><i>\u25B6</i></button></div>' +
        '<div class="pv-bar"><button class="btn small primary" id="pvToggle">\u25B6 ' + L('1장면 맛보기 재생', 'Play scene preview') + '</button>' +
        '<div class="seg" id="pvLang"><button data-l="ko">\uD55C\uAD6D\uC5B4</button><button data-l="en">English</button></div></div>';
    } else {
      media = '<div class="detail-media"><img src="' + asset(cover) + '" alt="' + esc(t.title) + '" style="width:100%;max-width:340px;margin:0 auto;border-radius:18px;box-shadow:0 14px 34px rgba(10,14,30,.18)">' +
        '<div class="audio-row"><span class="an">\uD83C\uDF27\uFE0F ' + L('빗소리 ASMR 샘플', 'Rain ASMR sample') + '</span>' +
        '<button data-asmr-play="' + esc(it.asmr.audio) + '">\u25B6 ' + L('\uB4E3\uAE30', 'Play') + '</button></div></div>';
    }

    var html = '<div class="detail' + (isEssay ? ' wide-media' : '') + '">' +
      (isEssay ? media : media) +
      '<div class="detail-info">' +
      '<span class="kicker">\uD83C\uDF19 ADULT HEALING LOUNGE \u00B7 ' + (isEssay ? 'MOTION ESSAY NO.1' : 'HEALING PACKAGE') + '</span>' +
      '<h2>' + esc(t.title) + '</h2>' +
      '<div class="en-title">' + esc(t.sub) + '</div>' +
      '<p class="lede">' + esc(t.desc) + '</p>' +
      '<p class="meta">' + esc(t.meta || '') + '</p>' +
      '<div class="price-row">' + priceRow + '</div>' +
      '<div class="action-row">' + actions + '</div>' +
      '<p class="fineprint">' + L('\uC131\uC778 \uD790\uBC40 \uCF58\uD150\uCE20 \u00B7 \uD3C9\uC0DD \uC18C\uC7A5', 'Grown-up content \u00B7 yours to keep') + '</p>' +
      '</div></div>';
    openModal(html);

    if (isEssay) {
      var video = $('#pvVideo'), player = $('#pvPlayer'), cap = $('#pvCap');
      var btn = $('#pvToggle'), big = $('#pvPlayBig');
      var audio = new Audio(); audio.preload = 'auto';
      var curLang = pLang, playing = false;
      function paint() {
        cap.innerHTML = it.lines[curLang].map(function (s) { return '<span class="line">' + esc(s) + '</span>'; }).join('');
        video.src = asset(it.video[curLang]);
        audio.src = asset(it.audio[curLang]);
      }
      function play() {
        playing = true; video.play().catch(function () {}); audio.play().catch(function () {});
        player.classList.add('playing'); btn.textContent = '\u275A\u275A ' + L('\uC77C\uC2DC\uC815\uC9C0', 'Pause');
      }
      function pause() {
        playing = false; video.pause(); audio.pause(); player.classList.remove('playing');
        btn.textContent = '\u25B6 ' + L('1\uC7A5\uBA74 \uB9DB\uBCF4\uAE30 \uC7AC\uC0DD', 'Play scene preview');
      }
      function toggle() { if (playing) pause(); else play(); }
      $$('#pvLang button').forEach(function (b) { b.classList.toggle('on', b.dataset.l === curLang); });
      $$('#pvLang button').forEach(function (b) {
        b.addEventListener('click', function (e) {
          e.stopPropagation();
          curLang = b.dataset.l;
          $$('#pvLang button').forEach(function (x) { x.classList.toggle('on', x.dataset.l === curLang); });
          paint();
          if (playing) { video.play().catch(function () {}); audio.play().catch(function () {}); }
        });
      });
      btn.addEventListener('click', toggle); big.addEventListener('click', toggle);
      video.addEventListener('ended', function () { video.currentTime = 0; video.play().catch(function () {}); });
      play();
    }
  }

  /* ---------- generic detail modal (coloring / ebook) ---------- */
  function openDetailModal(id) {
    var it = findColoring(id); var kind = 'coloring';
    if (!it) { it = findEbook(id); kind = 'ebook'; }
    if (!it) return;
    var t = it[LANG] || it;
    var title = (t.title || it.title);
    var sub = (t.sub || it.subtitle || '');
    var desc = (t.desc || it.desc || '');
    var cover = it.cover;

    var priceRow = kind === 'ebook'
      ? '<span class="price-big">' + fmtKrw(it.priceKrw) + '</span>' + (it.listPriceKrw ? '<span class="price-usd" style="text-decoration:line-through">' + fmtKrw(it.listPriceKrw) + '</span>' : '')
      : (VIEW === 'en' ? '<span class="price-big">' + fmtUsd(it.priceUsd) + '</span>'
        : (VIEW === 'kr' ? '<span class="price-big">' + fmtKrw(it.priceKrw) + '</span><span class="price-usd">' + fmtUsd(it.priceUsd) + '</span>'
          : '<span class="price-big">' + fmtKrw(it.priceKrw) + '</span><span class="price-usd">' + fmtUsd(it.priceUsd) + '</span>'));

    var actions = '';
    if (kind === 'coloring') {
      if (VIEW === 'en') {
        actions = '<a class="btn gumroad-button" href="' + esc(it.gumroad) + '">Buy now \u2014 ' + fmtUsd(it.priceUsd) + '</a>';
      } else if (VIEW === 'kr') {
        actions = '<button class="btn accent" data-buy="' + it.id + '">' + L('결제하기', 'Buy now') + '</button>' +
          '<a class="btn" href="' + esc(it.gumroad) + '" target="_blank" rel="noopener">' + L('Global (\uC601\uBB38) \u00B7 ' + fmtUsd(it.priceUsd), 'Global \u00B7 ' + fmtUsd(it.priceUsd)) + '</a>';
      } else {
        actions = '<a class="btn accent" href="' + viewUrl('kr') + '#item-' + it.id + '">' + L('\uAD6D\uB0B4 \u00B7 ' + fmtKrw(it.priceKrw), 'KR \u00B7 ' + fmtKrw(it.priceKrw)) + '</a>' +
          '<a class="btn" href="' + viewUrl('en') + '#item-' + it.id + '">Global \u00B7 ' + fmtUsd(it.priceUsd) + '</a>';
      }
    } else {
      // ebook (KR only)
      actions = '<button class="btn accent" data-buy="' + it.id + '">' + L('결제하기', 'Buy now') + '</button>';
      if (it.store && it.store.url) {
        actions += '<a class="btn" href="' + esc(it.store.url) + '" target="_blank" rel="noopener">' + esc(it.store.name) + L('\uC5D0\uC11C \uBCF4\uAE30', '') + ' \u2192</a>';
      }
    }

    var sample = (kind === 'coloring' && it.sample)
      ? '<div style="margin-top:6px;border-radius:14px;overflow:hidden;border:1px solid var(--line-soft);"><img loading="lazy" src="' + asset(it.sample) + '" alt="' + esc(title) + ' sample page" style="width:100%"></div>' : '';

    var meta = kind === 'coloring'
      ? (it.designs ? L(it.designs + '\uC7A5 \uB3C4\uC548 \u00B7 ' + it.pages + '\uCABD \u00B7 ' + it.format, it.designs + ' designs \u00B7 ' + it.pages + ' pages \u00B7 ' + it.format) : '')
      : (it.pages ? L(it.pages + '\uCABD \u00B7 PDF \uC804\uC790\uCC45', it.pages + ' pages \u00B7 PDF ebook') : '');

    var html = '<div class="detail">' +
      '<div class="detail-media"><img src="' + asset(cover) + '" alt="' + esc(title) + '" style="width:100%;border-radius:18px;' + (kind === 'ebook' ? 'max-width:300px;margin:0 auto;' : '') + '">' + sample + '</div>' +
      '<div class="detail-info">' +
      '<span class="kicker">' + (kind === 'coloring' ? 'COZY COLORING BOOK' : '\uC2E4\uBB34 \uC804\uC790\uCC45 \u00B7 PRACTICAL EBOOK') + '</span>' +
      '<h2>' + esc(title) + '</h2>' +
      '<div class="en-title">' + esc(sub) + '</div>' +
      '<p class="lede">' + esc(desc) + '</p>' +
      (meta ? '<p class="meta">' + esc(meta) + '</p>' : '') +
      (kind === 'ebook' && it.store && it.store.name ? '<p class="meta">' + L('\uD310\uB9E4\uCC98: ', 'Store: ') + esc(it.store.name) + (it.store.note ? ' \u00B7 ' + esc(it.store.note) : '') + '</p>' : '') +
      '<div class="price-row">' + priceRow + '</div>' +
      '<div class="action-row">' + actions + '</div>' +
      (kind === 'ebook' && it.store && !it.store.url ? '<p class="fineprint">' + L('\uC628\uB77C\uC778 \uD310\uB9E4 \uC900\uBE44 \uC911\uC785\uB2C8\uB2E4. \uC608\uC57D \uC54C\uB9BC\uC744 \uB0A8\uAE30\uC2DC\uBA74 \uC5F4\uB9AC\uC790\uB9C8\uC790 \uC548\uB0B4\uB4DC\uB9BD\uB2C8\uB2E4.', 'Online sale is being prepared. Leave a reservation and we will let you know when it opens.') + '</p>' : '') +
      '</div></div>';
    openModal(html);
  }

  /* ============================================================
     PAYMENT (Toss Payments — KR)
     ============================================================ */
  function payItem(id) {
    // returns {id, title, priceKrw, cover, store}
    var it = findColoring(id);
    if (it) return { id: it.id, title: it.title, priceKrw: it.priceKrw, cover: it.cover, store: null };
    it = findEbook(id);
    if (it) return { id: it.id, title: it.title, priceKrw: it.priceKrw, cover: it.cover, store: it.store || null };
    it = findHealing(id);
    if (it) {
      var c = it.cover && it.cover.ko ? it.cover.ko : it.cover;
      return { id: it.id, title: it[LANG].title, priceKrw: it.priceKrw, cover: c, store: null };
    }
    return null;
  }

  function getReservations() { return getLS('msl.reservations.v1', []); }
  function saveReservations(arr) { setLS('msl.reservations.v1', arr); }

  function openPay(id) {
    var p = payItem(id);
    if (!p) return;
    var clientKey = (PLAT.toss && PLAT.toss.clientKey) || '';
    var tossReady = !!clientKey;
    var storeBtn = '';
    if (p.store && p.store.url) {
      storeBtn = '<a class="btn" href="' + esc(p.store.url) + '" target="_blank" rel="noopener">' + esc(p.store.name) + '\uC5D0\uC11C \uAD6C\uB9E4 \u2192</a>';
    }
    var html = '<div class="pay">' +
      '<div class="pay-head"><img src="' + asset(p.cover) + '" alt="' + esc(p.title) + '">' +
      '<div><span class="kicker">\uAD6D\uB0B4 \uACB0\uC81C \u00B7 TOSS PAYMENTS</span>' +
      '<h2>' + esc(p.title) + '</h2>' +
      '<div class="pay-price">' + fmtKrw(p.priceKrw) + ' <small>1\uD68C \uACB0\uC81C \u00B7 \uD3C9\uC0DD \uC18C\uC7A5</small></div></div></div>' +
      '<div class="pay-methods"><span>\uC2E0\uC6A9/\uCCB4\uD06C\uCE74\uB4DC</span><span>\uACC4\uC88C\uC774\uCCB4</span><span>\uD1A0\uC2A4\uD398\uC774</span><span>\uB124\uC774\uBC84\uD398\uC774</span><span>\uCE74\uCE74\uC624\uD398\uC774</span></div>' +
      '<div class="pay-note"><b>' + (tossReady ? '\uD1A0\uC2A4\uD398\uC774\uBA3C\uCE20 \uACB0\uC81C\uCC3D\uC774 \uC5F4\uB9BD\uB2C8\uB2E4.' : '\uD1A0\uC2A4\uD398\uC774\uBA3C\uCE20 \uC2EC\uC0AC \uC2B9\uC778 \uD6C4 \uC774 \uCC3D\uC5D0\uC11C \uBC14\uB85C \uACB0\uC81C\uB429\uB2C8\uB2E4.') + '</b> ' +
      '\uD604\uC7AC\uB294 \uC2EC\uC0AC \uB2E8\uACC4\uB77C \uC2E4\uACB0\uC81C\uAC00 \uC5F4\uB824 \uC788\uC9C0 \uC54A\uC544\uC694. \uC2B9\uC778\uB418\uBA74 \uC774 \uCC3D\uC5D0\uC11C \uCE74\uB4DC\u00B7\uACC4\uC88C\uC774\uCCB4\u00B7\uAC04\uD3B8\uACB2\uCE58\uAE30\uB85C \uD55C \uBC88\uC5D0 \uACB0\uC81C\uD558\uACE0 \uB0B4 \uC11C\uC7AC\uC5D0\uC11C \uBC14\uB85C \uC5F4\uB78C\u00B7\uB2E4\uC6B4\uB85C\uB4DC\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.' +
      '<span class="tiny">\uAC00\uB9F9\uC810 ' + esc((PLAT.toss && PLAT.toss.merchantName) || '\uAC74\uAC15\uD658\uACBD\uC5F0\uAD6C\uC18C') + ' \u00B7 MID ' + esc((PLAT.toss && PLAT.toss.mid) || 'bill_gmimih4gj') + ' \u00B7 \uC0C1\uD0DC: ' + esc((PLAT.toss && PLAT.toss.reviewStatus) || '\uC2EC\uC0AC\uC911') + '</span></div>' +
      '<label class="pay-check"><input type="checkbox" id="payAgree"> \uC8FC\uBB38 \uB0B4\uC6A9\uC744 \uD655\uC778\uD588\uACE0, \uB514\uC9C0\uD138 \uC0C1\uD488 \uD2B9\uC131\uC0C1 \uB2E4\uC6B4\uB85C\uB4DC(\uC5F4\uB78C) \uD6C4\uC5D0\uB294 \uCCAD\uC57D\uCCA0\uD68C\uAC00 \uBD88\uAC00\uD568\uC5D0 \uB3D9\uC758\uD569\uB2C8\uB2E4.</label>' +
      '<div class="pay-actions">' +
      '<button class="btn accent" id="payGo" disabled>' + (tossReady ? '\uD1A0\uC2A4\uD398\uC774\uBA3C\uCE20\uB85C \uACB0\uC81C\uD558\uAE30' : '\uACB0\uC81C\uD558\uAE30 (\uACB0\uC81C \uC624\uD508 \uC900\uBE44 \uC911)') + '</button>' +
      storeBtn +
      '<button class="btn" id="payReserve">\uC608\uC57D \u00B7 \uC54C\uB9BC \uC2E0\uCCAD</button>' +
      '</div>' +
      '<div class="pay-status" id="payStatus"></div>' +
      '<div class="pay-extra">' + (p.store && p.store.name && !p.store.url ? '\uD310\uB9E4\uCC98: ' + esc(p.store.name) + (p.store.note ? ' (' + esc(p.store.note) + ')' : '') + '<br>' : '') +
      '\uACB0\uC81C \uBB38\uC758\uB294 \uB0B4 \uC11C\uC7AC > \uC608\uC57D\u00B7\uC54C\uB9BC\uC5D0 \uB0A8\uAE34 \uB0B4\uC6A9\uC73C\uB85C \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.</div>' +
      '</div>';

    openModal(html);

    var agree = $('#payAgree'), go = $('#payGo'), status = $('#payStatus'), reserve = $('#payReserve');
    function refresh() { go.disabled = !(agree.checked && tossReady); }
    agree.addEventListener('change', refresh);
    refresh();

    // already reserved?
    var rs = getReservations();
    if (rs.some(function (r) { return r.id === p.id; })) {
      reserve.textContent = '\uC608\uC57D \uC644\uB8CC \u2713';
    }

    reserve.addEventListener('click', function () {
      var arr = getReservations();
      if (!arr.some(function (r) { return r.id === p.id; })) {
        arr.unshift({ id: p.id, title: p.title, priceKrw: p.priceKrw, ts: new Date().toISOString(), date: todayStr() });
        saveReservations(arr);
      }
      reserve.textContent = '\uC608\uC57D \uC644\uB8CC \u2713';
      status.textContent = '\uC608\uC57D\uB418\uC5C8\uC5B4\uC694. \uB0B4 \uC11C\uC7AC > \uC608\uC57D\u00B7\uC54C\uB9BC\uC5D0\uC11C \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.';
      renderDrawer();
    });

    go.addEventListener('click', function () {
      if (!tossReady) return;
      startTossPayment(p);
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  function getCustomerKey() {
    var k = localStorage.getItem('msl.customerKey');
    if (!k) {
      k = 'MSL-' + Math.random().toString(36).slice(2, 10) + '-' + Date.now().toString(36);
      try { localStorage.setItem('msl.customerKey', k); } catch (e) {}
    }
    return k;
  }
  function startTossPayment(p) {
    var key = (PLAT.toss && PLAT.toss.clientKey) || '';
    if (!key) return;
    var status = $('#payStatus');
    status.textContent = '\uACB0\uC81C\uCC3D\uC744 \uC5EC\uB294 \uC911...';
    var boot = window.TossPayments ? Promise.resolve() : loadScript('https://js.tosspayments.com/v2/standard');
    boot.then(function () {
      var tossPayments = window.TossPayments(key);
      var payment = tossPayments.payment({ customerKey: getCustomerKey() });
      var orderId = 'MSL-' + p.id.replace(/[^a-zA-Z0-9]/g, '') + '-' + Date.now();
      try { sessionStorage.setItem('msl.pendingOrder', JSON.stringify({ id: p.id, title: p.title, priceKrw: p.priceKrw, orderId: orderId })); } catch (e) {}
      return payment.requestPayment({
        method: 'CARD',
        amount: { currency: 'KRW', value: p.priceKrw },
        orderId: orderId,
        orderName: p.title.slice(0, 90),
        successUrl: new URL('success.html', location.href).href,
        failUrl: new URL('fail.html', location.href).href,
        customerName: '\uC81C\uB2C8\uD37C',
        customerEmail: 'jenifersu00@gmail.com'
      });
    }).catch(function (err) {
      status.textContent = (err && err.message) ? err.message : '\uACB0\uC81C \uCC3D\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.';
    });
  }

  /* ============================================================
     LIBRARY (내 서재) + localStorage
     ============================================================ */
  function getLibrary() { return getLS('msl.library.v1', []); }
  function saveLibrary(a) { setLS('msl.library.v1', a); }

  function addJournalToLibrary() {
    var lib = getLibrary();
    var rec = {
      id: 'journal-' + LANG,
      title: L('퇴근 후 3분 번아웃 위로 에세이 + 저널링 PDF', 'Three Quiet Minutes — Burnout Comfort Essay + Journaling PDF'),
      kind: 'free',
      cover: 'assets/healing/essay-cover-ko.jpg',
      download: 'assets/healing/burnout-journal-' + (LANG === 'en' ? 'en' : 'ko') + '.pdf',
      date: todayStr(),
      price: L('무료', 'Free')
    };
    if (!lib.some(function (r) { return r.id === rec.id; })) lib.unshift(rec);
    saveLibrary(lib);
    toast(L('내 서재에 담았어요. 상단 \u2018내 서재\u2019에서 내려받을 수 있습니다.', 'Saved to your library. Open My Library to download.'));
    renderDrawer();
    return rec;
  }

  function openDrawer(tab) {
    if (tab) state.drawerTab = tab;
    var d = $('#drawer');
    d.classList.add('open');
    d.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    renderDrawer();
  }
  function closeDrawer() {
    var d = $('#drawer');
    d.classList.remove('open');
    d.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderDrawer() {
    var tabsEl = $('#drawerTabs'), bodyEl = $('#drawerBody');
    if (!tabsEl || !bodyEl) return;
    var tabs = [['library', L('\uBCF4\uAD00\uD568', 'Library')], ['reserved', L('\uC608\uC57D\u00B7\uC54C\uB9BC', 'Reserved')], ['cards', L('\uB0B4 \uCE74\uB4DC\uBD81', 'My cards')]];
    tabsEl.innerHTML = tabs.map(function (t) { return '<button data-dtab="' + t[0] + '" class="' + (state.drawerTab === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('');
    $$('#drawerTabs button').forEach(function (b) { b.addEventListener('click', function () { state.drawerTab = b.dataset.dtab; renderDrawer(); }); });

    var html = '';
    if (state.drawerTab === 'library') {
      var lib = getLibrary();
      if (!lib.length) {
        html = '<div class="empty"><b>' + L('\uC544\uC9C1 \uBCF4\uAD00\uD568\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC694', 'Your library is empty') + '</b>' +
          L('\uACB0\uC81C\uD55C \uCF58\uD150\uCE20\uC640 \uBB34\uB8CC\uB85C \uBC1B\uC740 \uD30C\uC77C\uC774 \uC5EC\uAE30\uC5D0 \uBAA8\uC785\uB2C8\uB2E4.', 'Purchased content and free downloads appear here.') +
          '<div class="mt14"><button class="btn small accent" data-journal-save>' + L('\uBB34\uB8CC \uC800\uB110\uB9C1 PDF \uBC1B\uC544\uBCF4\uAE30', 'Get the free journal PDF') + '</button></div></div>';
      } else {
        html = lib.map(function (r) {
          var dl = r.download ? asset(r.download) : '';
          return '<div class="lib-item"><img src="' + esc(r.cover ? asset(r.cover) : '') + '" alt="">' +
            '<div class="li-main"><h4>' + esc(r.title) + '</h4><div class="li-sub">' + esc(r.date || '') + ' \u00B7 ' + esc(r.price || '') + '</div></div>' +
            '<div class="li-actions">' + (r.link ? '<a href="' + esc(r.link) + '" target="_blank" rel="noopener">' + L('\uC5F4\uB78C\uD558\uAE30', 'Open') + '</a>' : '') +
            (dl ? '<a href="' + esc(dl) + '" download>' + L('\uB2E4\uC6B4\uB85C\uB4DC', 'Download') + '</a>' : '') + '</div></div>';
        }).join('');
      }
    } else if (state.drawerTab === 'reserved') {
      var rs = getReservations();
      if (!rs.length) {
        html = '<div class="empty"><b>' + L('\uC608\uC57D\uD55C \uCF58\uD150\uCE20\uAC00 \uC5C6\uC5B4\uC694', 'No reservations yet') + '</b>' +
          L('\uACB0\uC81C \uC804 \u2018\uC608\uC57D \u00B7 \uC54C\uB9BC \uC2E0\uCCAD\u2019\uC744 \uB204\uB974\uBA74 \uC5EC\uAE30\uC5D0 \uBAA8\uC785\uB2C8\uB2E4.', 'Tap “Reserve” before checkout and it will appear here.') + '</div>';
      } else {
        html = rs.map(function (r) {
          return '<div class="lib-item"><div class="li-main"><h4>' + esc(r.title) + '</h4><div class="li-sub">' + esc(r.date || '') + ' \u00B7 ' + fmtKrw(r.priceKrw) + ' \u00B7 ' + L('\uC608\uC57D', 'Reserved') + '</div></div>' +
            '<div class="li-actions"><button data-cancel-reserve="' + esc(r.id) + '">' + L('\uCDE8\uC18C', 'Remove') + '</button></div></div>';
        }).join('');
      }
    } else {
      var cards = getLS('msl.cards.v1', []);
      if (!cards.length) {
        html = '<div class="empty"><b>' + L('\uC544\uC9C1 \uB9CC\uB4E0 \uCE74\uB4DC\uAC00 \uC5C6\uC5B4\uC694', 'No cards yet') + '</b>' +
          L('\uC131\uC778 \uD790\uBC40\uAD00\uC758 \u2018\uB098\uB9CC\uC758 \uB808\uC624 \uC2A4\uD29C\uB514\uC624\u2019\uC5D0\uC11C \uCE74\uB4DC\uB97C \uB9CC\uB4E4\uACE0 \uC800\uC7A5\uD574 \uBCF4\uC138\uC694.', 'Make a card in “My Leo Studio” and save it here.') + '</div>';
      } else {
        html = '<div class="card-grid-drawer">' + cards.map(function (c) {
          return '<figure><img src="' + c.dataUrl + '" alt="' + esc(c.title || 'card') + '"><figcaption><span>' + esc(c.title || '') + '</span><span><a download="' + esc(c.file || 'mimi-leo-card.png') + '" href="' + c.dataUrl + '">' + L('\uC800\uC7A5', 'Save') + '</a> <button data-del-card="' + esc(c.id) + '">' + L('\uC0AD\uC81C', 'Del') + '</button></span></figcaption></figure>';
        }).join('') + '</div>';
      }
    }
    bodyEl.innerHTML = html;
  }

  /* ============================================================
     GLOBAL EVENTS
     ============================================================ */
  function openItem(id) {
    if (findLeo(id)) { openLeoModal(id); return; }
    if (findColoring(id) || findEbook(id)) { openDetailModal(id); return; }
    if (findHealing(id)) { openHealingModal(id); return; }
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!(t instanceof Element)) return;

      if (t.closest('[data-close-modal]') || t.classList.contains('modal-backdrop')) { closeModal(); return; }
      if (t.closest('[data-close-drawer]') || t.classList.contains('drawer-backdrop')) { closeDrawer(); return; }
      if (t.closest('#openLibrary')) { openDrawer(); return; }

      var langBtn = t.closest('#langSwitch button');
      if (langBtn) { LANG = langBtn.dataset.lang; renderAll(); try { history.replaceState(null, '', '?lang=' + LANG); } catch (err) {} return; }

      var dtab = t.closest('[data-dtab]');
      if (dtab) { state.drawerTab = dtab.dataset.dtab; renderDrawer(); return; }

      var card = t.closest('.card[data-id]');
      if (card) { openItem(card.dataset.id); return; }

      var healPrev = t.closest('[data-heal-preview]');
      if (healPrev) { openHealingModal(healPrev.dataset.healPreview); return; }
      var healCover = t.closest('[data-heal]');
      if (healCover) {
        var hid = healCover.getAttribute('data-heal');
        var hit = findHealing(hid);
        if (hit && hit.kind === 'coloring') { openHealingModal(hid); }
        else { openHealingModal(hid); }
        return;
      }

      var healBuy = t.closest('[data-heal-buy]');
      if (healBuy) { openPay(healBuy.dataset.healBuy); return; }
      var buy = t.closest('[data-buy]');
      if (buy) { openPay(buy.dataset.buy); return; }

      var notify = t.closest('[data-heal-notify]');
      if (notify) {
        var nid = notify.dataset.healNotify;
        var itm = findHealing(nid);
        var arr = getReservations();
        if (!arr.some(function (r) { return r.id === nid; })) {
          arr.unshift({ id: nid, title: itm[LANG] ? itm[LANG].title : nid, priceKrw: itm.priceKrw, ts: new Date().toISOString(), date: todayStr() });
          saveReservations(arr);
        }
        notify.textContent = L('\uC54C\uB9BC \uC2E0\uCCAD \uC644\uB8CC \u2713', 'Added to your list \u2713');
        toast(L('\uC608\uC57D\u00B7\uC54C\uB9BC \uBAA9\uB85D\uC5D0 \uB2F4\uC558\uC5B4\uC694.', 'Saved to your reservations.'));
        renderDrawer();
        return;
      }

      if (t.closest('[data-journal-save]')) { addJournalToLibrary(); return; }
      if (t.closest('[data-journal-dl]')) { addJournalToLibrary(); return; } // download continues via anchor

      var asmr = t.closest('[data-asmr-play]');
      if (asmr) {
        var a = $('#asmrAudio');
        if (!a) { a = document.createElement('audio'); a.id = 'asmrAudio'; document.body.appendChild(a); }
        if (a.paused) { a.src = asset(asmr.dataset.asmrPlay); a.currentTime = 0; a.play().catch(function () {}); asmr.textContent = '\u275A\u275A ' + L('\uC815\uC9C0', 'Stop'); }
        else { a.pause(); asmr.textContent = '\u25B6 ' + L('ASMR \uC0D8\uD50C \uB4E3\uAE30', 'Play ASMR sample'); }
        return;
      }

      if (t.closest('#pvToggle') || t.closest('#pvPlayBig')) { /* wired in modal */ }

      var openStudio = t.closest('[data-open-heal-studio]');
      if (openStudio) { closeModal(); var st = $('#theme-studio'); if (st) st.scrollIntoView({ behavior: 'smooth' }); return; }

      var cancelRes = t.closest('[data-cancel-reserve]');
      if (cancelRes) {
        var id = cancelRes.dataset.cancelReserve;
        saveReservations(getReservations().filter(function (r) { return r.id !== id; }));
        renderDrawer(); return;
      }
      var delCard = t.closest('[data-del-card]');
      if (delCard) {
        var cid = delCard.dataset.delCard;
        var cards = getLS('msl.cards.v1', []).filter(function (c) { return c.id !== cid; });
        setLS('msl.cards.v1', cards); renderDrawer(); return;
      }

      var chip = t.closest('#filterbar .chip');
      if (chip) {
        state.filter = chip.dataset.filter;
        $$('#filterbar .chip').forEach(function (c) { c.classList.toggle('on', c === chip); });
        renderHub();
        return;
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeModal(); closeDrawer(); }
      if ((e.key === 'Enter' || e.key === ' ') && e.target instanceof Element) {
        var c = e.target.closest('.card[data-id], [data-heal]');
        if (c && e.target === c) { e.preventDefault(); c.click(); }
      }
    });

    var searchEl = $('#searchInput');
    if (searchEl) {
      searchEl.addEventListener('input', function () { state.q = searchEl.value; applySearch(); });
    }
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    document.documentElement.dataset.uiLang = LANG;
    document.documentElement.lang = LANG;
    $$('#langSwitch button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === LANG); });
    bindEvents();

    fetch(BASE + '/assets/data/catalog.json', { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (json) {
        CAT = json;
        renderAll();
        // deep link: #item-xxx / #healing / #membership
        var h = location.hash || '';
        if (h.indexOf('#item-') === 0) {
          var id = h.slice(6);
          setTimeout(function () { openItem(id); }, 60);
        } else if (h) {
          var tgt = document.querySelector(h);
          if (tgt) setTimeout(function () { tgt.scrollIntoView({ behavior: 'smooth' }); }, 80);
        }
        if (QS.get('library')) setTimeout(function () { openDrawer(); }, 80);
      })
      .catch(function (err) {
        var el = $('#catalog');
        if (el) el.innerHTML = '<div class="empty"><b>카탈로그를 불러올 수 없었습니다.</b>잠시 후 다시 시도해 주세요.</div>';
        console.error(err);
      });

    // 외부 스크롤/해시로 모달이 열려 있을 때 body 스크롤 복원
    window.addEventListener('hashchange', function () {
      var h = location.hash || '';
      if (h.indexOf('#item-') === 0) { closeModal(); openItem(h.slice(6)); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // expose (success.html 등에서 사용)
  window.MSLPlatform = { openDrawer: openDrawer, renderDrawer: renderDrawer, getLibrary: getLibrary, saveLibrary: saveLibrary, openItem: openItem };
})();
