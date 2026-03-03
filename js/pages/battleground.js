/**
 * MENTORA — Battleground (timer, mock scores)
 */

(function () {
  'use strict';

  var timerEl = document.getElementById('timer-display');
  var timerWrap = document.getElementById('battleground-timer');
  var totalSeconds = 15 * 60; // 15 min
  var interval;

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function tick() {
    totalSeconds--;
    if (timerEl) timerEl.textContent = formatTime(totalSeconds);
    if (totalSeconds <= 60 && timerWrap) timerWrap.classList.add('urgent');
    if (totalSeconds <= 0) {
      clearInterval(interval);
      if (timerEl) timerEl.textContent = '0:00';
    }
  }

  if (timerEl) {
    timerEl.textContent = formatTime(totalSeconds);
    interval = setInterval(tick, 1000);
  }
})();
