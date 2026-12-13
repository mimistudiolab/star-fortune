/* ============================================================
   별담 — 반짝이는 황금 별 채우기
   <div class="starfield" data-stars="30"> 안에 별을 심습니다.
   ============================================================ */
(function () {
  'use strict';

  function esc(s) { return String(s == null ? '' : s); }

  function paint(boxes, prefix) {
    var S = window.StarContent;
    if (!S) return;
    Array.prototype.forEach.call(boxes, function (box, i) {
      if (!box || box.dataset.starsDone === '1') return;
      box.dataset.starsDone = '1';
      var n = parseInt(box.getAttribute('data-stars'), 10) || 26;
      var seed = (box.getAttribute('data-stars-seed') || prefix || 'byeoldam') + '|' + i;
      var rnd = S.rng(S.hash(seed));
      var html = '';
      for (var k = 0; k < n; k++) {
        var x = (rnd() * 100).toFixed(2);
        var y = (rnd() * 100).toFixed(2);
        var s = (0.7 + rnd() * 1.5).toFixed(2);
        var delay = (rnd() * 6).toFixed(2);
        var dur = (2.8 + rnd() * 3.8).toFixed(2);
        var big = rnd() > 0.79;
        html += '<i class="tw' + (big ? ' spark' : '') + '" style="left:' + x + '%;top:' + y +
          '%;--s:' + s + ';animation-delay:' + delay + 's;animation-duration:' + dur + 's"></i>';
      }
      box.insertAdjacentHTML('beforeend', html);
    });
  }

  window.ByeoldamStars = function (prefix) {
    paint(document.querySelectorAll('.starfield:not([data-stars-done])'), prefix);
  };

  function boot() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { window.ByeoldamStars('byeoldam'); });
    } else {
      window.ByeoldamStars('byeoldam');
    }
  }
  boot();
})();
