/**
 * MENTORA — Main entry & global behavior
 */

(function () {
  'use strict';

  // Mobile sidebar (off-canvas) controller
  function initSidebar() {
    var sidebar = document.querySelector('.sidebar');
    var navbarLeft = document.querySelector('.navbar-left');
    if (!sidebar || !navbarLeft) return;

    // Scrim (created once)
    var scrim = document.querySelector('.sidebar-scrim');
    if (!scrim) {
      scrim = document.createElement('div');
      scrim.className = 'sidebar-scrim';
      document.body.appendChild(scrim);
    }

    // Toggle button (created once)
    var existingBtn = document.querySelector('[data-sidebar-toggle]');
    var toggleBtn = existingBtn;
    if (!toggleBtn) {
      toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'icon-btn nav-menu-btn';
      toggleBtn.setAttribute('aria-label', 'Open menu');
      toggleBtn.setAttribute('data-sidebar-toggle', 'true');
      toggleBtn.textContent = '☰';
      navbarLeft.insertBefore(toggleBtn, navbarLeft.firstChild);
    }

    function setOpen(open) {
      if (open) document.documentElement.setAttribute('data-sidebar-open', 'true');
      else document.documentElement.removeAttribute('data-sidebar-open');
    }

    function isOpen() {
      return document.documentElement.getAttribute('data-sidebar-open') === 'true';
    }

    toggleBtn.addEventListener('click', function () {
      setOpen(!isOpen());
    });

    scrim.addEventListener('click', function () {
      setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });

    // Close on navigation click (mobile convenience)
    document.querySelectorAll('.sidebar-nav-item').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });
  }

  // Ripple effect on buttons
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var rect = btn.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      btn.style.setProperty('--ripple-x', x + 'px');
      btn.style.setProperty('--ripple-y', y + 'px');
    });
  });

  // Sync theme toggle on settings page with main navbar toggle
  var themeToggles = document.querySelectorAll('#theme-toggle, #theme-toggle-settings');
  function syncToggleState() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeToggles.forEach(function (t) {
      if (isDark) t.classList.add('active');
      else t.classList.remove('active');
    });
  }
  themeToggles.forEach(function (t) {
    t.addEventListener('click', function () {
      window.mentoraToggleDarkMode();
      setTimeout(syncToggleState, 0);
    });
  });
  document.addEventListener('DOMContentLoaded', function () {
    syncToggleState();
    initSidebar();
  });
})();
