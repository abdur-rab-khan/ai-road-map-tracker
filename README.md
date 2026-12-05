# AI Engineer Roadmap 2026 — Tracker

A dark, Zed-style, installable PWA for tracking the AI Engineer learning roadmap.
No build step, no backend, no account — all progress lives in your browser's
localStorage, and the app works fully offline.

![Stack](https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20JS-blue) ![PWA](https://img.shields.io/badge/PWA-installable-4da5ff)

## Run it locally

The service worker (offline mode) needs an HTTP server, so don't just double-click
`index.html`. From this folder run either:

```bash
npx serve .
# or
python -m http.server 8000
# or on Windows: double-click start.bat
```

Then open `http://localhost:4173` (or `:8000`) in your browser.

## Install on your phone

Phones only allow installing a PWA over **HTTPS**, so host the folder on any free
static host first — no code changes needed:

- **GitHub Pages** — push this folder to a repo, enable Pages
- **Netlify** — drag and drop the folder at app.netlify.com/drop
- **Vercel / Cloudflare Pages** — import the folder as a static project

Then on your phone, open the site in Chrome (Android) or Safari (iOS) and:

- **Android:** tap ⋮ → *Install app* / *Add to Home screen*
- **iOS:** Share → *Add to Home Screen*

## Features

- **All 12 steps in the exact roadmap order**, 264 topics + 10 "Move on when" milestones
- **Locked topics**: every topic has its own test (interview-level MCQs, ~935 questions total) —
  pass with 80%+ to unlock "learned", which is then marked automatically
- **Step exit tests**: steps 1–10 each have a mixed scenario test; the "Move on when" milestone
  unlocks only after all topics are learned AND the exit test is passed
- **One question at a time** with instant feedback and explanations; questions and answers shuffle every attempt
- **Test history** per topic: best score, attempts, pass date; retake anytime (score badge)
- **Tap to mark learned** — the date is stored; tap again to undo
- **Backdate** — open a topic to set the date you actually learned it
- **Notes per topic** — private, saved automatically (links to your practice code, etc.)
- **Progress everywhere** — per topic, section, step and overall; "Current step" is highlighted
- **Streak + activity heatmap** — GitHub-style calendar of your learning days
- **Recently learned** list, **search** (`/` shortcut) and **Learned / Remaining** filters
- **Export / Import** progress as JSON — use this to move progress between phone and PC
  (localStorage is per-device and per-browser)

## Moving between devices

1. On the old device: **Export** in the sidebar → downloads a JSON backup
2. On the new device: **Import** → pick that file → confirm replace

## Structure

```
index.html            app shell
css/style.css         Zed-inspired dark theme
js/roadmap.js         roadmap data (the single source of truth)
js/questions/         question banks, one file per step (935 questions)
js/quiz.js            quiz engine (one-at-a-time MCQs, instant feedback)
js/storage.js         localStorage + export/import
js/app.js             rendering and interactions
sw.js                 offline cache (bump CACHE version to ship updates)
manifest.webmanifest  PWA install metadata
icons/                app icons
```

### Editing the roadmap

Edit `js/roadmap.js`. Topic order determines topic IDs (`s<step>-<section>-<topic>`),
so **reorder carefully** — progress is keyed by position. Changing titles or details
is always safe.

### Editing questions

Edit the matching `js/questions/step-XX.js`. Each question is one object:
`{ q, t ("t" theory / "p" practical), c (optional code), o: [options], a (correct index), e (explanation) }`.
Exit tests use keys `"exit-1"` … `"exit-10"`. Add questions freely — count and shuffling adapt automatically.

## Resetting

Sidebar → **Reset** deletes all learned dates and notes in this browser.
Export first if you want a backup.
