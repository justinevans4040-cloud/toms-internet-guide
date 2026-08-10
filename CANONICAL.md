# Tom's Internet Guide — Canonical Repository

This repository is the single source of truth for Tom's Internet Guide.

## Production baseline

| Path | Role |
|---|---|
| `app/` | Current application source, version 1.2.0 |
| `app/version.json` | Current application version record |
| `app/manifest.webmanifest` | Installable web application identity |
| `app/sw.js` | Offline cache and update behavior |
| `windows/` | Windows and Microsoft Store packaging configuration |
| `store-submission/` | Microsoft Store artwork, listing copy, and submission records |
| `deployment/` | Platform identity and release records |

## Preserved release history

The processed Microsoft Store package is version **1.1.0.0**. Its source snapshot and packaging records are preserved separately from current development:

- `source/` — version 1.1 application source snapshot
- `windows/dist/` — package-time application copy used by the 1.1 Store build
- `Installers and Release Packages/` — historical installers and release packages
- `artifacts/` — historical delivery bundles
- `Testing and Verification/` — historical test records

Historical files are evidence of prior releases; they do not supersede `app/` as the current source.

## Repository rules

1. `main` is the authoritative production branch.
2. Current product code belongs under `app/`; a production change must not exist only in another repository or branch.
3. Microsoft Store identity values must match the assigned Partner Center product exactly.
4. A Store update preserves the existing package identity and increments the package version deliberately.
5. Release records preserve version, package identity, artifact name, SHA-256 when available, processing/publication status, and public URL when independently verified.
6. Historical packages are retained as release evidence but are not represented as current production source.
7. Secrets, signing keys, certificates, passwords, tokens, and private credentials are never committed.
8. Generated packages and local build directories remain excluded from version control.
9. Store artwork and submission copy live under `store-submission/`; they are not duplicated into unrelated repositories.
10. Documentation must describe product and release facts rather than development-session or tool history.

## Current version boundary

Application development is at **1.2.0**. The processed Microsoft Store package is **1.1.0.0**. These are intentionally recorded separately until a newer Store package is built, verified, and submitted.
