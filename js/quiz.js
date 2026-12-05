/* Quiz engine — full-screen, one question at a time, instant feedback.
   Question data lives in js/questions/step-XX.js under window.QUESTIONS keyed by topic id
   ("s1-1-3") or step exit test ("exit-1"). Question shape:
   { q: text, t: "t"|"p", c: optional code, o: [options], a: correctIndex, e: explanation } */
window.Quiz = (function () {
  'use strict';

  var PASS_MARK = 80;
  var session = null;
  var KEYS = 'ABCD';

  function $(sel) { return document.querySelector(sel); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function buildQuestions(key) {
    var bank = window.QUESTIONS || {};
    var src = bank[key];
    if (!src || !src.length) return null;
    return shuffle(src.map(function (item) {
      var order = shuffle(item.o.map(function (_, i) { return i; }));
      return {
        q: item.q,
        t: item.t || 't',
        c: item.c || null,
        options: order.map(function (oi) { return item.o[oi]; }),
        answer: order.indexOf(item.a),
        e: item.e || ''
      };
    }));
  }

  function hasTest(key) {
    var bank = window.QUESTIONS || {};
    return !!(bank[key] && bank[key].length);
  }

  /* meta: { title, ctx, onResult(key, pct, passed), onDone() } */
  function start(key, meta) {
    var qs = buildQuestions(key);
    if (!qs) return false;
    closeSheetIfOpen();
    session = {
      key: key, meta: meta, questions: qs,
      idx: 0, picked: null, correct: 0, answers: []
    };
    $('#quizWrap').hidden = false;
    document.body.style.overflow = 'hidden';
    renderQuestion();
    return true;
  }

  function closeSheetIfOpen() {
    var sheet = $('#sheetWrap');
    if (sheet && !sheet.hidden) {
      sheet.hidden = true;
      document.body.dispatchEvent(new CustomEvent('quiz:closed-sheet'));
    }
  }

  function renderQuestion() {
    var s = session;
    var q = s.questions[s.idx];
    var len = s.questions.length;
    var picked = s.picked !== null;
    var html =
      '<div class="quiz-top">' +
        '<div class="quiz-head">' +
          '<span class="quiz-ctx mono">' + esc(s.meta.ctx) + '</span>' +
          '<button class="icon-btn" data-action="quizQuit" aria-label="Quit test">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="quiz-title">' + esc(s.meta.title) + '</div>' +
        '<div class="quiz-prog"><div class="bar"><i style="width:' + Math.round(s.idx / len * 100) + '%"></i></div>' +
        '<span class="mono quiz-count">' + (s.idx + 1) + ' / ' + len + '</span></div>' +
      '</div>' +
      '<div class="quiz-body">' +
        '<span class="qtype mono">' + (q.t === 'p' ? 'practical' : 'theory') + '</span>' +
        '<div class="quiz-q">' + esc(q.q) + '</div>' +
        (q.c ? '<pre class="quiz-code mono">' + esc(q.c) + '</pre>' : '') +
        '<div class="quiz-opts">' +
        q.options.map(function (o, i) {
          var cls = 'quiz-opt';
          if (picked) {
            if (i === q.answer) cls += ' correct';
            else if (i === s.picked) cls += ' wrong';
            else cls += ' dim';
          }
          return '<button class="' + cls + '" data-action="quizPick" data-i="' + i + '"' +
            (picked ? ' disabled' : '') + '>' +
            '<span class="opt-key mono">' + KEYS[i] + '</span>' +
            '<span class="opt-text">' + esc(o) + '</span></button>';
        }).join('') +
        '</div>';

    if (picked) {
      var ok = s.picked === q.answer;
      html += '<div class="quiz-fb ' + (ok ? 'good' : 'bad') + '">' +
        '<div class="fb-head mono">' + (ok ? '✓ Correct' : '✗ Wrong — correct answer is ' + KEYS[q.answer]) + '</div>' +
        '<p class="fb-explain">' + esc(q.e) + '</p>' +
        '<button class="btn primary" data-action="quizNext">' +
        (s.idx + 1 < len ? 'Next question' : 'See results') + '</button></div>';
    }
    html += '</div>';
    $('#quiz').innerHTML = html;
  }

  function pick(i) {
    var s = session;
    if (!s || s.picked !== null) return;
    if (i < 0 || i >= s.questions[s.idx].options.length) return;
    s.picked = i;
    s.answers.push(i);
    if (i === s.questions[s.idx].answer) s.correct++;
    renderQuestion();
  }

  function next() {
    var s = session;
    if (!s || s.picked === null) return;
    s.idx++;
    s.picked = null;
    if (s.idx < s.questions.length) renderQuestion();
    else finish();
  }

  function finish() {
    var s = session;
    var len = s.questions.length;
    var pct = Math.round(s.correct / len * 100);
    var passed = pct >= PASS_MARK;
    if (s.meta.onResult) s.meta.onResult(s.key, pct, passed);
    renderResult(pct, passed);
  }

  function renderResult(pct, passed) {
    var s = session;
    var len = s.questions.length;
    var missed = [];
    s.questions.forEach(function (q, i) {
      if (s.answers[i] !== q.answer) missed.push({ q: q, yours: s.answers[i] });
    });

    var html =
      '<div class="quiz-top"><div class="quiz-head">' +
        '<span class="quiz-ctx mono">' + esc(s.meta.ctx) + '</span>' +
        '<button class="icon-btn" data-action="quizClose" aria-label="Close">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button></div>' +
        '<div class="quiz-title">' + esc(s.meta.title) + '</div></div>' +
      '<div class="quiz-body">' +
        '<div class="quiz-result ' + (passed ? 'pass' : 'fail') + '">' +
          '<div class="result-pct mono">' + pct + '%</div>' +
          '<div class="result-word mono">' + (passed ? 'PASSED' : 'NOT PASSED') + '</div>' +
          '<div class="result-note">' + s.correct + ' of ' + len + ' correct · pass mark ' + PASS_MARK + '%' +
          (passed ? ' · 🎉' : ' — retake the test to try again') + '</div>' +
        '</div>' +
        '<div class="quiz-actions">' +
          (passed ? '' : '<button class="btn primary" data-action="quizRetake">Retake test</button>') +
          '<button class="btn" data-action="quizClose">' +
          (passed ? 'Done' : 'Back to roadmap') + '</button>' +
        '</div>';

    if (missed.length) {
      html += '<div class="quiz-review"><div class="review-label mono">Review (' + missed.length + ' missed)</div>' +
        missed.map(function (m) {
          return '<div class="review-row">' +
            '<span class="review-icon bad">✗</span>' +
            '<div class="review-body">' +
              '<div class="review-q">' + esc(m.q.q) + '</div>' +
              '<div class="review-ans mono">yours: ' + KEYS[m.yours] + ' · correct: ' + KEYS[m.q.answer] + '</div>' +
              '<div class="review-e">' + esc(m.q.e) + '</div>' +
            '</div></div>';
        }).join('') + '</div>';
    }
    html += '</div>';
    $('#quiz').innerHTML = html;
  }

  function retake() {
    var s = session;
    if (!s) return;
    start(s.key, s.meta);
  }

  function quit() {
    var s = session;
    if (!s) return;
    if (s.picked === null && s.idx === 0 && s.answers.length === 0) { close(); return; }
    if (confirm('Quit the test? This attempt will be lost.')) close();
  }

  function close() {
    var s = session;
    session = null;
    $('#quizWrap').hidden = true;
    document.body.style.overflow = '';
    if (s && s.meta.onDone) s.meta.onDone();
  }

  /* ---------- events ---------- */
  document.body.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');
    if (action === 'quizPick') pick(+el.getAttribute('data-i'));
    else if (action === 'quizNext') next();
    else if (action === 'quizRetake') retake();
    else if (action === 'quizClose') close();
    else if (action === 'quizQuit') quit();
  });

  document.addEventListener('keydown', function (e) {
    if (!session) return;
    var onResult = $('#quizResult') !== null;
    if (e.key >= '1' && e.key <= '4' && session.picked === null) {
      var opt = document.querySelectorAll('.quiz-opt:not([disabled])')[+e.key - 1];
      if (opt) { e.preventDefault(); opt.click(); }
    } else if (e.key === 'Enter' && session.picked !== null && !onResult) {
      e.preventDefault();
      next();
    }
  });

  return { start: start, hasTest: hasTest, PASS_MARK: PASS_MARK, isOpen: function () { return !!session; } };
})();
