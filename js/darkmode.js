/**
 * MENTORA — Dark mode with smooth animated switch
 */

(function () {
  'use strict';

  var STORAGE_KEY = 'mentora-theme';

  function getStoredTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {}
  }

  function applyTheme(isDark) {
    var html = document.documentElement;
    if (isDark) {
      html.setAttribute('data-theme', 'dark');
    } else {
      html.removeAttribute('data-theme');
    }
  }

  function init() {
    var stored = getStoredTheme();
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored === 'dark' || (!stored && prefersDark);
    applyTheme(isDark);
    updateToggleLabels();
    syncToggles();
  }

  function updateToggleLabels() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.theme-toggle-label').forEach(function (el) {
      el.textContent = isDark ? 'Light' : 'Dark';
    });
  }

  function syncToggles() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.toggle#theme-toggle, .toggle#theme-toggle-settings').forEach(function (el) {
      if (isDark) el.classList.add('active');
      else el.classList.remove('active');
    });
  }

  function toggle() {
    var html = document.documentElement;
    var isDark = html.getAttribute('data-theme') === 'dark';
    isDark = !isDark;
    applyTheme(isDark);
    setStoredTheme(isDark ? 'dark' : 'light');
    updateToggleLabels();
    syncToggles();
  }

  window.mentoraToggleDarkMode = toggle;
  window.mentoraApplyTheme = applyTheme;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
