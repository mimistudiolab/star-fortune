/* ============================================================
   별담 — 고민별 맞춤 상담 화면
   테마(일·사업 / 재물·계약 / 인간관계·연애 / 마음·컨디션)를 고르고
   질문을 적으면, 별자리 조합에 맞춘 상담 리포트를 그립니다.
   ============================================================ */
window.ByeoldamCounsel = (function () {
  'use strict';

  var D = window.StarDeep;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function list(items) {
    return items.map(function (t) { return '<li>' + t + '</li>'; }).join('');
  }

  function resultHTML(r, theme, question) {
    var c = D.counsel(r, theme, question);
    var sun = r.sun === undefined ? null : window.StarAstro.SIGNS[r.sun];
    var moon = window.StarAstro.SIGNS[r.moon];
    var asc = r.asc === null || r.asc === undefined ? null : window.StarAstro.SIGNS[r.asc];
    var themeMeta = null;
    for (var i = 0; i < D.THEMES.length; i++) { if (D.THEMES[i].key === theme) themeMeta = D.THEMES[i]; }

    var html = '<div class="co-card gold-frame">' +
      '<div class="co-head corners">' +
      '<div class="starfield" data-stars="22" data-stars-seed="counsel-' + theme + '"></div>' +
      '<div class="co-k">Consultation · ' + (themeMeta ? themeMeta.label : '상담') + '</div>' +
      '<h4>' + c.block.title + '</h4>' +
      '<p>' + sun.ko + ' · ' + moon.ko + (asc ? ' · ' + asc.ko : '') + ' 조합으로 읽은 맞춤 상담입니다.</p>' +
      '</div>' +
      '<div class="co-body">';

    if (c.question) {
      html += '<div class="co-q"><b>적어 주신 고민</b><br>' + esc(c.question) + '</div>';
    }

    html += '<div class="co-block"><h5>지금의 자리</h5><p>' + c.block.read + '</p></div>';

    if (c.keyword) {
      html += '<div class="co-block"><h5>적어 주신 고민에 대하여</h5><p>' + c.keyword.text + '</p></div>';
    } else if (c.question) {
      html += '<div class="co-block"><h5>적어 주신 고민에 대하여</h5><p>' + D.DEFAULT_QUESTION + '</p></div>';
    }

    html += '<div class="co-block"><h5>왜 이런 일이 생기는가</h5>' +
      '<p>' + c.block.cause + '</p>' +
      '<p>' + (D.SUN_MOON[r.sun] || {})[moon.el] + '</p>' +
      '</div>';

    html += '<div class="co-block"><h5>지금 할 것</h5><ul class="co-list">' + list(c.block.do) + '</ul></div>';
    html += '<div class="co-block"><h5>하지 말 것</h5><ul class="co-list dont">' + list(c.block.dont) + '</ul></div>';

    html += '<div class="co-block"><h5>30일 계획</h5><ul class="co-plan">' + list(c.block.plan) + '</ul></div>';
    html += '<div class="co-block"><h5>달이 보내는 신호</h5><p>' + c.moonNote + '</p></div>';
    html += '<div class="co-close">' + c.block.close + '</div>';

    html += '<div class="co-cta"><p>같은 테마라도 달과 상승 별자리에 따라 답이 달라집니다. 다른 고민도 하나씩 물어보세요.</p>' +
      '<a class="btn ghost" href="today.html">오늘의 운세 보기</a></div>';

    html += '</div></div>';
    return html;
  }

  function mount(root, r, opts) {
    if (!root || !D || !window.StarAstro) return;
    opts = opts || {};
    var state = { theme: opts.theme || 'work', question: '' };

    root.innerHTML =
      '<div class="chips" role="tablist" aria-label="상담 주제">' +
      D.THEMES.map(function (t) {
        return '<button type="button" class="chip' + (t.key === state.theme ? ' on' : '') + '" data-theme="' + t.key + '">' +
          t.label + '<span>' + t.sub + '</span></button>';
      }).join('') +
      '</div>' +
      '<div class="counsel-form">' +
      '<label for="counsel-q">지금 고민을 한두 줄로 적어 주세요 <span class="tiny">선택</span></label>' +
      '<textarea id="counsel-q" maxlength="300" placeholder="예) 이직을 해야 할지, 지금 자리에 남아야 할지 모르겠어요."></textarea>' +
      '<div class="cf-row">' +
      '<button class="btn gold" type="button" data-counsel-go>상담 받기</button>' +
      '<span class="cf-hint">주제를 고르고 고민을 적으면, 세 별의 조합에 맞춰 처방과 계획까지 정리해 드립니다.</span>' +
      '</div></div>' +
      '<div class="counsel-out" data-counsel-out></div>';

    var out = root.querySelector('[data-counsel-out]');
    var chips = root.querySelectorAll('.chip');
    var q = root.querySelector('#counsel-q');

    function draw() {
      out.innerHTML = resultHTML(r, state.theme, state.question);
      if (window.ByeoldamStars) window.ByeoldamStars('counsel');
    }

    Array.prototype.forEach.call(chips, function (chip) {
      chip.addEventListener('click', function () {
        Array.prototype.forEach.call(chips, function (c) { c.classList.remove('on'); });
        chip.classList.add('on');
        state.theme = chip.dataset.theme;
        state.question = q ? q.value.trim() : '';
        draw();
        if (out && out.getBoundingClientRect().top > window.innerHeight) {
          out.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    var go = root.querySelector('[data-counsel-go]');
    if (go) {
      go.addEventListener('click', function () {
        state.question = q ? q.value.trim() : '';
        draw();
        if (window.ByeoldamTrack) window.ByeoldamTrack('counsel_view');
        if (out) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    draw();
  }

  return { mount: mount, resultHTML: resultHTML };
})();
