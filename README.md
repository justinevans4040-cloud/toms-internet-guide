# TOM'S INTERNET GUIDE

**ForgeFront Systems — Plain-Language Internet Safety Learning**

Tom's Internet Guide is an offline-capable learning application for understanding internet accounts, privacy, permissions, passwords, verification, scams, tracking, subscriptions, and safe online decisions without unnecessary technical jargon.

No account is required. Learning progress is stored locally on the device.

## Current application

The canonical application source is **version 1.2.0** under [`app/`](./app/).

Core capabilities include:

- 10 structured internet-safety lessons
- Lesson quizzes with immediate explanations
- Five real-life safety scenarios
- Account and permission decision tools
- Plain-language glossary and recovery guidance
- Read-aloud lesson support with adjustable speech rate
- Text-size, high-contrast, and reduced-motion settings
- Local progress, quiz, scenario, point, and bookmark storage
- Installable Progressive Web App support
- Offline application shell and automatic update handling
- Responsive layouts for desktop, tablet, and phone use

## Repository map

```text
.
├── app/                         # Canonical v1.2.0 application source
├── windows/                     # Windows / Microsoft Store packaging
├── store-submission/            # Store artwork, listing copy, identity, package records
├── deployment/                  # Platform release and identity records
├── source/                      # Preserved v1.1 application source snapshot
├── Testing and Verification/    # Historical verification material
├── Screenshots and Design References/
├── Installers and Release Packages/
└── artifacts/                   # Historical delivery bundles
```

See [`CANONICAL.md`](./CANONICAL.md) for source-of-truth and release rules.

## Microsoft Store

The Microsoft Store release line is preserved separately from current application development.

- Store product: **Tom's Internet Guide**
- Microsoft Product ID: **`9NL3V0STZW3N`**
- Processed Store package version: **1.1.0.0**
- Publisher: **ForgeFront Systems**

Exact Partner Center identity values, package hashes, and release status are maintained under [`deployment/microsoft-store/`](./deployment/microsoft-store/).

## Web / PWA deployment

Serve the contents of `app/` from an HTTPS origin. The application uses relative paths and a scope-aware service worker, so it can be hosted at the site root or beneath a subdirectory.

For local static testing, use any local HTTP server from the `app/` directory. Service-worker installation requires HTTP on localhost or an HTTPS deployment.

## Windows Store packaging

The processed Microsoft Store package remains on the **1.1.0** release line. Build configuration is under `windows/`; Store submission records are under `store-submission/` and `deployment/microsoft-store/`.

A future Store update must deliberately package the current application source, increase the package version, preserve the assigned Partner Center identity, and be verified before submission.

## Privacy and data

Tom's Internet Guide does not require a ForgeFront Systems account. Core learning content and learner progress operate locally. The canonical v1.2.0 runtime contains no analytics integration or remote application API dependency.

## License

Proprietary software. Copyright © 2026 ForgeFront Systems.

## Repository Operations Template
This repository follows the standard operating files: STATUS.md, ROADMAP.md, CHANGELOG.md, CONTRIBUTING.md, SECURITY.md, GOVERNANCE.md, and REPO_TEMPLATE.md.
