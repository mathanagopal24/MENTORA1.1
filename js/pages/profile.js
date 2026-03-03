/**
 * MENTORA — Profile page (edit fields, avatar)
 */

(function () {
  'use strict';

  var editBtn = document.querySelector('.profile-edit-btn');
  var fields = document.querySelectorAll('.profile-field-value input');

  if (editBtn) {
    editBtn.addEventListener('click', function () {
      fields.forEach(function (input) {
        input.removeAttribute('readonly');
        input.focus();
      });
      editBtn.textContent = editBtn.textContent === 'Edit profile' ? 'Save' : 'Edit profile';
    });
  }

  document.querySelector('.profile-avatar-edit')?.addEventListener('click', function () {
    // Placeholder: would open file picker and upload
    alert('Avatar upload would open here.');
  });
})();
