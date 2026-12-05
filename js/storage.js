/* localStorage persistence + export/import. No backend.
   progress = { version, topics: {id: {doneAt, note}}, milestones: {num: date}, quizzes: {key: {best, last, attempts, passedAt}} } */
window.TrackerStore = (function () {
  'use strict';

  var KEY = 'ai-roadmap-tracker:v1';
  var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  function blank() {
    return { version: 2, topics: {}, milestones: {}, quizzes: {}, reminders: {} };
  }

  function normReminders(r) {
    if (!r || typeof r !== 'object') return null;
    var out = {};
    if (typeof r.enabled === 'boolean') out.enabled = r.enabled;
    if (typeof r.morning === 'string' && /^\d{2}:\d{2}$/.test(r.morning)) out.morning = r.morning;
    if (typeof r.night === 'string' && /^\d{2}:\d{2}$/.test(r.night)) out.night = r.night;
    return Object.keys(out).length ? out : null;
  }

  function normQuiz(r) {
    if (!r || typeof r !== 'object') return null;
    var out = {};
    var best = Number(r.best), last = Number(r.last), attempts = Number(r.attempts);
    if (best >= 0 && best <= 100) out.best = Math.round(best);
    if (last >= 0 && last <= 100) out.last = Math.round(last);
    if (attempts >= 1) out.attempts = Math.round(attempts);
    if (typeof r.passedAt === 'string' && DATE_RE.test(r.passedAt)) out.passedAt = r.passedAt;
    return Object.keys(out).length ? out : null;
  }

  function normalize(data) {
    var out = blank();
    if (!data || typeof data !== 'object') return out;
    var topics = data.topics, milestones = data.milestones, quizzes = data.quizzes, k;
    if (topics && typeof topics === 'object') {
      for (k in topics) {
        var r = topics[k];
        if (!r || typeof r !== 'object') continue;
        var rec = {};
        if (typeof r.doneAt === 'string' && DATE_RE.test(r.doneAt)) rec.doneAt = r.doneAt;
        if (typeof r.note === 'string' && r.note.trim()) rec.note = r.note.trim();
        if (rec.doneAt || rec.note) out.topics[k] = rec;
      }
    }
    if (milestones && typeof milestones === 'object') {
      for (k in milestones) {
        var d = milestones[k];
        if (typeof d === 'string' && DATE_RE.test(d)) out.milestones[k] = d;
      }
    }
    if (quizzes && typeof quizzes === 'object') {
      for (k in quizzes) {
        var q = normQuiz(quizzes[k]);
        if (q) out.quizzes[k] = q;
      }
    }
    var reminders = normReminders(data.reminders);
    if (reminders) out.reminders = reminders;
    return out;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      return normalize(JSON.parse(raw));
    } catch (err) {
      return blank();
    }
  }

  function save(p) {
    try {
      localStorage.setItem(KEY, JSON.stringify(p));
    } catch (err) { /* storage full or blocked — app still works in-memory */ }
  }

  function parseImport(text) {
    try {
      var data = JSON.parse(text);
      if (!data || typeof data !== 'object') return null;
      var out = normalize(data);
      var n = Object.keys(out.topics).length + Object.keys(out.milestones).length +
        Object.keys(out.quizzes).length + (out.reminders ? 1 : 0);
      return n ? out : null;
    } catch (err) {
      return null;
    }
  }

  function exportJSON(p) {
    var blob = new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var d = new Date();
    var pad = function (x) { return (x < 10 ? '0' : '') + x; };
    a.href = url;
    a.download = 'ai-roadmap-progress-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
  }

  return { KEY: KEY, blank: blank, load: load, save: save, parseImport: parseImport, exportJSON: exportJSON };
})();
