# Tom's Internet Guide

An installable, offline-capable learning app for older adults who want a clear explanation of internet accounts, privacy, permissions, passwords, scams, cookies, subscriptions, and practical online decisions.

## What works

- Ten complete lessons with plain-language explanations
- Read-aloud using the device browser's speech engine
- Immediate-feedback lesson quizzes
- Five realistic safety scenarios
- Local progress, points, bookmarks, settings, and quiz history
- Adjustable text size, speech rate, high contrast, and reduced motion
- Offline course helper based on the course's verified content
- Account-request checklist, permission guide, glossary, and recovery guidance
- Responsive phone, tablet, laptop, and desktop layout
- Progressive Web App manifest and service worker
- No user account, paid API, or cloud database required

## Honest AI status

The built-in **Ask the Guide** feature is a deterministic course-knowledge helper. It does not pretend to be a generative AI model and does not send Tom's questions to a third party.

A Hugging Face model was not connected because no model endpoint or access token was successfully verified during this build. The app remains fully functional without one. A hosted model can be added later behind a server-side proxy; do not expose a Hugging Face token in browser code.

## Run locally

```bash
npm install
npm run dev -- --host 0.0.0.0 --port 4173 --strictPort
```

Open `http://localhost:4173` on the same computer.

## Build

```bash
npm run build
npm run preview
```

## Installation

- **Android / Chrome:** Browser menu → Install app or Add to Home screen.
- **iPhone / Safari:** Share → Add to Home Screen.
- **Windows / Chrome or Edge:** Use the install icon in the address bar or browser menu.

## Privacy

Progress is stored in browser `localStorage` on the current device. There is no analytics, advertising, account system, or external data collection in this build.
