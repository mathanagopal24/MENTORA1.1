/**
 * MENTORA — Leaderboard (podium animation on load)
 */

(function () {
  'use strict';

  document.querySelectorAll('.podium-bar').forEach(function (bar, i) {
    bar.style.animationDelay = (i * 0.1) + 's';
  });
})();
