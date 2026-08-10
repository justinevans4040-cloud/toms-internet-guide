# Tom's Internet Guide 1.2.0 — Verification Record

**Result: PASSED — 77 checks**

The version 1.2.0 application source was verified for application-shell integrity, security boundaries, offline behavior, state handling, and deployable package consistency.

## Verified

- JavaScript syntax for every application and service-worker file
- JSON parsing for the manifest and version record
- PWA identity, relative scope, start URL, and version consistency
- application icons and offline-shell asset presence
- Content Security Policy and no-referrer policy
- absence of `eval`, `new Function`, `document.write`, remote scripts, and remote stylesheets
- absence of external runtime URLs in the application shell
- absence of detected credential, bearer-token, and private-key patterns
- fixed service-worker application-shell allowlist
- same-origin and deployment-scope restrictions
- cache-bypass update requests
- replacement-worker activation and client claiming
- bounded runtime caching
- local-state validation and identifier filtering
- points recomputation and output escaping
- service-worker install, activate, fetch, scope, and offline-navigation behavior
- deploy-package integrity

## Application assets verified

- `index.html`
- `manifest.webmanifest`
- `version.json`
- `sw.js`
- all application JavaScript files
- all local stylesheets
- `icons/icon.svg`
- `icons/maskable.svg`
- `icons/tom-avatar.svg`

This record applies to the canonical version 1.2.0 source maintained in this directory.
