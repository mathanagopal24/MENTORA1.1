/**
 * MENTORA — Courses: category selection (Java, Python, C++) + course list + Back button
 * No video. Click category -> show courses in that category. Back -> show categories again.
 */

(function () {
  'use strict';

  var categoriesEl = document.getElementById('courses-categories');
  var detailEl = document.getElementById('courses-category-detail');
  var backBtn = document.getElementById('courses-back-btn');
  var navTitle = document.getElementById('courses-nav-title');
  var detailTitle = document.getElementById('courses-detail-title');
  var detailDesc = document.getElementById('courses-detail-desc');
  var listEl = document.getElementById('courses-list');

  var categoryMeta = {
    java:   { title: 'Java courses', desc: 'Pick a course to start learning Java.', courses: ['Java Fundamentals', 'Object-Oriented Programming in Java', 'Java Spring Boot', 'Java for Interview Prep'] },
    python: { title: 'Python courses', desc: 'From basics to data science and ML.', courses: ['Python for Beginners', 'Data Science with Python', 'Machine Learning with Python', 'Django & Flask'] },
    cpp:    { title: 'C++ courses', desc: 'Systems programming and performance.', courses: ['C++ Fundamentals', 'STL & Modern C++', 'Systems Programming in C++', 'Competitive Programming in C++'] },
    javascript: { title: 'JavaScript courses', desc: 'Frontend, Node.js, and full-stack.', courses: ['JavaScript Basics', 'React & Next.js', 'Node.js Backend', 'TypeScript'] },
    dsa:    { title: 'Data Structures & Algorithms', desc: 'Master DSA and problem solving.', courses: ['Arrays & Strings', 'Trees & Graphs', 'Dynamic Programming', 'Interview DSA'] },
    web:    { title: 'Web Development', desc: 'Full-stack and APIs.', courses: ['HTML, CSS & JS', 'REST APIs', 'Full-Stack Project', 'Web Security'] },
    database: { title: 'Database courses', desc: 'SQL, NoSQL, and design.', courses: ['SQL Fundamentals', 'Database Design', 'MongoDB & NoSQL', 'Redis & Caching'] },
    ml:     { title: 'Machine Learning', desc: 'ML and deep learning.', courses: ['ML Fundamentals', 'Deep Learning', 'NLP Basics', 'Computer Vision'] }
  };

  function showCategories() {
    if (categoriesEl) categoriesEl.hidden = false;
    if (detailEl) detailEl.hidden = true;
    if (navTitle) navTitle.textContent = 'Courses';
  }

  function showCategoryDetail(categoryId) {
    var meta = categoryMeta[categoryId];
    if (!meta || !listEl) return;
    if (categoriesEl) categoriesEl.hidden = true;
    if (detailEl) detailEl.hidden = false;
    if (navTitle) navTitle.textContent = meta.title;
    if (detailTitle) detailTitle.textContent = meta.title;
    if (detailDesc) detailDesc.textContent = meta.desc;
    listEl.innerHTML = '';
    meta.courses.forEach(function (name, i) {
      var li = document.createElement('li');
      li.className = 'courses-list-item reveal';
      li.innerHTML = '<span class="courses-list-item-icon">📖</span>' +
        '<div class="courses-list-item-content">' +
          '<span class="courses-list-item-title">' + name + '</span>' +
          '<span class="courses-list-item-meta">Course · Enroll to start</span>' +
        '</div>' +
        '<span class="courses-list-item-arrow">→</span>';
      li.style.animationDelay = (i * 0.05) + 's';
      listEl.appendChild(li);
    });
  }

  document.querySelectorAll('.course-category-card').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-category');
      if (id) showCategoryDetail(id);
    });
  });

  if (backBtn) backBtn.addEventListener('click', showCategories);
})();
