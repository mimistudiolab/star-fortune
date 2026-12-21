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
  function fmtKrw(n) { return '₩' + Number(n).toLocaleString('ko-KR'); }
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
      priceHtml = '<span class="price"><span class="free">' + L('무료 열람', '무료') + '</span></span>';
    } else {
      priceHtml = '<span class="price"><span class="free">' + L('무료 열람', 'Free') + '</span> <em>· ' + fmtUsd(it.priceUsd) + '</em></span>';
    }
    return '<article class="card leo-card" id="item-' + it.id + '" data-id="' + it.id + '" data-type="leo" tabindex="0" role="button" aria-label="' + esc(t.title) + '">' +
      '<div class="thumb ar-916"><img loading="lazy" src="' + asset(it.cover) + '" alt="' + esc(t.title) + '">' +
      '<span class="num">' + pad2(it.num) + '</span>' +
      '<span class="tag">' + esc(it.badge) + '</span>' +
      '<span class="play-hint"><span class="ico"></span>' + L('맛보기', 'Preview') + '</span></div>' +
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
    else price = fmtKrw(it.priceKrw) + ' <em>· ' + fmtUsd(it.priceUsd) + '</em>';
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
    var count = '<b>' + CAT.leo.length + '</b>' + L('편', ' stories');
    return '<section class="sec" data-cat="leo">' + secHead('LITTLE LEO · MOTION STORYBOOKS',
      L('레오 모션 동화', 'Little Leo Motion Storybooks'),
      L('아기 사자 레오의 움직이는 동화 전 11편 · 1장면 바로 맛보기 · 국내 무료 전체 열람', 'Interactive motion storybooks with narration · preview a scene right here'),
      count) + '<div class="grid leo-grid">' + cards + '</div></section>';
  }
  function coloringSectionHTML() {
    var cards = CAT.coloring.map(coloringCard).join('');
    return '<section class="sec" data-cat="coloring">' + secHead('COZY COLORING BOOKS',
      L('Cozy 컬러링북', 'Cozy Coloring Books'),
      L('45~48장의 굵고 쉬운 도안 · 인쇄용 PDF 3종', '3 printable PDF coloring books · 45–48 pages · bold & easy'),
      '<b>' + CAT.coloring.length + '</b>' + L('종', ' books')) +
      '<div class="grid col3">' + cards + '</div></section>';
  }
  function ebooksSectionHTML() {
    var cards = CAT.ebooks.map(ebookCard).join('');
    return '<section class="sec" data-cat="ebooks">' + secHead('PRACTICAL EBOOKS', L('실무 전자책', 'Practical Ebooks'),
      L('AI 프롬프트 · 그록봇 · 전자책 작가 · 안전보건 · 에세이 6권', 'Korean-language practical ebooks'),
      '<b>' + CAT.ebooks.length + '</b>' + L('권', ' books')) +
      '<div class="grid col3">' + cards + '</div></section>';
  }

  function membershipHTML() {
    var m = CAT.membership;
    var live = Date.now() >= new Date(m.launchAt).getTime();
    var cta;
    if (VIEW === 'en') {
      cta = live
        ? '<a class="btn gumroad-button" href="' + esc(m.gumroad) + '">Join — $4.99 / month</a>'
        : '<span class="btn" aria-disabled="true" style="opacity:.62">Opens Dec 19 · 7:30 AM KST</span><span class="soon">Gumroad product opens Dec 19, 7:30 AM KST</span>';
    } else if (VIEW === 'hub') {
      cta = '<a class="btn accent" href="' + viewUrl('en') + '#membership">' + L('영문 멤버십 보기 (Global)', 'View on Global') + ' →</a>';
    } else {
      cta = '<a class="btn accent" href="' + viewUrl('en') + '#membership">Global · $4.99 / month →</a>';
    }
    var includes = m.includes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    return '<div class="member" id="membership">' +
      '<div class="m-cover"><img loading="lazy" src="' + asset(m.cover) + '" alt="Little Leo All-Access Monthly"></div>' +
      '<div class="m-body"><span class="kicker">MEMBERSHIP · $4.99 / MONTH</span>' +
      '<h3>Little Leo All-Access Monthly</h3><p>' + esc(m.summary) + '</p><ul>' + includes + '</ul>' +
      '<div class="m-cta"><span class="m-price">$4.99 <small>/ month</small></span>' + cta + '</div></div></div>';
  }

  /* ============================================================
     ADULT HEALING LOUNGE
     ============================================================ */
  var ESSAY = {
    ko: [
      '퇴근길, 버스 창에 비친 얼굴이 조금 낯설게 느껴질 때가 있습니다. 하루 종일 누군가의 요청에 대답하느라 정작 나에게는 아무 말도 건네지 못한 날이었을 것입니다.',
      '번아웃은 갑자기 찾아오지 않습니다. 아침에 일어나는 일이 조금 무거워지고, 좋아하던 일이 숙제처럼 느껴지고, 주말이 지나가는 속도가 이상하게 빨라지는 것. 그런 작은 신호가 쌓여 어느 날 문득 ‘모르겠다’는 한마디로 터져 나옵니다.',
      '지금 필요한 것은 더 잘하는 방법이 아닙니다. 잠깐 멈추는 시간입니다. 따뜻한 물 한 잔, 불을 조금 낮춘 방, 아무에게도 대답하지 않아도 되는 3분.',
      '아래 세 가지 질문에 천천히 답을 적어 보세요. 정답은 없습니다. 오늘 나를 가장 지치게 한 것은 무엇이었나요? 그 순간에 나는 어떤 마음이었나요? 내일의 나에게 지금 가장 필요한 한 가지는 무엇인가요?',
      '다 적지 못해도 괜찮습니다. 한 줄이면 충분합니다. 오늘도 수고했어요.'
    ],
    en: [
      'On the way home, the face in the bus window can look unfamiliar. You spent all day answering other people’s requests, and never once asked yourself how you were.',
      'Burnout does not arrive all at once. Mornings feel heavier, work you used to love feels like homework, and weekends pass strangely fast. Those small signals pile up until one day you hear yourself say, “I don’t know anymore.”',
      'What you need now is not a better method. It is a moment to stop. A warm cup, a lamp turned low, and three minutes where nobody needs an answer.',
      'Take your time with the three questions below. There are no wrong answers. What drained you most today? What were you feeling in that moment? What is the one thing tomorrow’s you needs most right now?',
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
    var meta = (t.meta || '').split('·').map(function (s) { return '<span>' + esc(s.trim()) + '</span>'; }).join('');
    var buyBtn;
    if (VIEW === 'kr') {
      buyBtn = '<button class="btn gold" data-heal-buy="' + it.id + '">' + L('결제하기', 'Buy') + '</button>';
    } else if (VIEW === 'en') {
      buyBtn = it.gumroad
        ? '<a class="btn gumroad-button" href="' + esc(it.gumroad) + '">Buy now — ' + fmtUsd(it.priceUsd) + '</a>'
        : '<button class="btn gold" data-heal-notify="' + it.id + '">' + L('Coming soon · Notify me', 'Coming soon · Notify me') + '</button>';
    } else {
      buyBtn = '<a class="btn gold" href="' + viewUrl('kr') + '#item-' + it.id + '">' + L('국내 · ₩', 'KR · ₩') + '</a>' +
        '<a class="btn" href="' + viewUrl('en') + '#item-' + it.id + '">Global · ' + fmtUsd(it.priceUsd) + '</a>';
    }
    var readerHref = it.reader ? it.reader + (LANG === 'en' ? '?lang=en' : '') : '';
    var extra = isEssay
      ? (readerHref ? '<a class="btn small" href="' + esc(readerHref) + '" target="_blank" rel="noopener">' + L('전체 열람하기 →', 'Read the essay →') + '</a>' : '') +
        '<a class="btn small" href="' + asset(it.journal[LANG] || it.journal.ko) + '" download data-journal-dl>' + L('무료 저널링 PDF 받기', 'Free journal PDF') + '</a>'
      : '<button class="btn small" data-asmr-play="' + esc(it.asmr.audio) + '"><span class="ico"></span>' + L('ASMR 샘플 듣기', 'Play ASMR sample') + '</button>';
    return '<div class="heal-grid" id="item-' + it.id + '">' +
      '<div class="heal-cover" data-heal="' + it.id + '" role="button" tabindex="0" aria-label="' + esc(t.title) + '">' +
      '<img loading="lazy" src="' + asset(cover) + '" alt="' + esc(t.title) + '">' +
      '<span class="play-badge"><span class="ico"></span>' + (isEssay ? L('1장면 맛보기 재생', 'Play scene preview') : L('ASMR 듣기', 'Play ASMR sample')) + '</span></div>' +
      '<div class="heal-info">' +
      '<div class="title">' + esc(t.title) + '</div>' +
      '<div class="sub">' + esc(t.sub) + '</div>' +
      '<p class="desc">' + esc(t.desc) + '</p>' +
      '<div class="heal-meta">' + meta + '</div>' +
      '<div class="heal-price">' + priceHtml + '</div>' +
      '<div class="heal-actions">' +
      '<button class="btn accent" data-heal-preview="' + it.id + '"><span class="ico"></span>' + (isEssay ? L('1장면 맛보기 재생', 'Play scene preview') : L('ASMR 샘플 듣기', 'Play ASMR sample')) + '</button>' +
      buyBtn + extra + '</div></div></div>';
  }

  function healingHTML() {
    var essay = findHealing('healing-essay-01');
    var coloring = findHealing('healing-coloring-asmr');
    var t = essay[LANG];
    var ep = ESSAY[LANG];
    var journal = essay.journal[LANG] || essay.journal.ko;
    var title1 = L('밤 11시 수면 · 빗소리 ASMR 오디오북', '11pm Sleep · Rain ASMR Audiobook');
    var title2 = L('퇴근 후 3분 번아웃 위로 에세이 + 저널링 PDF', 'Three quiet minutes after work: a burnout comfort essay + journaling PDF');
    var title3 = L('나만의 레오 스튜디오 · 선물 카드북', 'My Leo Studio · Gift Cardbook');

    return '<section class="lounge" id="healing">' +
      '<div class="lounge-in">' +
      '<span class="kicker">ADULT HEALING LOUNGE</span>' +
      '<h2>' + L('어른들의 힐링관', 'Adult Healing Lounge') + '</h2>' +
      '<p class="lounge-lede">' + L('어른들을 위한 조용한 이야기. 밤 11시 빗소리에 기대어 듣는 수면·릴랙스 에세이, 퇴근 후 3분 번아웃 위로 에세이와 저널링 PDF, 그리고 내 이름과 기분으로 만드는 나만의 레오 카드북.', 'A quiet corner for grown-ups: an 11pm rain-and-sleep motion essay, a three-minute burnout comfort essay with a journaling PDF, and a studio that turns your name and mood into your own Leo card.') + '</p>' +
      '<div class="theme-row">' +
      '<span class="theme-pill"><b>01</b> ' + L('밤 11시 수면 · 빗소리 ASMR 오디오북', '11pm Sleep · Rain ASMR') + '</span>' +
      '<span class="theme-pill"><b>02</b> ' + L('퇴근 후 3분 번아웃 위로 에세이 + 저널링 PDF', '3-min Burnout Comfort Essay + Journaling PDF') + '</span>' +
      '<span class="theme-pill"><b>03</b> ' + L('나만의 레오 스튜디오 · 선물 카드북', 'My Leo Studio · Gift Cardbook') + '</span>' +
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
      '<div class="journal-box"><h4>' + L('저널링 PDF · 4쪽 무료 맛보기', 'Journaling PDF · 4 free pages') + '</h4>' +
      '<p>' + L('퇴근 후 3분, 세 가지 질문에 천천히 답을 적어 보세요. 내려받아 인쇄해도 좋습니다.', 'Three questions for a slow three-minute evening. Download, print, or write on your phone.') + '</p>' +
      '<a class="btn gold block" href="' + asset(journal) + '" download data-journal-dl>' + L('저널링 PDF 받기 (무료)', 'Download journal PDF (free)') + '</a>' +
      '<button class="btn small block mt10" data-journal-save>' + L('내 서재에 담기', 'Save to my library') + '</button>' +
      '</div></div></div>' +

      /* THEME 03 */
      '<div class="theme-block" id="theme-studio">' +
      '<div class="theme-title"><span class="no">THEME 03</span><h3>' + title3 + '</h3><span>' + L('이름과 기분을 고르면 4컷 힐링 카드가 완성됩니다', 'Pick a name and a mood — get a 4-cut healing Leo card') + '</span></div>' +
      '<div id="studioMount"></div>' +
      '</div>' +

      /* PACKAGE */
      '<div class="theme-block" id="theme-coloring">' +
      '<div class="theme-title"><span class="no">PACKAGE</span><h3>' + L('어른들의 힐링 컬러링 + ASMR 오디오북 패키지', 'Grown-up Healing Coloring + ASMR Audiobook') + '</h3><span>' + L('보태니컬·만다라 도안 + 빗소리/벽난로 ASMR 낭독', 'Botanical & mandala pages + rain/fireplace ASMR narration') + '</span></div>' +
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
    $('#modalSheet').innerHTML = '<button class="modal-close" data-close-modal aria-label="닫기">✕</button>' + html;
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
    var leoSeg = '<div class="seg" id="pvLang"><button data-l="ko">한국어</button><button data-l="en">English</button>' + (it.es ? '<button data-l="es">Español</button>' : '') + (it.zh ? '<button data-l="zh">中文</button>' : '') + '</div>';
    var priceRow = VIEW === 'en'
      ? '<span class="price-big">' + fmtUsd(it.priceUsd) + '</span><span class="price-usd">' + L('1편 소장', 'one storybook') + '</span>'
      : (VIEW === 'kr'
        ? '<span class="price-big" style="color:var(--teal)">' + L('무료 열람', 'Free') + '</span><span class="price-usd">' + L('한국어 웹 동화 · 전체 열람', 'Korean web edition · free to read') + '</span>'
        : '<span class="price-big" style="color:var(--teal)">' + L('무료 열람', 'Free') + '</span><span class="price-usd">KR · ' + fmtUsd(it.priceUsd) + ' Global</span>');
    var actions = '';
    if (VIEW === 'kr') {
      actions = '<a class="btn accent" href="' + readerUrl(it, 'ko') + '" target="_blank" rel="noopener">' + L('전체 열람하기 (무료)', 'Read the full story') + ' →</a>' +
        '<button class="btn" data-open-heal-studio>' + L('레오 스튜디오에서 카드 만들기', 'Make a Leo card') + '</button>';
    } else if (VIEW === 'en') {
      actions = '<a class="btn gumroad-button" href="' + esc(it.gumroad) + '">Buy now — ' + fmtUsd(it.priceUsd) + '</a>' +
        '<a class="btn" href="' + readerUrl(it, 'en') + '" target="_blank" rel="noopener">' + L('Read the storybook', 'Read the storybook') + ' →</a>';
    } else {
      actions = '<a class="btn accent" href="' + readerUrl(it, LANG) + '" target="_blank" rel="noopener">' + L('전체 열람하기', 'Read the full story') + ' →</a>' +
        '<a class="btn" href="' + viewUrl('kr') + '#item-' + it.id + '">' + L('국내 페이지', 'KR page') + '</a>' +
        '<a class="btn" href="' + viewUrl('en') + '#item-' + it.id + '">Global · ' + fmtUsd(it.priceUsd) + '</a>';
    }
    var html = '<div class="detail">' +
      '<div class="detail-media"><div class="player portrait" id="pvPlayer">' +
      '<video id="pvVideo" playsinline muted loop preload="metadata" poster="' + asset(it.cover) + '" src="' + asset(it.video) + '"></video>' +
      '<div class="pv-cap" id="pvCap"></div>' +
      '<button class="pv-play" id="pvPlayBig" aria-label="재생"><i></i></button>' +
      '</div><div class="pv-bar">' +
      '<button class="btn small primary" id="pvToggle"><span class="ico"></span>' + L('1장면 맛보기 재생', 'Play scene preview') + '</button>' +
      leoSeg +
      '</div></div>' +
      '<div class="detail-info">' +
      '<span class="kicker">LEO MOTION STORYBOOK · ' + pad2(it.num) + '</span>' +
      '<h2>' + esc(title) + '</h2>' +
      '<div class="en-title">' + esc(other) + '</div>' +
      '<p class="lede">' + esc(sub) + '</p>' +
      '<p class="meta">' + (it.zh ? L('10페이지 모션 그림책 · 한/영/스페인어/중국어 낭독 · 움직이는 그림과 소리', '10 animated pages · English · Español · 中文 · Korean narration · gentle music') : L('10페이지 모션 그림책 · 한/영 낭독 · 움직이는 그림과 소리', '10 animated pages · English & Korean narration · gentle music')) + '</p>' +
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
      btn.innerHTML = '<span class="ico ico-pause"></span>' + L('일시정지', 'Pause');
    }
    function pause() {
      playing = false;
      video.pause(); audio.pause();
      player.classList.remove('playing');
      btn.innerHTML = '<span class="ico"></span>' + L('1장면 맛보기 재생', 'Play scene preview');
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
    var readBtn = (isEssay && it.reader) ? '<a class="btn" href="' + esc(it.reader + (LANG === 'en' ? '?lang=en' : '')) + '" target="_blank" rel="noopener">' + L('전체 열람하기', 'Read the full essay') + ' →</a>' : '';
    if (VIEW === 'kr') {
      actions += '<button class="btn accent" data-heal-buy="' + it.id + '">' + L('결제하기', 'Buy now') + '</button>';
      actions += isEssay
        ? '<a class="btn" href="' + asset(it.journal[LANG]) + '" download data-journal-dl>' + L('저널링 PDF 무료 받기', 'Free journal PDF') + '</a>'
        : '<button class="btn" data-asmr-play="' + esc(it.asmr.audio) + '"><span class="ico"></span>' + L('ASMR 샘플 듣기', 'Play ASMR sample') + '</button>';
    } else if (VIEW === 'en') {
      actions += it.gumroad
        ? '<a class="btn gumroad-button" href="' + esc(it.gumroad) + '">Buy now — ' + fmtUsd(it.priceUsd) + '</a>'
        : '<button class="btn gold" data-heal-notify="' + it.id + '">' + L('Coming soon · Notify me', 'Coming soon · Notify me') + '</button>';
      actions += isEssay
        ? '<a class="btn" href="' + asset(it.journal.en) + '" download data-journal-dl>' + L('Free journal PDF', 'Free journal PDF') + '</a>'
        : '<button class="btn" data-asmr-play="' + esc(it.asmr.audio) + '"><span class="ico"></span>' + L('Play ASMR sample', 'Play ASMR sample') + '</button>';
    } else {
      actions += '<a class="btn accent" href="' + viewUrl('kr') + '#item-' + it.id + '">' + L('국내 · ' + fmtKrw(it.priceKrw), 'KR · ' + fmtKrw(it.priceKrw)) + '</a>' +
        '<a class="btn" href="' + viewUrl('en') + '#item-' + it.id + '">Global · ' + fmtUsd(it.priceUsd) + '</a>';
      actions += isEssay
        ? '<a class="btn" href="' + asset(it.journal[LANG]) + '" download data-journal-dl>' + L('저널링 PDF 무료 받기', 'Free journal PDF') + '</a>'
        : '<button class="btn" data-asmr-play="' + esc(it.asmr.audio) + '"><span class="ico"></span>' + L('ASMR 샘플 듣기', 'Play ASMR sample') + '</button>';
    }
    if (isEssay) actions += readBtn;

    var media;
    if (isEssay) {
      media = '<div class="player wide" id="pvPlayer">' +
        '<video id="pvVideo" playsinline muted loop preload="metadata" poster="' + asset(it.poster) + '" src="' + asset(it.video[pLang]) + '"></video>' +
        '<div class="pv-cap" id="pvCap">' + it.lines[pLang].map(function (s) { return '<span class="line">' + esc(s) + '</span>'; }).join('') + '</div>' +
        '<button class="pv-play" id="pvPlayBig" aria-label="재생"><i></i></button></div>' +
        '<div class="pv-bar"><button class="btn small primary" id="pvToggle"><span class="ico"></span>' + L('1장면 맛보기 재생', 'Play scene preview') + '</button>' +
        '<div class="seg" id="pvLang"><button data-l="ko">한국어</button><button data-l="en">English</button></div></div>';
    } else {
      media = '<div class="detail-media"><img src="' + asset(cover) + '" alt="' + esc(t.title) + '" style="width:100%;max-width:340px;margin:0 auto;border-radius:18px;box-shadow:0 14px 34px rgba(10,14,30,.18)">' +
        '<div class="audio-row"><span class="an">' + L('빗소리 ASMR 샘플', 'Rain ASMR sample') + '</span>' +
        '<button data-asmr-play="' + esc(it.asmr.audio) + '"><span class="ico"></span>' + L('듣기', 'Play') + '</button></div></div>';
    }

    var html = '<div class="detail' + (isEssay ? ' wide-media' : '') + '">' +
      (isEssay ? media : media) +
      '<div class="detail-info">' +
      '<span class="kicker">ADULT HEALING LOUNGE · ' + (isEssay ? 'MOTION ESSAY NO.1' : 'HEALING PACKAGE') + '</span>' +
      '<h2>' + esc(t.title) + '</h2>' +
      '<div class="en-title">' + esc(t.sub) + '</div>' +
      '<p class="lede">' + esc(t.desc) + '</p>' +
      '<p class="meta">' + esc(t.meta || '') + '</p>' +
      '<div class="price-row">' + priceRow + '</div>' +
      '<div class="action-row">' + actions + '</div>' +
      '<p class="fineprint">' + L('어른들의 힐링 콘텐츠 · 평생 소장', 'Grown-up content · yours to keep') + '</p>' +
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
        player.classList.add('playing'); btn.innerHTML = '<span class="ico ico-pause"></span>' + L('일시정지', 'Pause');
      }
      function pause() {
        playing = false; video.pause(); audio.pause(); player.classList.remove('playing');
        btn.innerHTML = '<span class="ico"></span>' + L('1장면 맛보기 재생', 'Play scene preview');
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
        actions = '<a class="btn gumroad-button" href="' + esc(it.gumroad) + '">Buy now — ' + fmtUsd(it.priceUsd) + '</a>';
      } else if (VIEW === 'kr') {
        actions = '<button class="btn accent" data-buy="' + it.id + '">' + L('결제하기', 'Buy now') + '</button>' +
          '<a class="btn" href="' + esc(it.gumroad) + '" target="_blank" rel="noopener">' + L('Global (영문) · ' + fmtUsd(it.priceUsd), 'Global · ' + fmtUsd(it.priceUsd)) + '</a>';
      } else {
        actions = '<a class="btn accent" href="' + viewUrl('kr') + '#item-' + it.id + '">' + L('국내 · ' + fmtKrw(it.priceKrw), 'KR · ' + fmtKrw(it.priceKrw)) + '</a>' +
          '<a class="btn" href="' + viewUrl('en') + '#item-' + it.id + '">Global · ' + fmtUsd(it.priceUsd) + '</a>';
      }
    } else {
      // ebook (KR only)
      actions = '<button class="btn accent" data-buy="' + it.id + '">' + L('결제하기', 'Buy now') + '</button>';
      if (it.store && it.store.url) {
        actions += '<a class="btn" href="' + esc(it.store.url) + '" target="_blank" rel="noopener">' + esc(it.store.name) + L('에서 보기', '') + ' →</a>';
      }
    }

    var sample = (kind === 'coloring' && it.sample)
      ? '<div style="margin-top:6px;border-radius:14px;overflow:hidden;border:1px solid var(--line-soft);"><img loading="lazy" src="' + asset(it.sample) + '" alt="' + esc(title) + ' sample page" style="width:100%"></div>' : '';

    var meta = kind === 'coloring'
      ? (it.designs ? L(it.designs + '장 도안 · ' + it.pages + '쪽 · ' + it.format, it.designs + ' designs · ' + it.pages + ' pages · ' + it.format) : '')
      : (it.pages ? L(it.pages + '쪽 · PDF 전자책', it.pages + ' pages · PDF ebook') : '');

    var html = '<div class="detail">' +
      '<div class="detail-media"><img src="' + asset(cover) + '" alt="' + esc(title) + '" style="width:100%;border-radius:18px;' + (kind === 'ebook' ? 'max-width:300px;margin:0 auto;' : '') + '">' + sample + '</div>' +
      '<div class="detail-info">' +
      '<span class="kicker">' + (kind === 'coloring' ? 'COZY COLORING BOOK' : '실무 전자책 · PRACTICAL EBOOK') + '</span>' +
      '<h2>' + esc(title) + '</h2>' +
      '<div class="en-title">' + esc(sub) + '</div>' +
      '<p class="lede">' + esc(desc) + '</p>' +
      (meta ? '<p class="meta">' + esc(meta) + '</p>' : '') +
      (kind === 'ebook' && it.store && it.store.name ? '<p class="meta">' + L('판매처: ', 'Store: ') + esc(it.store.name) + (it.store.note ? ' · ' + esc(it.store.note) : '') + '</p>' : '') +
      '<div class="price-row">' + priceRow + '</div>' +
      '<div class="action-row">' + actions + '</div>' +
      (kind === 'ebook' && it.store && !it.store.url ? '<p class="fineprint">' + L('온라인 판매 준비 중입니다. 예약 알림을 남기시면 열리자마자 안내드립니다.', 'Online sale is being prepared. Leave a reservation and we will let you know when it opens.') + '</p>' : '') +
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
      storeBtn = '<a class="btn" href="' + esc(p.store.url) + '" target="_blank" rel="noopener">' + esc(p.store.name) + '에서 구매 →</a>';
    }
    var html = '<div class="pay">' +
      '<div class="pay-head"><img src="' + asset(p.cover) + '" alt="' + esc(p.title) + '">' +
      '<div><span class="kicker">국내 결제 · TOSS PAYMENTS</span>' +
      '<h2>' + esc(p.title) + '</h2>' +
      '<div class="pay-price">' + fmtKrw(p.priceKrw) + ' <small>1회 결제 · 평생 소장</small></div></div></div>' +
      '<div class="pay-methods"><span>신용/체크카드</span><span>계좌이체</span><span>토스페이</span><span>네이버페이</span><span>카카오페이</span></div>' +
      '<div class="pay-note"><b>' + (tossReady ? '토스페이먼츠 결제창이 열립니다.' : '토스페이먼츠 심사 승인 후 이 창에서 바로 결제됩니다.') + '</b> ' +
      '현재는 심사 단계라 실결제가 열려 있지 않아요. 승인되면 이 창에서 카드·계좌이체·간편결제로 한 번에 결제하고 내 서재에서 바로 열람·다운로드할 수 있습니다.' +
      '<span class="tiny">가맹점 ' + esc((PLAT.toss && PLAT.toss.merchantName) || '건강환경연구소') + ' · MID ' + esc((PLAT.toss && PLAT.toss.mid) || 'bill_gmimih4gj') + ' · 상태: ' + esc((PLAT.toss && PLAT.toss.reviewStatus) || '심사중') + '</span></div>' +
      '<label class="pay-check"><input type="checkbox" id="payAgree"> 주문 내용을 확인했고, 디지털 상품 특성상 다운로드(열람) 후에는 청약철회가 불가함에 동의합니다.</label>' +
      '<div class="pay-actions">' +
      '<button class="btn accent" id="payGo" disabled>' + (tossReady ? '토스페이먼츠로 결제하기' : '결제하기 (결제 오픈 준비 중)') + '</button>' +
      storeBtn +
      '<button class="btn" id="payReserve">예약 · 알림 신청</button>' +
      '</div>' +
      '<div class="pay-status" id="payStatus"></div>' +
      '<div class="pay-extra">' + (p.store && p.store.name && !p.store.url ? '판매처: ' + esc(p.store.name) + (p.store.note ? ' (' + esc(p.store.note) + ')' : '') + '<br>' : '') +
      '결제 문의는 내 서재 > 예약·알림에 남긴 내용으로 확인할 수 있습니다.</div>' +
      '</div>';

    openModal(html);

    var agree = $('#payAgree'), go = $('#payGo'), status = $('#payStatus'), reserve = $('#payReserve');
    function refresh() { go.disabled = !(agree.checked && tossReady); }
    agree.addEventListener('change', refresh);
    refresh();

    // already reserved?
    var rs = getReservations();
    if (rs.some(function (r) { return r.id === p.id; })) {
      reserve.textContent = '예약 완료 ✓';
    }

    reserve.addEventListener('click', function () {
      var arr = getReservations();
      if (!arr.some(function (r) { return r.id === p.id; })) {
        arr.unshift({ id: p.id, title: p.title, priceKrw: p.priceKrw, ts: new Date().toISOString(), date: todayStr() });
        saveReservations(arr);
      }
      reserve.textContent = '예약 완료 ✓';
      status.textContent = '예약되었어요. 내 서재 > 예약·알림에서 볼 수 있습니다.';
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
    status.textContent = '결제창을 여는 중...';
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
        customerName: '제니퍼',
        customerEmail: 'jenifersu00@gmail.com'
      });
    }).catch(function (err) {
      status.textContent = (err && err.message) ? err.message : '결제 창을 열 수 없습니다.';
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
    toast(L('내 서재에 담았어요. 상단 ‘내 서재’에서 내려받을 수 있습니다.', 'Saved to your library. Open My Library to download.'));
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
    var tabs = [['library', L('보관함', 'Library')], ['reserved', L('예약·알림', 'Reserved')], ['cards', L('내 카드북', 'My cards')]];
    tabsEl.innerHTML = tabs.map(function (t) { return '<button data-dtab="' + t[0] + '" class="' + (state.drawerTab === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('');
    $$('#drawerTabs button').forEach(function (b) { b.addEventListener('click', function () { state.drawerTab = b.dataset.dtab; renderDrawer(); }); });

    var html = '';
    if (state.drawerTab === 'library') {
      var lib = getLibrary();
      if (!lib.length) {
        html = '<div class="empty"><b>' + L('아직 보관함이 비어 있어요', 'Your library is empty') + '</b>' +
          L('결제한 콘텐츠와 무료로 받은 파일이 여기에 모입니다.', 'Purchased content and free downloads appear here.') +
          '<div class="mt14"><button class="btn small accent" data-journal-save>' + L('무료 저널링 PDF 받아보기', 'Get the free journal PDF') + '</button></div></div>';
      } else {
        html = lib.map(function (r) {
          var dl = r.download ? asset(r.download) : '';
          return '<div class="lib-item"><img src="' + esc(r.cover ? asset(r.cover) : '') + '" alt="">' +
            '<div class="li-main"><h4>' + esc(r.title) + '</h4><div class="li-sub">' + esc(r.date || '') + ' · ' + esc(r.price || '') + '</div></div>' +
            '<div class="li-actions">' + (r.link ? '<a href="' + esc(r.link) + '" target="_blank" rel="noopener">' + L('열람하기', 'Open') + '</a>' : '') +
            (dl ? '<a href="' + esc(dl) + '" download>' + L('다운로드', 'Download') + '</a>' : '') + '</div></div>';
        }).join('');
      }
    } else if (state.drawerTab === 'reserved') {
      var rs = getReservations();
      if (!rs.length) {
        html = '<div class="empty"><b>' + L('예약한 콘텐츠가 없어요', 'No reservations yet') + '</b>' +
          L('결제 전 ‘예약 · 알림 신청’을 누르면 여기에 모입니다.', 'Tap “Reserve” before checkout and it will appear here.') + '</div>';
      } else {
        html = rs.map(function (r) {
          return '<div class="lib-item"><div class="li-main"><h4>' + esc(r.title) + '</h4><div class="li-sub">' + esc(r.date || '') + ' · ' + fmtKrw(r.priceKrw) + ' · ' + L('예약', 'Reserved') + '</div></div>' +
            '<div class="li-actions"><button data-cancel-reserve="' + esc(r.id) + '">' + L('취소', 'Remove') + '</button></div></div>';
        }).join('');
      }
    } else {
      var cards = getLS('msl.cards.v1', []);
      if (!cards.length) {
        html = '<div class="empty"><b>' + L('아직 만든 카드가 없어요', 'No cards yet') + '</b>' +
          L('어른들의 힐링관의 ‘나만의 레오 스튜디오’에서 카드를 만들고 저장해 보세요.', 'Make a card in “My Leo Studio” and save it here.') + '</div>';
      } else {
        html = '<div class="card-grid-drawer">' + cards.map(function (c) {
          return '<figure><img src="' + c.dataUrl + '" alt="' + esc(c.title || 'card') + '"><figcaption><span>' + esc(c.title || '') + '</span><span><a download="' + esc(c.file || 'mimi-leo-card.png') + '" href="' + c.dataUrl + '">' + L('저장', 'Save') + '</a> <button data-del-card="' + esc(c.id) + '">' + L('삭제', 'Del') + '</button></span></figcaption></figure>';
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
        notify.textContent = L('알림 신청 완료 ✓', 'Added to your list ✓');
        toast(L('예약·알림 목록에 담았어요.', 'Saved to your reservations.'));
        renderDrawer();
        return;
      }

      if (t.closest('[data-journal-save]')) { addJournalToLibrary(); return; }
      if (t.closest('[data-journal-dl]')) { addJournalToLibrary(); return; } // download continues via anchor

      var asmr = t.closest('[data-asmr-play]');
      if (asmr) {
        var a = $('#asmrAudio');
        if (!a) { a = document.createElement('audio'); a.id = 'asmrAudio'; document.body.appendChild(a); }
        if (a.paused) { a.src = asset(asmr.dataset.asmrPlay); a.currentTime = 0; a.play().catch(function () {}); asmr.innerHTML = '<span class="ico ico-pause"></span>' + L('정지', 'Stop'); }
        else { a.pause(); asmr.innerHTML = '<span class="ico"></span>' + L('ASMR 샘플 듣기', 'Play ASMR sample'); }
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
