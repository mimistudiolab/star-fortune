/* ============================================================
   별담 — 무료 리포트 렌더링 (심층판)
   태양·달·상승 교차 분석 · 오늘의 처방 · 고민별 맞춤 상담
   ============================================================ */
(function () {
  'use strict';

  var S = window.StarContent;
  var A = window.StarAstro;
  var D = window.StarDeep;
  var STORE_KEY = 'byeoldam.profile.v1';
  var MEMBER_KEY = 'byeoldam.membership.v1';
  var lastState = null;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var WEEKDAYS = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

  var ELEMENT_KO = { fire: '불', earth: '흙', air: '바람', water: '물' };
  var MODE_KO = { cardinal: '시작', fixed: '유지', mutable: '전환' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function clip(t, n) {
    var s = String(t || '');
    var parts = s.split('. ');
    if (parts.length <= n) return s;
    return parts.slice(0, n).join('. ') + '.';
  }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  /* ---------- 저장 ---------- */
  function loadProfile() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function saveProfile(p) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) {}
  }
  function isMember() {
    try {
      var m = JSON.parse(localStorage.getItem(MEMBER_KEY) || 'null');
      return !!(m && m.status === 'active');
    } catch (e) { return false; }
  }

  /* ---------- 렌더 도우미 ---------- */
  function sunOf(r) { return A.SIGNS[r.sun]; }
  function moonOf(r) { return A.SIGNS[r.moon]; }
  function ascOf(r) { return r.asc === null || r.asc === undefined ? null : A.SIGNS[r.asc]; }
  function luckyDay(n) { return WEEKDAYS[(n + 2) % 7]; }

  function dominantElement(el) {
    var order = ['fire', 'earth', 'air', 'water'];
    var best = order[0];
    order.forEach(function (k) { if (el[k] > el[best]) best = k; });
    return best;
  }
  function scarceElement(el) {
    var missing = Object.keys(ELEMENT_KO).filter(function (k) { return el[k] === 0; });
    if (missing.length === 0 || missing.length >= 3) return null;
    var fill = {
      fire: '하고 싶은 일을 오늘 하나 시작해 볼 때',
      earth: '할 일을 종이에 적고 날짜를 넣을 때',
      air: '생각을 누군가에게 말로 설명할 때',
      water: '하루에 한 번 내 기분을 글로 적을 때'
    };
    var names = missing.map(function (k) { return ELEMENT_KO[k]; }).join('·');
    var body = missing.map(function (k) { return ELEMENT_KO[k] + '은 ' + fill[k] + ' 채워집니다.'; }).join(' ');
    return '조금 아쉬운 원소는 ' + names + '이에요. ' + body;
  }

  var WORK_ASC = {
    fire: '사람들 앞에서는 결단이 빠른 사람으로 보입니다. 일을 맡길 때 방향을 정하는 자리, 새로운 일을 여는 자리가 잘 어울리고, 반대로 반복되는 마감 업무만 이어지면 인상과 실제가 함께 지칩니다.',
    earth: '사람들 앞에서는 믿음직한 사람으로 보입니다. 오래 관리해야 하는 일, 정확성이 필요한 일에서 신뢰를 얻고, 급하게 방향을 바꾸는 자리에서는 설명이 먼저 필요합니다.',
    air: '사람들 앞에서는 말이 잘 통하는 사람으로 보입니다. 기획, 제안, 연결, 설명이 필요한 자리에서 강하고, 조용히 혼자 처리하는 일만 길어지면 의욕이 빨리 빠집니다.',
    water: '사람들 앞에서는 부드럽고 신경을 잘 쓰는 사람으로 보입니다. 사람을 돌보는 일, 분위기를 만드는 일에서 강하고, 경쟁이 지나친 자리에서는 회복 시간이 더 필요합니다.'
  };

  /* ---------- 왼쪽 별 카드 ---------- */
  function renderChart(r) {
    var sun = sunOf(r), moon = moonOf(r), asc = ascOf(r);
    var el = r.elements, mo = r.modalities;

    var bars = ['fire', 'earth', 'air', 'water'].map(function (k) {
      var v = el[k];
      var pct = Math.round((v / 3) * 100);
      return '<div class="mb"><span>' + ELEMENT_KO[k] + '</span>' +
        '<span class="track"><i class="fill" style="width:' + (v ? Math.max(pct, 12) : 0) + '%"></i></span>' +
        '<span class="num">' + v + '</span></div>';
    }).join('');

    var modeTags = ['cardinal', 'fixed', 'mutable']
      .filter(function (k) { return mo[k] > 0; })
      .map(function (k) { return '<span class="tag">' + MODE_KO[k] + ' ' + mo[k] + '</span>'; })
      .join('');

    return '<div class="cc-title">Three signs</div>' +
      '<div class="sign-line"><div class="sl-l">태양 · 지금의 나</div>' +
      '<div class="sl-v">' + sun.glyph + ' ' + sun.ko + '<em>' + sun.en + '</em></div></div>' +
      '<div class="sign-line"><div class="sl-l">달 · 마음의 결</div>' +
      '<div class="sl-v">' + moon.glyph + ' ' + moon.ko + '<em>' + moon.en + '</em></div></div>' +
      '<div class="sign-line"><div class="sl-l">상승 · 사람들 앞에서의 나</div>' +
      (asc ? '<div class="sl-v">' + asc.glyph + ' ' + asc.ko + '<em>' + asc.en + '</em></div>'
        : '<div class="sl-v" style="font-size:15px;color:rgba(247,234,210,.6)">시각을 몰라 계산하지 않았어요</div>') +
      '</div>' +
      '<div class="sign-line"><div class="sl-l">생애 숫자 · 띠</div>' +
      '<div class="sl-v">' + r.lifePath + '<em style="margin-left:8px;">' + (S.LIFEPATH[r.lifePath] ? S.LIFEPATH[r.lifePath].title : '') + '</em></div>' +
      '<div class="sl-l" style="margin-top:2px;">' + r.date.y + '년 ' + r.animal + '띠</div></div>' +
      '<div class="mini-bars">' + bars + '</div>' +
      '<div class="tag-row" style="margin-top:14px;">' + modeTags + '</div>' +
      '<p class="tiny" style="margin-top:12px;">세 별자리로 계산한 원소와 양식(시작·유지·전환)의 균형입니다.</p>';
  }

  /* ---------- 처방 카드 ---------- */
  function renderRx(r) {
    var rx = D.prescription(r, todayStr());
    var sun = sunOf(r);

    function item(no, kicker, title, body) {
      return '<div class="rx-item"><div class="ri-ico">' + no + '</div><div>' +
        '<h5>' + kicker + '</h5>' +
        (title ? '<div class="ri-t">' + title + '</div>' : '') +
        body + '</div></div>';
    }

    var body = '';
    body += item('1', '오늘의 한 가지',
      rx.today.t,
      '<p>' + rx.today.d + '</p>');
    body += item('2', '이번 주 집중',
      rx.week.t,
      '<p>' + rx.week.d + '</p><div class="rx-sub"><div class="rs"><b>미룰 것</b> · ' + rx.weekRest.t + '. ' + rx.weekRest.d + '</div></div>');
    body += item('3', '피할 말 · 바꿀 말',
      rx.word.bad,
      '<p>' + rx.word.why + '</p>' +
      '<div class="rx-sub"><div class="rs"><b>이렇게 바꿔 보세요</b> · ' + rx.word.better + '</div></div>');
    body += item('4', '계약 · 소비에서 조심할 것',
      rx.money.t,
      '<div class="rx-sub"><div class="rs rx-warn">' + rx.money.d + '</div></div>');
    body += item('5', '좋은 시간대', null, '<p>' + rx.time + '</p>');
    body += item('6', '생활 루틴', null,
      '<div class="rx-sub">' + rx.routine.map(function (s) { return '<div class="rs">' + s + '</div>'; }).join('') + '</div>');
    body += item('7', '오늘 건넬 한마디', null, '<div class="rx-phrase">' + rx.phrase + '</div>');

    return '<div class="rx gold-frame">' +
      '<div class="rx-head corners">' +
      '<div class="starfield" data-stars="24" data-stars-seed="rx-' + r.sun + '-' + todayStr() + '"></div>' +
      '<div class="rx-k">Prescription</div>' +
      '<h4>' + sun.ko + '의 오늘 처방</h4>' +
      '<p>' + todayStr().replace(/-/g, '.') + ' 기준 · 하루 단위로 다시 계산됩니다.</p>' +
      '</div>' +
      '<div class="rx-body">' + body + '</div>' +
      '<p class="rx-note">처방은 재미와 자기 이해를 위한 안내입니다. 계약·투자·진료처럼 되돌리기 어려운 결정은 전문가의 확인을 함께 두세요.</p>' +
      '</div>';
  }

  /* ---------- 본문 ---------- */
  function renderMain(r, name) {
    var sun = sunOf(r), moon = moonOf(r), asc = ascOf(r);
    var sunC = S.SUN[r.sun];
    var pair = D.PAIR[[sun.el, moon.el].sort(function (x, y) {
      var o = ['fire', 'earth', 'air', 'water'];
      return o.indexOf(x) - o.indexOf(y);
    }).join('-')] || D.PAIR['fire-fire'];
    var sunMoon = (D.SUN_MOON[r.sun] || {})[moon.el] || '';
    var modePair = D.MODE_PAIR[sun.mode + '-' + moon.mode] || '';
    var rx = D.prescription(r, todayStr());
    var elKey = dominantElement(r.elements);
    var elC = S.ELEMENT[elKey];
    var lp = S.LIFEPATH[r.lifePath] || S.LIFEPATH[1];
    var scarcity = scarceElement(r.elements);

    var strengths = sunC.strengths.map(function (s) { return '<span class="tag">' + s + '</span>'; }).join('');
    var cautions = sunC.cautions.map(function (s) { return '<li>' + s + '</li>'; }).join('');

    var html = '';

    /* 요약 */
    html += '<div class="sum-band gold-frame">' +
      '<div class="sb-k">한 줄 요약</div>' +
      '<p class="sb-line">' + pair.title + '. ' + clip(pair.need, 1) + '</p>' +
      '<div class="sb-3">' +
      '<div><b>타고난 힘</b><span>' + sunC.keyword + '</span></div>' +
      '<div><b>지금 필요한 것</b><span>' + clip(pair.bridge, 1) + '</span></div>' +
      '<div><b>오늘의 한 가지</b><span>' + rx.today.t + '</span></div>' +
      '</div></div>';

    /* 01 지금의 나 */
    html += '<section><div class="sec-title"><span class="n">01</span><h3>지금의 나</h3>' +
      '<span class="tag">' + sun.ko + ' · ' + sunC.keyword + '</span></div>' +
      '<div class="pull">' + sunC.line + '</div>' +
      '<p>' + sunC.portrait[0] + '</p>' +
      '<p>' + sunC.portrait[1] + '</p>' +
      '<div class="tag-row">' + strengths + '</div>' +
      '</section>';

    /* 02 겉과 속 */
    html += '<section><div class="sec-title"><span class="n">02</span><h3>겉과 속, 태양과 달</h3>' +
      '<span class="tag">' + pair.title + '</span></div>' +
      '<p>' + pair.front + '</p>' +
      '<p>' + pair.need + '</p>' +
      '<div class="pair">' +
      '<div class="mini-card"><h4>부딪히는 지점</h4><p>' + pair.rub + '</p></div>' +
      '<div class="mini-card"><h4>이어 주는 방법</h4><p>' + pair.bridge + '</p></div>' +
      '</div>' +
      '<p style="margin-top:18px;">' + sunMoon + '</p>' +
      '</section>';

    /* 03 세 별의 교차 */
    html += '<section><div class="sec-title"><span class="n">03</span><h3>세 별의 교차</h3>' +
      '<span class="tag">태양 · 달 · 상승</span></div>' +
      '<p>세 별이 같은 방향을 보면 힘이 세지고, 서로 다른 곳을 보면 같은 사람이 스스로 피곤해집니다. 아래 세 줄이 이 사람의 기본값입니다.</p>' +
      '<div class="three-col">' +
      '<div class="mini-card"><h4>태양 · 움직이는 방식</h4><p>' + sun.ko + ', ' + sunC.keyword + '. ' + clip(sunC.portrait[0].split('. ').slice(1).join('. '), 1) + '</p></div>' +
      '<div class="mini-card"><h4>달 · 속으로 원하는 것</h4><p>' + moon.ko + ', ' + clip(S.MOON[r.moon], 1) + '</p></div>' +
      '<div class="mini-card"><h4>상승 · 사람들 앞의 나</h4><p>' + (asc ? asc.ko + ', ' + clip(S.ASC[r.asc], 1) : '시각을 몰라 비어 있습니다. 시각을 알게 되면 다시 넣어 주세요.') + '</p></div>' +
      '</div>' +
      '<p style="margin-top:18px;">' + modePair + '</p>' +
      (asc ? '<p>' + D.ASC_EL[asc.el] + '</p>' : '<p>출생 시각을 몰라 상승 별자리는 계산하지 않았습니다. 태양과 달만으로도 충분히 정확하지만, 시각을 넣으면 사람들 앞에서의 나와 혼자일 때의 나 사이의 간격까지 읽을 수 있습니다.</p>') +
      '<p class="small">원소의 균형은 ' + elC.line + '입니다. ' + (scarcity || '') + '</p>' +
      '</section>';

    /* 04 일과 돈 */
    html += '<section><div class="sec-title"><span class="n">04</span><h3>일과 돈</h3></div>' +
      '<div class="pair">' +
      '<div class="mini-card"><h4>일하는 방식</h4><p>' + sunC.work + '</p></div>' +
      '<div class="mini-card"><h4>돈을 다루는 방식</h4><p>' + sunC.money + '</p></div>' +
      '</div>' +
      '<p style="margin-top:18px;">' + WORK_ASC[asc ? asc.el : sun.el] + '</p>' +
      '<div class="pair" style="margin-top:18px;">' +
      '<div class="mini-card"><h4>이번 주에 집중할 것</h4><p>' + rx.week.t + '. ' + rx.week.d + '</p></div>' +
      '<div class="mini-card"><h4>돈에서 조심할 것</h4><p>' + rx.money.t + '. ' + rx.money.d + '</p></div>' +
      '</div>' +
      '</section>';

    /* 05 사랑과 관계 */
    html += '<section><div class="sec-title"><span class="n">05</span><h3>사랑과 관계</h3></div>' +
      '<p>' + sunC.love + '</p>' +
      '<div class="mini-card" style="margin-top:6px;"><h4>마음이 움직이는 방식</h4>' +
      '<p>' + S.MOON[r.moon] + '</p></div>' +
      (asc ? '<div class="mini-card" style="margin-top:12px;"><h4>처음 만난 사람이 보는 나</h4><p>' + S.ASC[r.asc] + '</p></div>' : '') +
      '<p style="margin-top:18px;">' + pair.rub + '</p>' +
      '<div class="mini-card" style="margin-top:6px;"><h4>이번 주에 바꿀 한마디</h4><p>' + rx.word.better + '</p></div>' +
      '</section>';

    /* 06 몸과 생활 리듬 */
    html += '<section><div class="sec-title"><span class="n">06</span><h3>몸과 생활 리듬</h3></div>' +
      '<p>' + sunC.rhythm + '</p>' +
      '<p class="small">' + S.MODALITY[sun.mode].name + '의 양식. ' + S.MODALITY[sun.mode].text + '</p>' +
      '<div class="rx-sub" style="margin-top:14px;">' + rx.routine.map(function (s) { return '<div class="rs">' + s + '</div>'; }).join('') + '</div>' +
      '<p class="small" style="margin-top:14px;">' + rx.moonNote + '</p>' +
      '</section>';

    /* 07 원소·숫자·띠 */
    html += '<section><div class="sec-title"><span class="n">07</span><h3>원소와 숫자</h3>' +
      '<span class="tag">' + elC.line + '</span></div>' +
      '<p>' + elC.text + '</p>' +
      (scarcity ? '<p class="small">' + scarcity + '</p>' : '') +
      '<div class="lucky-grid" style="margin-top:6px;">' +
      '<div class="lucky"><div class="lk">행운의 색</div><div class="lv">' + sunC.lucky.color + '</div></div>' +
      '<div class="lucky"><div class="lk">행운의 숫자</div><div class="lv">' + sunC.lucky.number + '</div></div>' +
      '<div class="lucky"><div class="lk">행운의 장소</div><div class="lv">' + sunC.lucky.place + '</div></div>' +
      '<div class="lucky"><div class="lk">행운의 요일</div><div class="lv">' + luckyDay(sunC.lucky.number) + '</div></div>' +
      '</div>' +
      '<div class="mini-card" style="margin-top:16px;"><h4>생애 숫자 ' + r.lifePath + ' · ' + lp.title + '</h4><p>' + lp.text + '</p></div>' +
      '<p class="small" style="margin-top:12px;">' + r.date.y + '년 ' + r.animal + '띠 · ' + (S.ANIMAL[r.animal] || '') + '</p>' +
      '</section>';

    /* 08 처방 */
    html += '<section><div class="sec-title"><span class="n">08</span><h3>오늘과 이번 주의 처방</h3>' +
      '<span class="tag">행동 처방</span></div>' +
      '<p>해석만으로는 달라지지 않습니다. 아래 일곱 가지는 오늘과 이번 주에 실제로 할 수 있는 크기로 잘라 둔 것입니다. 전부 하지 말고, 마음에 걸리는 것 하나만 해 보세요.</p>' +
      renderRx(r) +
      '</section>';

    /* 09 상담 */
    html += '<section><div class="sec-title"><span class="n">09</span><h3>고민별 맞춤 상담</h3>' +
      '<span class="tag">상담</span></div>' +
      '<p>같은 별이라도 지금 고민이 무엇인지에 따라 답이 달라집니다. 주제를 고르고, 시간이 된다면 지금 마음에 걸리는 일을 한두 줄 적어 보세요. 별자리 조합에 맞춰 지금 할 것과 하지 말 것, 30일 계획까지 정리해 드립니다.</p>' +
      '<div class="counsel" id="counsel"></div>' +
      '</section>';

    /* 10 올해의 흐름 (1회 결제 후 열람) */
    var yearText = '<p>2026년, 목성은 ' + A.SIGNS[r.jupiter].ko + '에, 토성은 ' + A.SIGNS[r.saturn].ko + '에 머뭅니다. ' +
      '당신의 태양 별자리 기준으로 목성은 ' + r.jupiterHouse + '번째 자리, 토성은 ' + r.saturnHouse + '번째 자리예요.</p>' +
      '<p><b>넓어지는 곳</b> · ' + S.JUPITER[r.jupiterHouse] + '</p>' +
      '<p><b>단단해지는 곳</b> · ' + S.SATURN[r.saturnHouse] + '</p>';

    var deepMoon = '<p>' + moon.ko + '의 달은 ' + S.MOON[r.moon] + '</p>' +
      '<p>이 조합에 태양의 ' + sun.ko + ' 성향이 더해지면, 기분이 상했을 때 겉으로는 ' +
      (sun.el === 'water' ? '조용히 가라앉는 쪽으로' : sun.el === 'fire' ? '바로 말로 나가는 쪽으로' : sun.el === 'air' ? '말로 정리하는 쪽으로' : '혼자 정리하는 쪽으로') +
      ' 나타납니다. 상대가 알아차리기 어려운 방식이라는 점을 기억해 두면 관계가 한결 수월해져요.</p>';

    html += '<section><div class="sec-title"><span class="n">10</span><h3>올해의 흐름과 매일의 편지</h3>' +
      '<span class="tag">' + (isMember() ? '열람 중' : '1회 결제 후 열람') + '</span></div>';

    var inner = '<h4 style="font-family:var(--sans);font-size:17px;color:var(--navy);margin:0 0 10px;">올해의 흐름</h4>' + yearText +
      '<h4 style="font-family:var(--sans);font-size:17px;color:var(--navy);margin:26px 0 10px;">달이 보내는 신호</h4>' + deepMoon +
      '<h4 style="font-family:var(--sans);font-size:17px;color:var(--navy);margin:26px 0 10px;">매일 열어 보는 것</h4>' +
      '<p>오늘의 운세 다섯 가지 점수, 행운의 시간과 피할 시간, 오늘의 작은 미션, 그리고 한 주를 정리하는 편지까지 담았습니다. 보고 싶은 날 언제든 열어 보세요.</p>' +
      '<p style="margin-top:14px;"><a class="btn ghost" href="today.html" style="padding:12px 22px;font-size:15.5px;">오늘의 운세 열기</a></p>';

    if (isMember()) {
      html += '<div>' + inner + '</div></section>';
    } else {
      html += '<div class="locked"><div class="locked-body">' + inner + '</div>' +
        '<div class="lock-card">' +
        '<div class="lk-k">One-time Payment</div>' +
        '<h4>여기서부터는 전체 리포트입니다</h4>' +
        '<p>올해의 흐름과 오늘의 운세, 궁합과 맞춤 상담까지 6,900원 1회 결제로 모두 열립니다. 자동결제는 없습니다.</p>' +
        '<button class="btn gold block" type="button" data-open-checkout>6,900원 결제하고 열기</button>' +
        '</div></div>';
    }
    html += '</section>';

    return html;
  }

  /* ---------- 화면 ---------- */
  function paint(r, profile) {
    var sun = sunOf(r);
    var name = (profile.name || '').trim();
    var who = (name ? esc(name) + ' 님' : '나') + '의 <span>세 개의 별</span>';
    var stamp = r.date.y + '.' + pad(r.date.m) + '.' + pad(r.date.d) +
      (r.timeUnknown ? ' · 시각 모름' : ' · ' + pad(r.time.h) + ':' + pad(r.time.mi)) +
      '<br>' + esc(r.place.name) + ' 기준 · 태양 ' + sun.ko + ' · 심층 리포트';

    var reportEl = $('#report');
    if (!reportEl) return;
    $('#report-who').innerHTML = who;
    $('#report-stamp').innerHTML = stamp;
    $('#chart-card').innerHTML = renderChart(r);
    $('#report-main').innerHTML = renderMain(r, name);

    var counsel = $('#counsel');
    if (counsel && window.ByeoldamCounsel) window.ByeoldamCounsel.mount(counsel, r);

    if (window.ByeoldamStars) window.ByeoldamStars('report');
    reportEl.classList.remove('is-empty');
    bindCheckoutButtons(reportEl);
    lastState = { r: r, profile: profile };
  }

  /* ---------- 폼 ---------- */
  function bindForm() {
    var form = $('#birth-form');
    if (!form) return;
    var unknown = $('#f-unknown');
    var timeInput = $('#f-time');

    if (unknown) {
      unknown.addEventListener('change', function () {
        timeInput.disabled = unknown.checked;
        if (unknown.checked) timeInput.value = '';
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var date = $('#f-date').value;
      var agree = $('#f-agree').checked;
      if (!date) { toast('생년월일을 먼저 넣어 주세요.'); $('#f-date').focus(); return; }
      if (!agree) { toast('리포트 저장을 위한 동의가 필요해요.'); return; }

      var profile = {
        name: $('#f-name').value.trim(),
        date: date,
        time: timeInput.disabled ? '' : timeInput.value,
        timeUnknown: timeInput.disabled || !timeInput.value,
        place: $('#f-place').value
      };

      var r = A.compute(profile);
      if (!r) { toast('날짜를 다시 확인해 주세요.'); return; }

      var year = r.date.y;
      if (year < 1930 || year > 2026) { toast('1930년부터 2026년 사이 생년월일을 넣어 주세요.'); return; }

      saveProfile(profile);
      paint(r, profile);

      var top = $('#report').getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top: top, behavior: 'smooth' });
      if (window.ByeoldamTrack) window.ByeoldamTrack('report_view');
    });
  }

  /* ---------- 토스트 ---------- */
  var toastTimer;
  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('on'); }, 2600);
  }
  window.ByeoldamToast = toast;

  function bindCheckoutButtons(root) {
    $$('[data-open-checkout]', root || document).forEach(function (b) {
      if (b.dataset.bound) return;
      b.dataset.bound = '1';
      b.addEventListener('click', function () {
        if (window.ByeoldamCheckout) window.ByeoldamCheckout.open();
      });
    });
  }

  /* ---------- 시작 ---------- */
  function init() {
    bindForm();
    bindCheckoutButtons(document);

    var saved = loadProfile();
    if (saved && saved.date) {
      var r = A.compute(saved);
      if (r) {
        $('#f-name').value = saved.name || '';
        $('#f-date').value = saved.date;
        if (saved.time) { $('#f-time').value = saved.time; }
        if (saved.timeUnknown) { $('#f-unknown').checked = true; $('#f-time').disabled = true; }
        $('#f-place').value = saved.place || 'seoul';
        if (!$('#f-agree').checked) $('#f-agree').checked = true;
        paint(r, saved);
      }
    }

    if (location.hash === '#report' && !$('#report').classList.contains('is-empty')) {
      var top = $('#report').getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top: top });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.ByeoldamOnSubscribe = function () {
    if (lastState) paint(lastState.r, lastState.profile);
  };

  window.ByeoldamReport = { toast: toast, dominantElement: dominantElement };
})();
