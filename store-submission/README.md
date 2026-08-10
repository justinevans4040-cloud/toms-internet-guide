# Microsoft Store Submission Assets

This directory contains the listing copy, identity records, certification notes, and artwork used for Tom's Internet Guide in Microsoft Partner Center.

## Product offer

- USD $5.99 one-time purchase
- Lifetime access
- No advertising
- No application account required
- Updates included
- Core lessons included with the application

## Release identity

The authoritative Partner Center identity is recorded in [`MICROSOFT_IDENTITY.md`](./MICROSOFT_IDENTITY.md). The processed package and release status are recorded under [`../deployment/microsoft-store/`](../deployment/microsoft-store/).

## Contents

| Path | Purpose |
|---|---|
| `MICROSOFT_IDENTITY.md` | Partner Center package identity |
| `PARTNER_CENTER_CHECKLIST.md` | Historical submission field checklist |
| `copy/listing-en-US.md` | English Store listing copy |
| `copy/license-terms.md` | Product license terms |
| `copy/privacy-policy.md` | Product privacy statement |
| `copy/age-ratings-answers.md` | Age-rating questionnaire record |
| `copy/notes-for-certification.md` | Certification notes |
| `images/branding/tom-avatar.png` | Canonical Store avatar |
| `images/screenshots/` | Store screenshots |
| `images/logos/` | Store tile, box-art, poster, and package artwork |
| `packages/README.md` | Processed APPX identity, SHA-256, and package verification record |

## Artwork generation

Store artwork can be regenerated from repository assets with:

```bash
python store-submission/_generate_assets.py
```

The script uses only repository-relative paths. Pillow is required for image generation.

## Processed release

Microsoft Partner Center successfully processed the version `1.1.0.0` submission on August 7, 2026. The APPX binary is not committed to Git; its exact SHA-256 and embedded identity are retained in the package and deployment records.

Current application development is version `1.2.0` under `app/`. A future Store update must use the existing Partner Center identity, increment the package version, and be verified as a new artifact before submission.
