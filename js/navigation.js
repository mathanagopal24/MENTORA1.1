/**
 * MENTORA — Navigation helpers (active state from path, etc.)
 */

(function () {
  'use strict';

  function setActiveNav() {
    var path = window.location.pathname;
    var page = path.split('/').pop() || 'index.html';
    page = page.replace('.html', '') || 'index';
    document.querySelectorAll('.sidebar-nav-item').forEach(function (item) {
      var href = item.getAttribute('href') || '';
      var itemPage = href.replace('.html', '') || 'index';
      if (itemPage === page) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setActiveNav);
  } else {
    setActiveNav();
  }
})();
