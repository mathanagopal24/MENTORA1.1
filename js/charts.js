/**
 * MENTORA — Animated charts (SVG line draw, progress rings)
 */

(function () {
  'use strict';

  function animateChartLines() {
    document.querySelectorAll('.chart-line').forEach(function (path) {
      var len = path.getTotalLength ? path.getTotalLength() : 1000;
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      path.style.animation = 'draw-line 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards';
    });
  }

  function initProgressRings() {
    document.querySelectorAll('[data-progress-ring]').forEach(function (el) {
      var percent = parseInt(el.getAttribute('data-progress-ring'), 10) || 0;
      var circle = el.querySelector('.progress-ring-circle');
      if (!circle) return;
      var r = circle.getAttribute('r') || 40;
      var circumference = 2 * Math.PI * r;
      var offset = circumference - (percent / 100) * circumference;
      circle.style.strokeDasharray = circumference;
      circle.style.strokeDashoffset = offset;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      animateChartLines();
      initProgressRings();
    });
  } else {
    animateChartLines();
    initProgressRings();
  }
})();
