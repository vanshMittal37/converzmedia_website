# ConverzMedia — Client Input Checklist (`TODO:` Items)

Every fact, legal disclosure, contact handle, or unconfirmed operational detail in the `/content` folder is marked with `TODO:` so nothing unverified goes live by accident. Review and resolve each item below before launching to production.

---

## 1. Global Site Settings (`/content/site.json`)
- [ ] `contact.phone` — Replace `"TODO: +1 (XXX) XXX-XXXX"` with official US phone number.
- [ ] `contact.whatsapp` — Replace `"TODO: +1XXXXXXXXXX"` with official WhatsApp number (also activates the bottom-right floating WhatsApp button).
- [ ] `contact.address` — Replace with registered US mailing address (`Street, City, State ZIP`).
- [ ] `social[0].href` — Official LinkedIn company URL.
- [ ] `social[1].href` — Official Instagram profile URL.
- [ ] `social[2].href` — Official Facebook page URL.
- [ ] `social[3].href` — Official WhatsApp `https://wa.me/...` link.
- [ ] `cookieBanner.gtmId` — Replace `"TODO: GTM-XXXXXXX"` with your Google Tag Manager container ID (or set `NEXT_PUBLIC_GTM_ID` in Vercel).

---

## 2. Legal Documents (`/content/legal/*.md`)
> **All three files are drafts and MUST be reviewed by qualified US legal counsel before launch.**

- [ ] **Privacy Policy (`privacy-policy.md`)**
  - Insert effective date (`Last Updated`).
  - Insert registered legal entity name & US mailing address.
  - Confirm dedicated privacy email (currently points to `partners@converzmedia.com`) & phone number.
  - Have legal counsel finalize CCPA/CPRA, state privacy, and TCPA disclosure wording.
- [ ] **Terms & Conditions (`terms-and-conditions.md`)**
  - Insert effective date, legal entity name, and mailing address.
  - Confirm liability cap (`$100 USD` placeholder).
  - Insert governing law state & county/venue.
- [ ] **Cookie Policy (`cookie-policy.md`)**
  - Insert effective date, legal entity name, and mailing address.
  - Confirm GA4 retention period & whether Meta Pixel is active at launch.

---

## 3. Page Content Files (`/content/pages/*.json`)

### Home (`home.json`)
- [ ] Trust strip `TCPA-Conscious Consent` — confirm exact legal phrasing.
- [ ] Primary CPL `Exclusive & Shared Options` — confirm whether both delivery types are offered across all verticals.
- [ ] Lead Quality checklist notes — confirm exact consent-capture workflow, deduplication window, phone/email verification APIs, geo/IP screening, and fraud-screening tools.
- [ ] FAQ #3 (`Are leads delivered exclusively or shared?`) — replace `TODO:` with final answer.

### About (`about.json`)
- [ ] `story.draftNote` — review founding story, mission phrasing, and leadership background.
- [ ] `team` — set `enabled: true` only after supplying real names, roles, bios, and headshots.

### Services (`services.json`)
- [ ] `cplSection.leadTypes[]` — confirm exclusive, shared, and minimum filter thresholds per vertical.
- [ ] `cplSection.deliveryMethods[]` — confirm active ping-post specs, email SLA/format, API docs, and supported CRMs.

### Advertisers (`advertisers.json`)
- [ ] `whatYouCanBuy.confirmNote` — confirm exact filter availability (age brackets, credit tiers, homeowner rules) per vertical.
- [ ] `guarantee.confirmNote` — supply final lead return window (e.g., 7/14/30 days), replacement vs. credit policy, and eligible rejection criteria.

### Publishers (`publishers.json`)
- [ ] `benefits` — confirm payment terms (e.g., Net-15 / Net-30), payout methods, and tracking platform name.
- [ ] `approvedTraffic.confirmNote` — confirm prohibited traffic rules and any offer-specific exceptions.
- [ ] FAQ #3 (`Which payment terms do you offer?`) — replace `TODO:` with final wording.

### Quality & Compliance (`quality-compliance.json`)
- [ ] `pipeline.steps[]` — confirm exact tools/practices for consent capture, real-time checks, dedupe window, fraud screening, and returns.
- [ ] `commitments.items[]` — flip `confirmed: true` **only** on items verified by legal/ops (`tcpa`, `can-spam`, `dnc`, `state-rules`, `data-privacy`). Currently all 5 are `confirmed: false` so none display publicly until approved.

### Contact (`contact.json`)
- [ ] `office.addressValue` — insert registered US office address.
- [ ] `office.hoursValue` — confirm official business hours.

---

## 4. Vertical Detail Pages (`/content/verticals/*.json`)
Each vertical file has a `confirmNote` field:
- [ ] `auto-insurance.json` — auto lead fields, exclusive/shared options, TCPA consent wording.
- [ ] `home-insurance.json` — supported home service sub-verticals, homeowner filters, TCPA wording.
- [ ] `education.json` — supported program categories, accreditation restrictions, compliance wording.
- [ ] `loans.json` — supported loan types, state exclusions, credit-tier brackets, regulatory wording.
- [ ] `debt-relief.json` — minimum debt thresholds, permitted states, disclosure wording.
- [ ] `sweepstakes.json` — official-rules review workflow & SOI/DOI requirements.
- [ ] `gaming.json` — supported MMPs (e.g., AppsFlyer, Adjust, Branch) & CPL vs. CPI events.
- [ ] `app-installs.json` — supported MMPs, minimum CPI test budgets, fraud-blocking tools.

---

## 5. Pre-Landers (`/content/prelanders/*.json`)
- [ ] `auto-insurance.json` — **`consent.text`**: Client legal counsel must supply final TCPA consent wording. Confirm consumer brand name (`brandName`).
- [ ] `personal-loans.json` — **`consent.text`**: Client legal counsel must supply final TCPA consent wording. Confirm consumer brand name (`brandName`).

---

## 6. Optional Media Assets
- [ ] Swap placeholder logo wordmark or `/content/media/logo.svg` with final brand SVG/PNG.
- [ ] Upload real WebP images to `/public/images/verticals/{slug}.webp` (pages gracefully show styled placeholders until uploaded).
- [ ] Optional: add `/content/media/hero.webm` + `/content/media/hero.mp4` and set `hero.video.enabled: true` in `content/pages/home.json`.
