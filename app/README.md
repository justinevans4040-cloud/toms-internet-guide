# Tom's Internet Guide — Application Source

This directory contains the current Tom's Internet Guide application, version **1.2.0**.

The application is a static Progressive Web App. It does not require a compilation step for browser deployment.

## Run locally

From this directory, start any static HTTP server. For example:

```bash
python -m http.server 4173
```

Open `http://localhost:4173`.

Service-worker installation is available on localhost and on secure HTTPS deployments.

## Structure

- `index.html` — application shell and security policy
- `manifest.webmanifest` — installable PWA metadata
- `version.json` — application version and update policy
- `sw.js` — offline shell and update handling
- `icons/` — application and maskable icons
- `src/app-config.js` — application configuration and device helpers
- `src/app-state.js` — local learner-state validation and persistence
- `src/app-update.js` — installation and update behavior
- `src/app-render.js` — navigation, event handling, and application controller
- `src/content-*.js` — lessons, scenarios, glossary, and course-reference content
- `src/view-*.js` — dashboard, learning, safety, tools, progress, settings, and help views
- `src/styles-*.css` — layout, accessibility, responsive, installation, and update styles

## Data and network behavior

Learner progress is stored in browser `localStorage`. Core course content is bundled with the application. The application shell does not depend on a remote application API for normal learning operation.

## Deployment

Deploy the contents of this directory to an HTTPS static host. All application paths are relative, and the service worker derives its base path from its registration scope, allowing deployment at the site root or within a subdirectory.
