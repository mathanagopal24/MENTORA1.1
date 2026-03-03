/**
 * MENTORA — Playground (run code, output to console)
 */

(function () {
  'use strict';

  var editor = document.getElementById('playground-editor');
  var output = document.getElementById('console-output');
  var runBtn = document.getElementById('run-btn');
  var langSelect = document.getElementById('lang-select');

  if (!runBtn || !editor || !output) return;

  runBtn.addEventListener('click', function () {
    var code = editor.value;
    var lang = (langSelect && langSelect.value) || 'javascript';

    if (lang !== 'javascript') {
      output.textContent = 'Only JavaScript is executable in this demo. Select JavaScript to run.';
      return;
    }

    runBtn.disabled = true;
    output.textContent = 'Running...\n';

    try {
      var log = [];
      var originalLog = console.log;
      console.log = function () {
        log.push(Array.prototype.slice.call(arguments).map(String).join(' '));
      };
      var fn = new Function(code);
      fn();
      console.log = originalLog;
      output.textContent = log.length ? log.join('\n') : 'No output.';
    } catch (err) {
      output.textContent = 'Error: ' + err.message;
    }

    runBtn.disabled = false;
  });
})();
