# Microsoft Store submission pack

Everything Partner Center needs for listing copy, pricing answers, age ratings, license/privacy text, and Store-sized images.

## Locked product offer

- **$5.99** one-time  
- **Lifetime access**  
- **No ads**  
- **No account**  
- **Updates included**  
- Lessons **local in package** (no public free website)

## Folders

| Path | Use |
|------|-----|
| `PARTNER_CENTER_CHECKLIST.md` | Fill Partner Center page-by-page |
| `copy/listing-en-US.md` | Paste Store listing text |
| `copy/license-terms.md` | Required license terms |
| `copy/privacy-policy.md` | Optional hostable policy (not required if “no personal info transmitted”) |
| `copy/age-ratings-answers.md` | Questionnaire guidance |
| `copy/notes-for-certification.md` | Cert notes |
| `images/branding/tom-avatar.png` | New Store Tom avatar (replaceable) |
| `images/screenshots/` | 4× 1920×1080 Desktop screenshots |
| `images/logos/` | 300×300 tile, 1:1 box art, 2:3 poster |

## Ready vs blocked

| Item | Status |
|------|--------|
| Microsoft identity | Ready — see `MICROSOFT_IDENTITY.md` |
| Listing text | Ready |
| Pricing answers ($5.99 lifetime) | Ready |
| Age ratings guidance | Ready |
| License terms | Ready |
| Screenshots (Desktop) | Ready |
| Store logos | Ready |
| `.appx` package | Ready locally — `packages/ForgeFrontSystems.Tomsinternetguide_1.1.0.0_x64.appx` |

## Drag-and-drop now

1. Open Partner Center → product → submission  
2. Pricing & availability → Paid **$5.99**, no trial  
3. Properties / age ratings from checklist  
4. Store listing → paste `copy/listing-en-US.md` + upload `images/`  
5. Packages → drag `packages/ForgeFrontSystems.Tomsinternetguide_1.1.0.0_x64.appx`  
6. Declare **runFullTrust** if asked; paste `copy/notes-for-certification.md`  
7. Submit for certification  
