/* AI Roadmap Tracker — rendering + interactions. Vanilla JS, localStorage only.
   Topics are gated by tests: pass a topic's test (80%+) to unlock "learned". */
(function () {
  "use strict";

  var ROADMAP = window.ROADMAP;
  var Store = window.TrackerStore;
  var Quiz = window.Quiz;

  /* ---------- index ---------- */
  var IDX = window.buildIndex();

  /* ---------- progress ---------- */
  var progress = Store.load();
  function persist() {
    Store.save(progress);
  }
  function rec(id) {
    return progress.topics[id] || null;
  }
  function isDone(id) {
    var r = rec(id);
    return !!(r && r.doneAt);
  }
  function doneAt(id) {
    var r = rec(id);
    return r && r.doneAt ? r.doneAt : null;
  }
  function noteOf(id) {
    var r = rec(id);
    return r && r.note ? r.note : "";
  }
  function setDone(id, iso) {
    var r = progress.topics[id] || (progress.topics[id] = {});
    r.doneAt = iso || todayISO();
  }
  function clearDone(id) {
    var r = progress.topics[id];
    if (r) delete r.doneAt;
  }
  function setNote(id, text) {
    var r = progress.topics[id] || (progress.topics[id] = {});
    if (text && text.trim()) r.note = text.trim();
    else delete r.note;
  }
  function toggleTopic(id) {
    if (isDone(id)) clearDone(id);
    else setDone(id);
    persist();
    render();
    if (state.sheetId) renderSheet();
  }

  /* ---------- quiz state ---------- */
  function quizRec(key) {
    return progress.quizzes[key] || null;
  }
  function quizPassed(key) {
    var r = progress.quizzes[key];
    return !!(r && r.passedAt);
  }
  function quizBest(key) {
    var r = progress.quizzes[key];
    return r && typeof r.best === "number" ? r.best : null;
  }
  function questionCount(key) {
    return window.QUESTIONS && window.QUESTIONS[key]
      ? window.QUESTIONS[key].length
      : 0;
  }
  /* A topic can be marked learned when it has no test, its test was passed,
     or it was already learned before tests existed. */
  function gateOpen(id) {
    return !Quiz.hasTest(id) || quizPassed(id) || isDone(id);
  }
  function openQuiz(key, title, ctx) {
    var ok = Quiz.start(key, {
      title: title,
      ctx: ctx,
      onResult: function (k, pct, passed) {
        var r = progress.quizzes[k] || (progress.quizzes[k] = {});
        r.attempts = (r.attempts || 0) + 1;
        r.last = pct;
        if (r.best === undefined || pct > r.best) r.best = pct;
        if (passed && !r.passedAt) r.passedAt = todayISO();
        persist();
        if (passed && IDX.byId[k]) {
          setDone(k);
          persist();
        }
        toast(
          passed
            ? "Passed · " + pct + "%"
            : pct + "% — need " + Quiz.PASS_MARK + "% to pass",
        );
        render();
        if (state.sheetId) renderSheet();
      },
      onDone: function () {
        render();
        if (state.sheetId) renderSheet();
      },
    });
    if (ok) closeSheet();
  }

  function toggleMilestone(num) {
    if (progress.milestones[num]) delete progress.milestones[num];
    else progress.milestones[num] = todayISO();
    persist();
    render();
  }

  /* ---------- helpers ---------- */
  var MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  function pad2(n) {
    return n < 10 ? "0" + n : "" + n;
  }
  function dkey(d) {
    return (
      d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate())
    );
  }
  function todayISO() {
    return dkey(new Date());
  }
  function fmtDate(iso) {
    if (!iso) return "";
    var p = iso.split("-");
    if (p.length !== 3) return iso;
    var y = +p[0],
      m = +p[1],
      day = +p[2];
    var now = new Date();
    return (
      day +
      " " +
      MONTHS[m - 1] +
      (y !== now.getFullYear() ? " " + String(y).slice(2) : "")
    );
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  function $(sel) {
    return document.querySelector(sel);
  }

  function stepTotal(step) {
    var n = 0;
    step.sections.forEach(function (s) {
      n += s.topics.length;
    });
    return n;
  }
  function stepDone(step) {
    var n = 0;
    step.sections.forEach(function (s) {
      s.topics.forEach(function (t) {
        if (isDone(t.id)) n++;
      });
    });
    return n;
  }
  function stepTestsPassed(step) {
    var n = 0;
    step.sections.forEach(function (s) {
      s.topics.forEach(function (t) {
        if (quizPassed(t.id)) n++;
      });
    });
    return n;
  }
  function sectionDone(sec) {
    var n = 0;
    sec.topics.forEach(function (t) {
      if (isDone(t.id)) n++;
    });
    return n;
  }
  function pctOf(step) {
    var total = stepTotal(step);
    return total ? Math.round((stepDone(step) / total) * 100) : 0;
  }
  function totals() {
    var done = 0,
      milestoneDone = 0,
      milestoneTotal = 0,
      testsPassed = 0;
    IDX.steps.forEach(function (step) {
      step.sections.forEach(function (sec) {
        sec.topics.forEach(function (t) {
          if (isDone(t.id)) done++;
          if (quizPassed(t.id)) testsPassed++;
        });
      });
      if (step.milestone) {
        milestoneTotal++;
        if (progress.milestones[step.num]) milestoneDone++;
      }
    });
    var total = IDX.flat.length;
    return {
      done: done,
      total: total,
      pct: total ? Math.round((done / total) * 100) : 0,
      milestoneDone: milestoneDone,
      milestoneTotal: milestoneTotal,
      testsPassed: testsPassed,
    };
  }
  function currentStep() {
    for (var i = 0; i < IDX.steps.length; i++) {
      var s = IDX.steps[i];
      if (!s.parallel && stepDone(s) < stepTotal(s)) return s;
    }
    return null;
  }

  /* ---------- reminders (settings + sync) ---------- */
  var REMINDER_DEFAULTS = { morning: '07:00', night: '20:30' }; // 7:00 AM, 8:30 PM
  function reminders() {
    var r = progress.reminders;
    return {
      enabled: !!(r && r.enabled),
      morning: (r && r.morning) || REMINDER_DEFAULTS.morning,
      night: (r && r.night) || REMINDER_DEFAULTS.night
    };
  }
  function saveReminders(patch) {
    progress.reminders = Object.assign({}, reminders(), patch);
    persist();
  }
  function progressLine() {
    var t = totals();
    var cur = currentStep();
    return cur
      ? 'Step ' + cur.num + ' · ' + cur.title + ' — ' + stepDone(cur) + '/' + stepTotal(cur) + ' topics'
      : t.done + ' / ' + t.total + ' topics done · ' + t.pct + '% complete';
  }
  function resyncReminders() {
    return Reminders.sync(function () { return reminders(); }, function () { return progressLine(); });
  }
  function nextReminderLabel() {
    var s = reminders();
    var cands = [];
    if (s.morning) cands.push(Reminders.nextOccurrence(s.morning));
    if (s.night) cands.push(Reminders.nextOccurrence(s.night));
    if (!cands.length) return null;
    var next = new Date(Math.min.apply(null, cands.map(function (d) { return d.getTime(); })));
    var isToday = dkey(next) === dkey(new Date());
    var hm = pad2(next.getHours()) + ':' + pad2(next.getMinutes());
    return (isToday ? 'Today' : 'Tomorrow') + ' ' + Reminders.fmtTime(hm);
  }
  function catchUpNudge() {
    var s = reminders();
    if (!s.enabled) return;
    var counts = activityCounts();
    var today = dkey(new Date());
    if (counts[today]) return;
    var last = null;
    try { last = localStorage.getItem('ai-roadmap-nudge'); } catch (e) { last = null; }
    if (last === today) return;
    var now = new Date();
    var missed = [s.morning, s.night].some(function (hm) {
      if (!hm) return false;
      var next = Reminders.nextOccurrence(hm);
      return next.getDate() !== now.getDate(); // next occurrence is tomorrow → time already passed today
    });
    if (!missed) return;
    try { localStorage.setItem('ai-roadmap-nudge', today); } catch (e) { /* private mode */ }
    toast('You haven\u2019t logged anything today — keep the streak alive');
  }

  /* ---------- activity / streak ---------- */
  function activityCounts() {
    var counts = {};
    function bump(iso) {
      if (iso) counts[iso] = (counts[iso] || 0) + 1;
    }
    Object.keys(progress.topics).forEach(function (id) {
      bump(progress.topics[id].doneAt);
    });
    Object.keys(progress.milestones).forEach(function (k) {
      bump(progress.milestones[k]);
    });
    return counts;
  }
  function streakOf(counts) {
    var d = new Date();
    if (!counts[dkey(d)]) d.setDate(d.getDate() - 1); // today not logged yet — count up to yesterday
    var n = 0;
    while (counts[dkey(d)]) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  function heatmapHTML(counts) {
    var today = new Date();
    var start = new Date(today);
    start.setDate(start.getDate() - 181);
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); // back to Monday
    var cells = "";
    var d = new Date(start);
    while (d <= today) {
      var k = dkey(d);
      var c = counts[k] || 0;
      var lvl = c === 0 ? 0 : c < 3 ? 1 : c < 6 ? 2 : c < 10 ? 3 : 4;
      cells +=
        '<span class="hcell l' +
        lvl +
        '" title="' +
        k +
        " · " +
        c +
        (c === 1 ? " item" : " items") +
        '"></span>';
      d.setDate(d.getDate() + 1);
    }
    return (
      '<div class="heat">' +
      cells +
      "</div>" +
      '<div class="heat-legend mono">less ' +
      '<span class="hcell l0"></span><span class="hcell l1"></span><span class="hcell l2"></span>' +
      '<span class="hcell l3"></span><span class="hcell l4"></span> more</div>'
    );
  }

  /* ---------- state / routing ---------- */
  var state = { route: parseHash(), query: "", filter: "all", sheetId: null };

  function parseHash() {
    var m = (location.hash || "").match(/^#\/step\/(\d+)$/);
    if (m) {
      var num = +m[1];
      for (var i = 0; i < IDX.steps.length; i++) {
        if (IDX.steps[i].num === num) return { name: "step", num: num };
      }
    }
    return { name: "dashboard" };
  }

  /* ---------- shared snippets ---------- */
  var CHECK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.8l4.7 4.7L19.5 6.8"/></svg>';
  var LOCK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';

  function levelBadge(level) {
    return (
      '<span class="badge ' +
      (level === "Expert" ? "expert" : "know") +
      '">' +
      level +
      "</span>"
    );
  }
  function chipsHTML() {
    var defs = [
      ["all", "All"],
      ["learned", "Learned"],
      ["remaining", "Remaining"],
    ];
    var html = '<div class="chips">';
    defs.forEach(function (d) {
      html +=
        '<button class="chip' +
        (state.filter === d[0] ? " active" : "") +
        '" data-action="filter" data-filter="' +
        d[0] +
        '">' +
        d[1] +
        "</button>";
    });
    return html + "</div>";
  }
  function filterTopics(topics) {
    if (state.filter === "learned")
      return topics.filter(function (t) {
        return isDone(t.id);
      });
    if (state.filter === "remaining")
      return topics.filter(function (t) {
        return !isDone(t.id);
      });
    return topics;
  }
  function topicRow(t, withCtx) {
    var r = rec(t.id) || {};
    var done = !!r.doneAt;
    var open = gateOpen(t.id);
    var passed = quizPassed(t.id);
    var best = quizBest(t.id);
    var qCount = questionCount(t.id);

    var check;
    if (open) {
      check =
        '<button class="check" data-action="toggle" data-id="' +
        t.id +
        '" aria-label="Toggle ' +
        esc(t.title) +
        '">' +
        (done ? CHECK : "") +
        "</button>";
    } else {
      check =
        '<button class="check locked" data-action="test" data-id="' +
        t.id +
        '" aria-label="Take test for ' +
        esc(t.title) +
        '" title="Pass the test to mark this learned">' +
        LOCK +
        "</button>";
    }

    var side = "";
    if (!open && qCount) {
      side +=
        '<button class="test-btn" data-action="test" data-id="' +
        t.id +
        '" title="Take the test">' +
        '<span class="mono">Test</span><span class="mono tq">' +
        qCount +
        " Q</span></button>";
    } else if (passed) {
      side +=
        '<button class="score-chip mono" data-action="test" data-id="' +
        t.id +
        '" title="Best score — tap to retake">' +
        best +
        "%</button>";
    }
    if (r.note) side += '<span class="note-dot" title="Has a note">✎</span>';
    if (done)
      side += '<span class="date-chip mono">' + fmtDate(r.doneAt) + "</span>";

    return (
      '<div class="topic' +
      (done ? " done" : "") +
      (open ? "" : " gated") +
      '" data-id="' +
      t.id +
      '">' +
      check +
      '<div class="topic-body" data-action="open" data-id="' +
      t.id +
      '">' +
      '<div class="topic-title">' +
      esc(t.title) +
      "</div>" +
      (t.detail ? '<div class="topic-sub">' + esc(t.detail) + "</div>" : "") +
      (withCtx
        ? '<div class="topic-ctx mono">Step ' +
          t.stepNum +
          " · " +
          esc(t.sectionTitle) +
          "</div>"
        : "") +
      "</div>" +
      '<div class="topic-side">' +
      side +
      "</div></div>"
    );
  }
  function statCard(k, v, s) {
    return (
      '<div class="card stat"><div class="k mono">' +
      k +
      '</div><div class="v mono">' +
      v +
      '</div><div class="s">' +
      s +
      "</div></div>"
    );
  }
  function remindersCard() {
    var s = reminders();
    var diag = Reminders.diagnostics();
    var coreOk = diag.secure && diag.notifApi && diag.swApi;
    var lock = coreOk ? '' : ' disabled';
    var perm = diag.permission;
    var status;
    if (!diag.secure) {
      status = '✗ Needs HTTPS — open the deployed site in Chrome (not http or a local file)';
    } else if (!diag.notifApi || !diag.swApi) {
      status = '✗ Notifications unavailable in this browser — use Chrome';
    } else if (!diag.triggers) {
      status = '△ Can\u2019t schedule alarms in this context — open the app from your home screen icon (installed app) or update Chrome. Your choice is saved and schedules automatically in a supporting context.';
    } else if (perm !== 'granted') {
      status = 'Off — flip the switch and allow notifications to schedule 7:00 AM & 8:30 PM';
    } else if (!s.enabled) {
      status = 'Off — flip the switch to schedule 7:00 AM & 8:30 PM';
    } else {
      status = 'Next: ' + (nextReminderLabel() || '—') + ' · scheduled on device · resyncs every open';
    }
    var diagLine = 'HTTPS ' + tick(diag.secure) +
      ' · Notifications ' + tick(diag.notifApi) +
      ' · Installed app ' + tick(diag.standalone) +
      ' · On-device alarms ' + tick(diag.triggers);
    return '<div class="card rem-card">' +
      '<div class="rem-head"><span class="card-title">Reminders</span>' +
      '<button class="switch' + (s.enabled ? ' on' : '') + '" data-action="remToggle" data-target="' + (s.enabled ? 'off' : 'on') +
      '" role="switch" aria-checked="' + s.enabled + '" aria-label="Toggle reminders"' + lock + '><span class="knob"></span></button></div>' +
      '<div class="rem-times">' +
        '<label class="rem-time"><span>☀️ Morning</span><input type="time" data-reminder-time="morning" value="' + s.morning + '"' + lock + '></label>' +
        '<label class="rem-time"><span>🌙 Night</span><input type="time" data-reminder-time="night" value="' + s.night + '"' + lock + '></label>' +
      '</div>' +
      '<div class="rem-status mono">' + esc(status) + '</div>' +
      '<div class="rem-diag mono">' + esc(diagLine) + '</div></div>';
  }
  function tick(ok) { return ok ? '✓' : '✗'; }

  function stepCard(step) {    var pct = pctOf(step);
    var cur = currentStep();
    return (
      '<a class="dstep' +
      (cur && cur.num === step.num ? " current" : "") +
      (pct === 100 ? " complete" : "") +
      '" href="#/step/' +
      step.num +
      '">' +
      '<div class="dstep-top">' +
      '<span class="dstep-num mono">' +
      pad2(step.num) +
      "</span>" +
      '<span class="dstep-title">' +
      esc(step.title) +
      "</span>" +
      levelBadge(step.level) +
      (step.parallel ? '<span class="badge parallel">parallel</span>' : "") +
      '<span class="dstep-pct mono">' +
      pct +
      "%</span>" +
      "</div>" +
      '<div class="bar' +
      (pct === 100 ? " full" : "") +
      '"><i style="width:' +
      pct +
      '%"></i></div>' +
      '<div class="dstep-meta mono">' +
      stepDone(step) +
      " / " +
      stepTotal(step) +
      " topics · tests " +
      stepTestsPassed(step) +
      " / " +
      stepTotal(step) +
      "</div></a>"
    );
  }

  /* ---------- views ---------- */
  function viewDashboard() {
    var t = totals();
    var cur = currentStep();
    var counts = activityCounts();
    var streakN = streakOf(counts);
    var html = "";

    html +=
      '<div class="card hero">' +
      '<div class="hero-top"><h1>' +
      esc(ROADMAP.title) +
      '</h1><span class="badge expert">2026</span></div>' +
      '<p class="tagline">' +
      esc(ROADMAP.tagline) +
      "</p>" +
      '<div class="bar big"><i style="width:' +
      t.pct +
      '%"></i></div>' +
      '<div class="hero-meta mono">' +
      t.done +
      " / " +
      t.total +
      " topics · " +
      t.pct +
      "% complete</div></div>";

    html +=
      '<div class="stats">' +
      statCard("Learned", t.done, "of " + t.total + " topics") +
      statCard("Overall", t.pct + "%", "roadmap complete") +
      statCard("Tests", t.testsPassed, "passed of " + t.total) +
      statCard(
        "Streak",
        streakN,
        streakN === 1 ? "day in a row" : "days in a row",
      ) +
      statCard(
        "Milestones",
        t.milestoneDone,
        "of " + t.milestoneTotal + " steps",
      ) +
      "</div>";

    if (cur) {
      var allTopics = [];
      cur.sections.forEach(function (sec) {
        allTopics = allTopics.concat(sec.topics);
      });
      var nextTopics = allTopics
        .filter(function (x) {
          return !isDone(x.id);
        })
        .slice(0, 4);
      var firstUnpassed = allTopics.filter(function (x) {
        return !quizPassed(x.id) && !isDone(x.id);
      })[0];
      html +=
        '<div class="card cur-card">' +
        '<div class="card-head"><span class="card-title">Current step</span></div>' +
        '<div class="cur-step"><span class="cur-num mono">Step ' +
        cur.num +
        "</span>" +
        '<span class="cur-title">' +
        esc(cur.title) +
        "</span>" +
        levelBadge(cur.level) +
        "</div>" +
        '<div class="bar"><i style="width:' +
        pctOf(cur) +
        '%"></i></div>' +
        '<div class="card-actions"><a class="btn primary" href="#/step/' +
        cur.num +
        '">Open step ' +
        cur.num +
        "</a>" +
        (firstUnpassed && questionCount(firstUnpassed.id)
          ? '<button class="btn" data-action="test" data-id="' +
            firstUnpassed.id +
            '">Take next test</button>'
          : "") +
        "</div>";
      if (nextTopics.length) {
        html +=
          '<div class="up-next"><div class="up-label mono">Up next</div>' +
          nextTopics
            .map(function (x) {
              return topicRow(x, true);
            })
            .join("") +
          "</div>";
      }
      html += "</div>";
    } else {
      html +=
        '<div class="card complete-banner">All 10 ordered steps are complete — keep going with Steps 11 &amp; 12 whenever a project needs them. 🎉</div>';
    }

    html +=
      '<div class="card"><div class="card-head"><span class="card-title">Activity</span>' +
      '<span class="card-side mono">' +
      Object.keys(counts).length +
      " active days</span></div>" +
      heatmapHTML(counts) +
      "</div>";

    html += remindersCard();

    html +=
      '<div class="card"><div class="card-head"><span class="card-title">All steps</span>' +
      '<span class="card-side mono">in order</span></div>' +
      '<div class="step-list">' +
      IDX.steps.map(stepCard).join("") +
      "</div></div>";

    var recent = recentEntries();
    if (recent.length) {
      html +=
        '<div class="card"><div class="card-head"><span class="card-title">Recently learned</span></div>' +
        '<div class="recent">' +
        recent.map(recentRow).join("") +
        "</div></div>";
    }
    return html;
  }

  function recentEntries() {
    var list = [];
    IDX.flat.forEach(function (t) {
      var d = doneAt(t.id);
      if (d) list.push({ type: "topic", date: d, topic: t });
    });
    IDX.steps.forEach(function (step) {
      var d = progress.milestones[step.num];
      if (d && step.milestone)
        list.push({ type: "milestone", date: d, step: step });
    });
    list.sort(function (a, b) {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    });
    return list.slice(0, 8);
  }
  function recentRow(e) {
    if (e.type === "milestone") {
      return (
        '<div class="recent-row"><span class="recent-date mono">' +
        fmtDate(e.date) +
        "</span>" +
        '<div class="recent-body"><div class="recent-title">Milestone · Step ' +
        e.step.num +
        "</div>" +
        '<div class="recent-sub">' +
        esc(e.step.milestone) +
        "</div></div></div>"
      );
    }
    return (
      '<div class="recent-row" data-action="open" data-id="' +
      e.topic.id +
      '">' +
      '<span class="recent-date mono">' +
      fmtDate(e.date) +
      "</span>" +
      '<div class="recent-body"><div class="recent-title">' +
      esc(e.topic.title) +
      "</div>" +
      '<div class="recent-sub">Step ' +
      e.topic.stepNum +
      " · " +
      esc(e.topic.sectionTitle) +
      "</div></div></div>"
    );
  }

  function viewStep(num) {
    var step = IDX.steps.filter(function (s) {
      return s.num === num;
    })[0];
    if (!step) return viewDashboard();
    var total = stepTotal(step),
      done = stepDone(step);
    var testsPassed = stepTestsPassed(step);
    var pct = total ? Math.round((done / total) * 100) : 0;
    var html = "";

    html +=
      '<div class="card step-head">' +
      '<div class="step-label mono">Step ' +
      pad2(step.num) +
      (step.parallel ? " · learn when needed" : " · follow in order") +
      "</div>" +
      '<div class="step-title-row"><h1>' +
      esc(step.title) +
      "</h1>" +
      levelBadge(step.level) +
      (step.parallel ? '<span class="badge parallel">parallel</span>' : "") +
      "</div>" +
      (step.note ? '<div class="note">' + esc(step.note) + "</div>" : "") +
      '<div class="step-progress"><div class="bar' +
      (pct === 100 ? " full" : "") +
      '"><i style="width:' +
      pct +
      '%"></i></div>' +
      '<span class="mono step-count">' +
      done +
      "/" +
      total +
      " topics · tests " +
      testsPassed +
      "/" +
      total +
      "</span></div></div>";

    html += chipsHTML();

    if (total > 0 && done === total) {
      html +=
        '<div class="card complete-banner">All topics in this step are learned. 🎉</div>';
    }

    var anyVisible = false;
    step.sections.forEach(function (sec) {
      var vis = filterTopics(sec.topics);
      if (!vis.length) return;
      anyVisible = true;
      html +=
        '<div class="card"><div class="sec">' +
        '<span class="sec-num mono">' +
        step.num +
        "." +
        sec.num +
        "</span>" +
        '<span class="sec-title">' +
        esc(sec.title) +
        "</span>" +
        '<span class="sec-count mono">' +
        sectionDone(sec) +
        "/" +
        sec.topics.length +
        "</span></div>" +
        '<div class="topics">' +
        vis
          .map(function (t) {
            return topicRow(t, false);
          })
          .join("") +
        "</div></div>";
    });
    if (!anyVisible && done < total) {
      html +=
        '<div class="card empty">Nothing to show with the "' +
        esc(state.filter) +
        '" filter.</div>';
    }

    html += milestoneCard(step, total, done);

    var prev = num > 1 ? num - 1 : null;
    var next = num < IDX.steps.length ? num + 1 : null;
    html +=
      '<div class="pager">' +
      (prev
        ? '<a class="btn" href="#/step/' + prev + '">← Step ' + prev + "</a>"
        : "<span></span>") +
      (next
        ? '<a class="btn" href="#/step/' + next + '">Step ' + next + " →</a>"
        : "<span></span>") +
      "</div>";
    return html;
  }

  function milestoneCard(step, total, done) {
    if (!step.milestone) return "";
    var mDone = !!progress.milestones[step.num];
    var exitKey = "exit-" + step.num;
    var exitQ = questionCount(exitKey);
    var exitPassed = quizPassed(exitKey);
    var unlocked = done === total && total > 0 && (exitPassed || !exitQ);

    var status;
    if (unlocked && mDone) {
      status =
        '<div class="milestone-date mono">milestone done · ' +
        fmtDate(progress.milestones[step.num]) +
        "</div>";
    } else if (unlocked) {
      status =
        '<div class="milestone-date mono faint">all checks green — tap to confirm you built this</div>';
    } else {
      status =
        '<div class="milestone-date mono faint">locked — learn every topic' +
        (exitQ ? " and pass the step exit test" : "") +
        "</div>";
    }

    var html =
      '<div class="card milestone' +
      (mDone ? " done" : "") +
      (unlocked ? "" : " locked") +
      (unlocked
        ? '" data-action="milestone" data-num="' +
          step.num +
          '" role="button" tabindex="0'
        : "") +
      '">' +
      '<div class="milestone-head mono">Move on when</div>' +
      '<div class="milestone-row">' +
      (unlocked
        ? '<span class="check big">' + (mDone ? CHECK : "") + "</span>"
        : '<span class="check big locked" title="Locked">' + LOCK + "</span>") +
      '<span class="milestone-text">' +
      esc(step.milestone) +
      "</span></div>" +
      status;

    if (exitQ) {
      html +=
        '<div class="exit-row' +
        (exitPassed ? " passed" : "") +
        '">' +
        '<span class="exit-label mono">Step exit test</span>' +
        '<span class="mono exit-meta">' +
        exitQ +
        " Q" +
        (exitPassed
          ? " · passed " + quizBest(exitKey) + "%"
          : " · pass mark " + Quiz.PASS_MARK + "%") +
        "</span>" +
        '<button class="btn' +
        (exitPassed ? "" : " primary") +
        '" data-action="test" data-id="' +
        exitKey +
        '">' +
        (exitPassed ? "Retake" : "Take test") +
        "</button></div>";
    }
    return html + "</div>";
  }

  function viewSearch() {
    var q = state.query.trim().toLowerCase();
    var matched = IDX.flat.filter(function (t) {
      var hay = (
        t.title +
        " " +
        (t.detail || "") +
        " " +
        t.sectionTitle +
        " " +
        t.stepTitle
      ).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    var vis = filterTopics(matched);
    var html = chipsHTML();
    html +=
      '<div class="search-meta mono">' +
      vis.length +
      " result" +
      (vis.length === 1 ? "" : "s") +
      ' for "' +
      esc(state.query.trim()) +
      '"</div>';
    if (vis.length) {
      html +=
        '<div class="card"><div class="topics">' +
        vis
          .map(function (t) {
            return topicRow(t, true);
          })
          .join("") +
        "</div></div>";
    } else {
      html +=
        '<div class="card empty">No topics match your search' +
        (state.filter !== "all" ? " and filter" : "") +
        ".</div>";
    }
    return html;
  }

  /* ---------- sidebar / header ---------- */
  function renderSidebar() {
    var cur = currentStep();
    var html =
      '<a class="steprow overview' +
      (state.route.name === "dashboard" && !state.query.trim()
        ? " active"
        : "") +
      '" href="#/">' +
      '<span class="steprow-num mono">◈</span>' +
      '<span class="steprow-main"><span class="steprow-title">Overview</span>' +
      '<span class="steprow-meta">dashboard</span></span></a>' +
      '<div class="side-label mono">Steps</div>';

    html += IDX.steps
      .map(function (step) {
        var total = stepTotal(step),
          doneN = stepDone(step);
        var pct = total ? Math.round((doneN / total) * 100) : 0;
        var isCur = cur && cur.num === step.num;
        var active =
          state.route.name === "step" &&
          state.route.num === step.num &&
          !state.query.trim();
        return (
          '<a class="steprow' +
          (active ? " active" : "") +
          (isCur ? " current" : "") +
          '" href="#/step/' +
          step.num +
          '">' +
          '<span class="steprow-num mono">' +
          pad2(step.num) +
          "</span>" +
          '<span class="steprow-main"><span class="steprow-title">' +
          esc(step.title) +
          "</span>" +
          '<span class="steprow-meta">' +
          doneN +
          "/" +
          total +
          (step.parallel ? " · parallel" : "") +
          "</span></span>" +
          '<span class="steprow-pct mono">' +
          pct +
          "%</span></a>"
        );
      })
      .join("");
    $("#stepNav").innerHTML = html;
  }

  function updateHeader() {
    $("#overallPct").textContent = totals().pct + "%";
  }

  /* ---------- render ---------- */
  function render() {
    var y = window.scrollY;
    renderSidebar();
    updateHeader();
    var main = $("#main");
    if (state.query.trim()) main.innerHTML = viewSearch();
    else if (state.route.name === "step")
      main.innerHTML = viewStep(state.route.num);
    else main.innerHTML = viewDashboard();
    requestAnimationFrame(function () {
      window.scrollTo(0, y);
    });
  }

  /* ---------- sheet ---------- */
  function openSheet(id) {
    state.sheetId = id;
    renderSheet();
  }
  function closeSheet() {
    state.sheetId = null;
    $("#sheetWrap").hidden = true;
  }
  function renderSheet() {
    var t = IDX.byId[state.sheetId];
    if (!t) {
      closeSheet();
      return;
    }
    $("#sheetWrap").hidden = false;
    var done = isDone(t.id);
    var open = gateOpen(t.id);
    var qCount = questionCount(t.id);

    var actionHtml;
    if (open) {
      actionHtml =
        '<button class="btn ' +
        (done ? "" : "primary") +
        ' sheet-toggle" data-action="toggle" data-id="' +
        t.id +
        '">' +
        (done
          ? "Learned on " + fmtDate(doneAt(t.id)) + " — tap to undo"
          : "Mark as learned") +
        "</button>";
    } else {
      actionHtml =
        '<button class="btn primary sheet-toggle" data-action="test" data-id="' +
        t.id +
        '">' +
        "Take the test · " +
        qCount +
        " Q · pass mark " +
        Quiz.PASS_MARK +
        "%</button>" +
        '<p class="field-hint">Passing the test marks this topic as learned.</p>';
    }

    $("#sheet").innerHTML =
      '<div class="sheet-grab"></div>' +
      '<div class="sheet-head"><span class="sheet-ctx mono">Step ' +
      t.stepNum +
      " · " +
      esc(t.sectionTitle) +
      "</span>" +
      '<button class="icon-btn" data-action="closeSheet" aria-label="Close">✕</button></div>' +
      '<h2 class="sheet-title">' +
      esc(t.title) +
      "</h2>" +
      (t.detail ? '<p class="sheet-sub">' + esc(t.detail) + "</p>" : "") +
      actionHtml +
      (open && done
        ? '<div class="sheet-field"><label class="mono" for="sheetDate">Learned on</label>' +
          '<input type="date" id="sheetDate" value="' +
          (doneAt(t.id) || todayISO()) +
          '">' +
          '<p class="field-hint">Change the date to backdate when you actually learned it.</p></div>'
        : "") +
      '<div class="sheet-field"><label class="mono" for="sheetNote">Note</label>' +
      '<textarea id="sheetNote" rows="4" placeholder="Links, code repo, what clicked and what didn\u2019t\u2026">' +
      esc(noteOf(t.id)) +
      "</textarea>" +
      '<p class="field-hint" id="noteHint">Saved automatically.</p></div>';

    var dateEl = $("#sheetDate");
    if (dateEl) {
      dateEl.addEventListener("change", function (e) {
        var v = e.target.value;
        if (v) setDone(t.id, v);
        else clearDone(t.id);
        persist();
        renderSheet();
        render();
        toast(v ? "Date updated" : "Progress removed");
      });
    }
    var timer = null;
    $("#sheetNote").addEventListener("input", function (e) {
      clearTimeout(timer);
      timer = setTimeout(function () {
        setNote(t.id, e.target.value);
        persist();
        var hint = $("#noteHint");
        if (hint) {
          hint.textContent = "Saved ✓";
          setTimeout(function () {
            hint.textContent = "Saved automatically.";
          }, 1600);
        }
      }, 350);
    });
  }

  /* ---------- drawer (mobile nav) ---------- */
  function toggleDrawer() {
    $("#sidebar").classList.toggle("open");
    $("#backdrop").classList.toggle("show");
  }
  function closeDrawer() {
    $("#sidebar").classList.remove("open");
    $("#backdrop").classList.remove("show");
  }

  /* ---------- toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2200);
  }

  /* ---------- data actions ---------- */
  function doExport() {
    Store.exportJSON(progress);
    toast("Progress exported");
  }
  function doImport(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var data = Store.parseImport(reader.result);
      if (!data) {
        toast("Invalid backup file");
        return;
      }
      var n =
        Object.keys(data.topics).length +
        Object.keys(data.milestones).length +
        Object.keys(data.quizzes).length;
      if (
        !confirm(
          "Replace current progress with " + n + " entries from this file?",
        )
      )
        return;
      progress = data;
      persist();
      render();
      toast("Progress imported");
    };
    reader.readAsText(file);
  }
  function doReset() {
    if (
      !confirm(
        "Reset all progress? Learned dates, notes and test scores will be deleted.",
      )
    )
      return;
    progress = Store.blank();
    persist();
    render();
    toast("Progress reset");
  }

  /* ---------- events ---------- */
  document.body.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var action = el.getAttribute("data-action");
    if (action === "toggle") {
      var id = el.getAttribute("data-id");
      if (gateOpen(id)) toggleTopic(id);
    } else if (action === "open") openSheet(el.getAttribute("data-id"));
    else if (action === "closeSheet") closeSheet();
    else if (action === "filter") {
      state.filter = el.getAttribute("data-filter");
      render();
    } else if (action === "milestone")
      toggleMilestone(+el.getAttribute("data-num"));
    else if (action === "menu") toggleDrawer();
    else if (action === "closeDrawer") closeDrawer();
    else if (action === "export") doExport();
    else if (action === "import") $("#fileImport").click();
    else if (action === "reset") doReset();
    else if (action === "test") {
      var key = el.getAttribute("data-id");
      var t = IDX.byId[key];
      if (t)
        openQuiz(key, t.title, "Step " + t.stepNum + " · " + t.sectionTitle);
      else if (/^exit-(\d+)$/.test(key)) {
        var num = +key.slice(5);
        var step = IDX.steps.filter(function (s) {
          return s.num === num;
        })[0];
        if (step) openQuiz(key, "Step " + num + " exit test", step.title);
      }
    } else if (action === "remToggle") {
      var wantOn = el.getAttribute("data-target") === "on";
      if (wantOn) {
        var diag = Reminders.diagnostics();
        if (!diag.secure) {
          toast("Open the deployed HTTPS site in Chrome first");
          return;
        }
        Reminders.requestPermission().then(function (perm) {
          if (perm === "granted") {
            saveReminders({ enabled: true });
            resyncReminders().then(function (res) {
              render();
              if (res && res.ok && res.scheduled)
                toast("Reminders on · 7:00 AM & 8:30 PM");
              else
                toast("Saved — alarms start once opened as the installed app (or update Chrome)");
            });
          } else {
            render();
            toast(
              perm === "denied"
                ? "Blocked — tap the lock icon in the address bar → Notifications → Allow"
                : "Notification permission dismissed"
            );
          }
        });
      } else {
        saveReminders({ enabled: false });
        Reminders.cancelAll().then(function () {
          render();
          toast("Reminders off");
        });
      }
    }
  });

  document.body.addEventListener("change", function (e) {
    var timeEl = e.target.closest("[data-reminder-time]");
    if (!timeEl) return;
    var v = timeEl.value;
    if (!v) return;
    if (timeEl.getAttribute("data-reminder-time") === "morning") saveReminders({ morning: v });
    else saveReminders({ night: v });
    resyncReminders().then(function () {
      render();
      toast("Reminder time updated");
    });
  });

  $("#backdrop").addEventListener("click", closeDrawer);

  $("#search").addEventListener("input", function (e) {
    state.query = e.target.value;
    render();
  });

  $("#fileImport").addEventListener("change", function (e) {
    var file = e.target.files[0];
    e.target.value = "";
    if (file) doImport(file);
  });

  window.addEventListener("hashchange", function () {
    state.route = parseHash();
    state.query = "";
    $("#search").value = "";
    closeDrawer();
    render();
  });

  document.addEventListener("keydown", function (e) {
    if (Quiz.isOpen()) return; // quiz.js handles its own keys
    if (e.key === "Escape") {
      if (state.sheetId) {
        closeSheet();
        return;
      }
      if ($("#sidebar").classList.contains("open")) {
        closeDrawer();
        return;
      }
      if (state.query) {
        state.query = "";
        $("#search").value = "";
        render();
      }
    }
    var tag = document.activeElement ? document.activeElement.tagName : "";
    if (e.key === "/" && !/INPUT|TEXTAREA/.test(tag)) {
      e.preventDefault();
      $("#search").focus();
    }
  });

  /* ---------- init ---------- */
  render();

  /* reminders: resync schedule on open/return + catch-up nudge */
  if (Reminders.isSupported()) resyncReminders();
  catchUpNudge();
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && Reminders.isSupported()) {
      resyncReminders();
    }
  });

  if ("serviceWorker" in navigator) {
    var secure =
      location.protocol === "https:" ||
      location.hostname === "localhost" ||
      location.hostname === "127.0.0.1";
    if (secure) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("./sw.js").catch(function () {});
      });
    }
  }
})();
