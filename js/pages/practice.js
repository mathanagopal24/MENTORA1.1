/**
 * MENTORA — Practice (filters, search)
 */

(function () {
  'use strict';

  var filterBtns = document.querySelectorAll('.practice-filter-btn');
  var searchInput = document.querySelector('.practice-search input');
  var items = document.querySelectorAll('.practice-item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      filterList();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', filterList);
  }

  function filterList() {
    var activeFilter = document.querySelector('.practice-filter-btn.active')?.textContent?.toLowerCase() || 'all';
    var query = (searchInput && searchInput.value.trim().toLowerCase()) || '';

    items.forEach(function (item) {
      var title = item.querySelector('.practice-item-title')?.textContent?.toLowerCase() || '';
      var meta = item.querySelector('.practice-item-meta')?.textContent?.toLowerCase() || '';
      var text = title + ' ' + meta;
      var matchFilter = activeFilter === 'all' || meta.indexOf(activeFilter) !== -1;
      var matchSearch = !query || text.indexOf(query) !== -1;
      item.closest('li').style.display = matchFilter && matchSearch ? '' : 'none';
    });
  }
})();
