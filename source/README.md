# Tom's Internet Guide 1.1.0

A responsive, installable learning app that explains internet accounts, privacy, permissions, passwords, scams, cookies, subscriptions, and safe online decisions in plain language.

## What works

- Ten complete lessons with progress tracking
- Lesson quizzes with explanations
- Five real-life safety scenarios
- Read-aloud controls and adjustable speech speed
- Large text, high contrast, and reduced motion
- Offline course helper based on local lesson content
- Android, Fire tablet, iPhone, iPad, and desktop installation guidance
- Progressive Web App installation and offline operation
- Local-only progress storage; no account or paid API

## Run locally

```bash
npm run dev -- --host 0.0.0.0 --port 4173
```

## Build

```bash
npm run build
```

The `dist` folder is the deploy-ready HTTPS package. Upload its **contents** to a static HTTPS host such as GitHub Pages.

## Phone installation

See `PHONE_INSTALL_README.txt`. Phone installation requires an HTTPS website. Opening `index.html` directly from a ZIP does not enable the service worker or Home Screen installation.

## Windows

Use `Install-Toms-Internet-Guide-Windows-v1.1.cmd` from the final delivery package. It installs without administrator access and creates Desktop and Start Menu shortcuts.
