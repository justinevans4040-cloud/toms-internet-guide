# Drag this into Partner Center → Packages

Local Store package (Windows Store unsigned — Partner Center will sign):

`C:\Users\justi\toms-internet-guide\store-submission\packages\ForgeFrontSystems.Tomsinternetguide_1.1.0.0_x64.appx`

Also copied as:

`C:\Users\justi\toms-internet-guide\store-submission\packages\Toms-Internet-Guide-1.1.0.appx`

## Embedded identity (verified in AppxManifest)

| Field | Value |
|-------|--------|
| Name | `ForgeFrontSystems.Tomsinternetguide` |
| Publisher | `CN=8E906094-1F36-496B-A889-858E25A1FCB3` |
| PublisherDisplayName | `ForgeFront Systems` |
| Version | `1.1.0.0` |
| Application Id | `TomsInternetGuide` |
| Architecture | `x64` |

## Rebuild

```powershell
cd C:\Users\justi\toms-internet-guide\windows
npm run dist:appx
Copy-Item ".\build\Tom's Internet Guide 1.1.0.appx" "..\store-submission\packages\ForgeFrontSystems.Tomsinternetguide_1.1.0.0_x64.appx" -Force
```

## Partner Center note

Package declares restricted capability **`runFullTrust`** (Electron desktop host). In Submission options → Restricted capabilities, explain:

> Full-trust Electron desktop host that loads local lesson content offline. No elevated admin rights required beyond standard full-trust Store packaging.

`.appx` files are gitignored (111 MB > GitHub 100 MB limit). Keep them on this machine for upload.
