# Tom's Internet Guide — Version 1.1 Source Snapshot

This directory preserves the application source used for the 1.1 release line and related Microsoft Store packaging work.

It is retained for release provenance and regression comparison. **Current application development is version 1.2.0 under the repository root `app/` directory.**

## Version 1.1 capabilities

- ten lessons with progress tracking
- lesson quizzes with explanations
- five real-life safety scenarios
- read-aloud controls with adjustable speech speed
- large text, high contrast, and reduced motion
- offline course-reference helper
- Android, Fire tablet, iPhone, iPad, and desktop installation guidance
- Progressive Web App installation and offline operation
- local-only progress storage

## Historical build commands

```bash
npm run dev -- --host 0.0.0.0 --port 4173
npm run build
```

The generated `dist` directory was used as the deployable HTTPS package for this release line.

## Release relationship

The processed Microsoft Store package is version `1.1.0.0`. Its exact identity, artifact hash, and Partner Center processing status are recorded under `deployment/microsoft-store/`.
