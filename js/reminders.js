/* Local scheduled reminders — Notification Triggers API, fully serverless.
   Schedules morning/night notifications on-device (Android Chrome, installed PWA).
   Re-syncs on every app open: cancels pending airoadmap-* notifications and re-adds the next 3 days. */
window.Reminders = (function () {
  'use strict';

  var PREFIX = 'airoadmap-reminder-';
  var DAY = 86400000;

  function isSupported() {
    return 'serviceWorker' in navigator &&
      typeof Notification !== 'undefined' &&
      'showTrigger' in Notification.prototype &&
      'TimestampTrigger' in window;
  }

  /* Detailed support breakdown so the UI can show exactly what's missing. */
  function diagnostics() {
    var secure = !!window.isSecureContext;
    var swApi = 'serviceWorker' in navigator;
    var notifApi = typeof Notification !== 'undefined';
    var triggers = notifApi && ('showTrigger' in Notification.prototype) && ('TimestampTrigger' in window);
    var standalone = !!(window.matchMedia && (
      window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true
    ));
    return {
      secure: secure,
      swApi: swApi,
      notifApi: notifApi,
      triggers: triggers,
      standalone: standalone,
      permission: permission(),
      supported: secure && swApi && notifApi && triggers
    };
  }

  function permission() {
    return (typeof Notification !== 'undefined') ? Notification.permission : 'denied';
  }

  function requestPermission() {
    return new Promise(function (resolve) {
      if (typeof Notification === 'undefined') return resolve('denied');
      var res = Notification.requestPermission(function (p) { resolve(p); });
      if (res && typeof res.then === 'function') res.then(resolve);
    });
  }

  function parseHM(hm) {
    var p = String(hm || '').split(':');
    return { h: +p[0] || 0, m: +p[1] || 0 };
  }

  function fmtTime(hm) {
    var t = parseHM(hm);
    var h = t.h;
    var ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12; if (h === 0) h = 12;
    return h + ':' + (t.m < 10 ? '0' + t.m : t.m) + ' ' + ampm;
  }

  /* Next occurrence of an HH:MM time (today if still ahead, else tomorrow). */
  function nextOccurrence(hm) {
    var t = parseHM(hm);
    var d = new Date();
    d.setHours(t.h, t.m, 0, 0);
    if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);
    return d;
  }

  function dkeyOf(d) {
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function closeOurs(list) {
    list.forEach(function (n) {
      if (n.tag && n.tag.indexOf(PREFIX) === 0) n.close();
    });
  }

  /* Cancel pending reminders and (if enabled + granted) schedule the next 3 days. */
  function sync(getSettings, getBodyLine) {
    if (!isSupported()) return Promise.resolve({ ok: false, reason: 'unsupported' });
    return navigator.serviceWorker.getRegistration().then(function (reg) {
      if (!reg) return { ok: false, reason: 'no-sw' };
      return reg.getNotifications().then(function (list) {
        closeOurs(list);
        var s = getSettings();
        if (!s || !s.enabled || permission() !== 'granted') return { ok: true, scheduled: 0 };

        var slots = [];
        if (s.morning) slots.push({ key: 'morning', hm: s.morning, title: '☀️ Morning study session' });
        if (s.night) slots.push({ key: 'night', hm: s.night, title: '🌙 Night review' });
        if (!slots.length) return { ok: true, scheduled: 0 };

        var body = '';
        try { body = getBodyLine() || ''; } catch (err) { body = ''; }

        var jobs = [];
        var nextTs = null;
        slots.forEach(function (slot) {
          var first = nextOccurrence(slot.hm);
          for (var day = 0; day < 3; day++) {
            var when = new Date(first.getTime() + day * DAY);
            var whenKey = dkeyOf(when);
            jobs.push(reg.showNotification(slot.title, {
              tag: PREFIX + slot.key + '-' + whenKey,
              body: body || 'Keep the streak alive — open your roadmap.',
              icon: './icons/icon-192.png',
              badge: './icons/icon-192.png',
              data: { url: './' },
              showTrigger: new TimestampTrigger(when.getTime())
            }));
            if (nextTs === null || when.getTime() < nextTs) nextTs = when.getTime();
          }
        });
        return Promise.all(jobs).then(function () {
          return { ok: true, scheduled: jobs.length, next: nextTs };
        });
      });
    }).catch(function (err) {
      return { ok: false, reason: String((err && err.message) || err) };
    });
  }

  function cancelAll() {
    if (!('serviceWorker' in navigator)) return Promise.resolve({ ok: true });
    return navigator.serviceWorker.getRegistration().then(function (reg) {
      if (!reg) return { ok: true };
      return reg.getNotifications().then(function (list) {
        closeOurs(list);
        return { ok: true };
      });
    }).catch(function () { return { ok: true }; });
  }

  return {
    isSupported: isSupported,
    diagnostics: diagnostics,
    permission: permission,
    requestPermission: requestPermission,
    sync: sync,
    cancelAll: cancelAll,
    fmtTime: fmtTime,
    nextOccurrence: nextOccurrence
  };
})();
