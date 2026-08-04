# Tom's Internet Guide — handoff

Parked 2026-08-04 so work can resume after Codex/GPT usage limits.

## Goal

Submit **Tom's Internet Guide** to the **Microsoft Store** as a paid app with all lessons local (no public free website).

## Last Codex note (exact)

> Perfect. Microsoft identity is captured exactly and embedded in the build.
>
> Do not upload anything yet—the .appx must be generated on a Windows builder. The paid app is configured to contain all lessons locally, with no public free website.
>
> Next step: create a private GitHub repository named `toms-internet-guide`. That will generate the Microsoft package automatically on Windows.

## What is in this repo

| Path | What |
|------|------|
| `source/` | Extracted **Complete Source v1.1** (app source + `dist`) |
| `Installers and Release Packages/` | Release zips + Windows install `.cmd` from Drive |
| `Screenshots and Design References/` | Product screenshots |
| `Testing and Verification/` | QA reports + checksums |
| `artifacts/Toms-Internet-Guide-Complete-2.zip` | The Complete-2 zip referenced for Partner Center upload |
| `artifacts/complete-2/` | Extracted Complete-2 (older tree than v1.1) |

## Google Drive source

Folder: https://drive.google.com/drive/folders/1r-HODX0RdmgEpX0L_usRR-kPFtrF_gVO

Drive title: **Tom's Internet Guide - Complete Release v1.1**

## Store offer (locked)

- **$5.99** lifetime · no ads · no account · updates included · lessons local in package

## Partner Center pack

See [`store-submission/`](./store-submission/) — listing copy, license, age-ratings guidance, cert notes, and Store-sized screenshots/logos.

## Resume checklist

1. Confirm Microsoft Partner Center identity / publisher matches what Codex embedded (do not re-guess).
2. Build/sign the Windows Store package (`.msix` / `.appx`) — **required before drag-and-drop submit**.
3. Upload package + paste materials from `store-submission/` in Partner Center.
4. Do **not** submit for certification until Packages validates.
5. Keep the Store build local-content / paid; no public free website.

## Related local copies (not all pushed)

- Phone sync: `CrossDevice\...\Download\Toms-Internet-Guide-Complete-2.zip`
- Older Antigravity tree: `Documents\antigravity\keen-hubble\Toms-Internet-Guide\`
- Empty stub: `Documents\ForgeFront\toms-internet-guide\` (git only, no files)
