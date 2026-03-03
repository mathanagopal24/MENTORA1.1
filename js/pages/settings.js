/**
 * MENTORA — Settings (sync theme toggle)
 */

(function () {
  'use strict';

  var themeToggleSettings = document.getElementById('theme-toggle-settings');
  if (themeToggleSettings) {
    themeToggleSettings.addEventListener('click', function () {
      if (window.mentoraToggleDarkMode) {
        window.mentoraToggleDarkMode();
      }
    });
  }
})();
