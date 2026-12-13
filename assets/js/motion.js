/* ============================================================
   별담 — 아스트롤라베 궤도 링 (모션 그래픽)
   <div class="astro" data-astro aria-hidden="true"></div> 안에
   천천히 회전하는 황금 궤도·황도 12궁 눈금을 그립니다.
   회전은 SVG 내부가 아니라 링별 SVG 상자를 transform 으로 돌려
   GPU 합성만 일어나게 했습니다(60fps 유지).
   ============================================================ */
(function () {
  'use strict';

  var ZODIAC = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  var REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function r2(n) { return Math.round(n * 100) / 100; }

  function svg(inner, cls) {
    return '<svg class="astro-ring ' + cls + '" viewBox="0 0 600 600" aria-hidden="true" focusable="false">' +
      inner + '</svg>';
  }

  function markup() {
    /* 1 — 바깥 궤도 + 눈금 */
    var r1 = svg(
      '<circle class="trace" cx="300" cy="300" r="292" stroke-width=".9"/>' +
      '<circle class="trace" cx="300" cy="300" r="283" stroke-width="9" stroke-dasharray="1.1 12.6" opacity=".42"/>' +
      '<circle class="trace" cx="300" cy="300" r="270" stroke-width=".6" opacity=".5"/>', 'r1');

    /* 2 — 황도 타원 + 안쪽 점선 + 중심 광휘 */
    var r2 = svg(
      '<defs><radialGradient id="astCore" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0" stop-color="#FFF8E2" stop-opacity=".5"/>' +
      '<stop offset=".42" stop-color="#E8C489" stop-opacity=".14"/>' +
      '<stop offset="1" stop-color="#C9A468" stop-opacity="0"/>' +
      '</radialGradient></defs>' +
      '<circle cx="300" cy="300" r="150" fill="url(#astCore)"/>' +
      '<ellipse class="trace-soft" cx="300" cy="300" rx="288" ry="186" stroke-width=".8" transform="rotate(-24 300 300)"/>' +
      '<circle class="trace-soft" cx="300" cy="300" r="250" stroke-width=".8" stroke-dasharray="4 12"/>', 'r2');

    /* 3 — 황도 12궁 */
    var glyphs = '';
    for (var i = 0; i < 12; i++) {
      var a = (-90 + i * 30) * Math.PI / 180;
      var gx = r2v(300 + Math.cos(a) * 212);
      var gy = r2v(300 + Math.sin(a) * 212);
      var nx = r2v(300 + Math.cos(a) * 238);
      var ny = r2v(300 + Math.sin(a) * 238);
      glyphs += '<text class="glyph" x="' + gx + '" y="' + gy + '" text-anchor="middle" dominant-baseline="central" ' +
        'style="font-family:Hahmlet,serif">' + ZODIAC[i] + '</text>' +
        '<circle class="node" cx="' + nx + '" cy="' + ny + '" r="1.7" opacity=".85"/>';
    }
    var r3 = svg(glyphs, 'r3');

    /* 4 — 회전하는 알리다데(집게자) */
    var r4 = svg(
      '<defs><linearGradient id="astGold" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#FFF7E0"/><stop offset=".52" stop-color="#C9A468"/><stop offset="1" stop-color="#8E6525"/>' +
      '</linearGradient></defs>' +
      '<path class="trace" d="M300 300V18" stroke-width="1" opacity=".8"/>' +
      '<circle class="node-halo" cx="300" cy="26" r="12"/>' +
      '<circle class="node" cx="300" cy="26" r="3.4"/>' +
      '<path d="M300 12l4.4 9.4-4.4 4.5-4.4-4.5z" fill="url(#astGold)" opacity=".95"/>' +
      '<path class="trace" d="M300 300l0 84" stroke-width=".7" stroke-dasharray="3 7" opacity=".5"/>', 'r4');

    /* 5 — 고정 궤도(회전하지 않음) */
    var r0 = svg(
      '<circle class="trace-soft" cx="300" cy="300" r="168" stroke-width=".8" stroke-dasharray="2 10"/>' +
      '<circle class="trace" cx="300" cy="300" r="128" stroke-width=".7" opacity=".7"/>' +
      '<circle class="trace" cx="300" cy="300" r="92" stroke-width=".7" opacity=".55"/>' +
      '<path class="trace-soft" d="M300 172v256M172 300h256M204 204l192 192M396 204L204 396" stroke-width=".55"/>' +
      '<circle class="node-halo" cx="300" cy="300" r="15"/>' +
      '<circle class="node" cx="300" cy="300" r="3.2"/>' +
      '<path class="trace" d="M300 300l0-92M300 300l65 65M300 300l-65 65" stroke-width=".6" opacity=".45"/>', 'r0');

    return '<span class="astro-glow"></span>' + r0 + r1 + r2 + r3 + r4;
  }

  function r2v(n) { return Math.round(n * 100) / 100; }

  function mount() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-astro]'), function (el) {
      if (el.dataset.astroDone === '1') return;
      el.dataset.astroDone = '1';
      el.innerHTML = markup();
      if (REDUCE) {
        Array.prototype.forEach.call(el.querySelectorAll('.astro-ring'), function (s) {
          s.style.animation = 'none';
        });
        var g = el.querySelector('.astro-glow');
        if (g) g.style.animation = 'none';
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();

  window.ByeoldamMotion = { mount: mount };
})();
