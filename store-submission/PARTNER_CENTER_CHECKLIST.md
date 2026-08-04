# Partner Center — ready answers (Tom's Internet Guide)

Use this while filling the Microsoft Store submission. Pricing and product rules below are final unless you change them.

## Product rules (locked)

| Item | Value |
|------|--------|
| Price | **$5.99** USD (base), paid |
| License | **Lifetime access** (one-time purchase) |
| Ads | **None** |
| Account / sign-in | **Not required** |
| Updates | **Included** with purchase (no extra fee) |
| Content | All lessons **local in the package** (no public free website) |
| In-app purchases | **None** |
| Free trial | **No** |

## 1. Pricing and availability

| Field | Enter |
|-------|--------|
| Markets | All markets you are allowed to sell in (default All is fine unless Partner Center restricts any) |
| Discoverability | **Available in Microsoft Store** |
| Pricing | **Paid** → **$5.99** |
| Free trial | **No** |
| Sale / schedule | Leave default unless you want a launch promo |
| Organizational licensing | Optional; leave off unless you sell to orgs |

## 2. Properties

| Field | Enter |
|-------|--------|
| Category | **Education** |
| Subcategory | **Learning tools** (or closest available Education subcategory) |
| Secondary category | Optional: **Lifestyle** |
| Does this product access, collect, or transmit personal information? | **No** (progress stays on-device; no account; no cloud sync; no analytics SDK) |
| Privacy policy URL | Not required if answer above is No. Still prepared: host `copy/privacy-policy.md` as a public HTML page later if you want one. |
| Website | Optional |
| Support contact | Your Partner Center / publisher support email |
| Contact details | Required for company accounts — use your registered publisher info |

### Product declarations

| Declaration | Answer |
|-------------|--------|
| Depends on non-Microsoft drivers or NT services | **No** |
| Tested for accessibility guidelines | Optional; say **Yes** only if you verified (app has large text, high contrast, reduced motion, read-aloud) |
| Supports pen and ink | **No** (unless you tested) |

### System requirements (suggested)

- Keyboard: recommended  
- Mouse: recommended  
- Touch screen: optional  
- Microphone: optional (only if user turns on read-aloud / speech — Windows TTS is local)

Minimum: Windows 10 version 17763 or later (adjust to match the built package).

## 3. Age ratings

Complete **every** questionnaire question. Suggested honest answers for this app:

- No user-generated content shared online  
- No online multiplayer / chat  
- No uncontrolled internet browsing inside the app (lessons are local)  
- Educational discussion of scams/passwords/privacy in plain language — not graphic violence, not sexual content, not gambling  
- No alcohol/tobacco/drugs promotion  

Expected rating band: typically **Everyone** / low age (exact IARC result depends on Partner Center form).

Pasteable guide: `copy/age-ratings-answers.md`

## 4. Packages

Drag this file into Partner Center → Packages:

`store-submission/packages/ForgeFrontSystems.Tomsinternetguide_1.1.0.0_x64.appx`

Identity embedded (matches Product identity page):

- Name: `ForgeFrontSystems.Tomsinternetguide`
- Publisher: `CN=8E906094-1F36-496B-A889-858E25A1FCB3`
- Publisher display name: `ForgeFront Systems`
- Version: `1.1.0.0` (x64)
- Unsigned Store build (Partner Center signs)

Also declare restricted capability **`runFullTrust`** in Submission options (Electron host).

## 5. Store listings (English — United States)

All paste text is in `copy/listing-en-US.md`.

Images to upload (already sized):

**Screenshots (Desktop)** — folder `images/screenshots/`  
1. `01-desktop-dashboard-1920x1080.png`  
2. `02-desktop-home-1920x1080.png`  
3. `03-quiz-helper-1920x1080.png`  
4. `04-product-design-1920x1080.png`  

**Store logos** — folder `images/logos/`  
- `app-tile-300x300.png` (1:1 app tile)  
- `box-art-1x1-1080.png` or `box-art-1x1-2160.png` (1:1 box art)  
- `poster-2x3-1440x2160.png` (2:3 poster, recommended)

## 6. Submission options

| Field | Enter |
|-------|--------|
| Notes for certification | See `copy/notes-for-certification.md` |
| Restricted capabilities | Only if the package declares any; explain each |
| Publishing hold | Optional |

## Drag-and-drop order

1. Reserve name: **Tom's Internet Guide** (exact)  
2. Fill Pricing → Properties → Age ratings using this file  
3. Upload listing text + images from `store-submission/`  
4. Upload Store package (when ready)  
5. Submit for certification  

Do **not** submit without a validated package.
