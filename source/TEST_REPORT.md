# Tom's Internet Guide 1.1.0 — Functional Test Report

**Test date:** August 1, 2026  
**Browser:** Chromium, desktop and touch-enabled mobile contexts  
**Desktop viewport:** 1440 × 1000  
**Mobile viewport:** 390 × 844  
**Result:** PASSED

## Repairs completed

1. Replaced root-only URLs with deployment-safe relative URLs.
2. Added a complete PWA manifest with app ID, scope, shortcuts, screenshots, Android maskable icons, and Apple Home Screen metadata.
3. Rebuilt the service worker with a complete offline app shell, navigation fallback, cache versioning, and subfolder-safe scope handling.
4. Added device-specific installation guidance for Android, Amazon Fire tablets, iPhone, iPad, and desktop browsers.
5. Added an in-app installation banner, installation status, direct browser-install prompt handling, and app-installed event handling.
6. Added safe-area padding, mobile bottom-sheet installation UI, 44-pixel touch targets, and overflow protections.
7. Updated the Windows installer payload to version 1.1.0 with the repaired application.

## Browser interaction tests

- Dashboard loaded: PASS
- Installation banner displayed: PASS
- Installation guide opened and closed: PASS
- Ten lessons listed: PASS
- Lesson opened and advanced to completion: PASS
- Quiz accepted an answer and displayed feedback: PASS
- Real-life scenario accepted an answer and displayed feedback: PASS
- Text scale applied: PASS
- High-contrast mode applied: PASS
- Offline course helper answered from local content: PASS
- Service worker registered: PASS
- App reloaded while browser was offline: PASS
- Mobile navigation opened and closed: PASS
- Mobile page had no horizontal overflow: PASS
- Mobile installation sheet fit the viewport: PASS
- Manifest shortcut route opened Safety Center: PASS
- Desktop console errors: NONE
- Desktop page errors: NONE
- Mobile console errors: NONE
- Mobile page errors: NONE

## Subfolder deployment test

The deploy-ready build was hosted at `/toms-guide/`, not at the domain root.

- JavaScript and CSS loaded from the subfolder: PASS
- Service worker scope resolved to `/toms-guide/`: PASS
- Offline reload from the subfolder: PASS
- Console errors: NONE

## Package integrity

- Deploy ZIP integrity: PASS
- Complete source ZIP integrity: PASS
- Windows installer embedded payload decoded successfully: PASS
- Windows payload ZIP contained all required launcher and app files: PASS

## Platform limitation

This build provides trusted browser installation as a Progressive Web App. It does **not** claim to be a separately signed Google Play APK or Apple App Store IPA. Phone installation requires a secure HTTPS website link.
