# ConverzMedia Content Editing Guide

Every piece of visible copy, navigation, SEO metadata, legal text, and media used on this website lives inside **`/content`**. You never need to edit TypeScript or React files to update text, swap images, add FAQs, or launch new verticals.

All JSON files are validated with Zod by **`src/lib/content.ts`**. If a required field is missing or mistyped, the build reports the exact filename and field path.

---

## Complete Page & Section Mapping

| Route | Content File | Key Sections (Top → Bottom) |
| --- | --- | --- |
| Global (Header, Footer, Cookies, WhatsApp, SEO) | `content/site.json` | `brandName`, `tagline`, `logo`, `contact`, `social`, `verticalsSummary`, `nav`, `footer`, `cookieBanner`, `whatsappFloating`, `seo`, `ui` |
| `/` (Home) | `content/pages/home.json` | `seo`, `hero`, `trustStrip`, `services`, `trafficSources`, `verticalsSection`, `process`, `quality`, `reporting`, `partners`, `faq`, `finalCta` |
| `/about` | `content/pages/about.json` | `seo`, `hero`, `story`, `pillars`, `howWeWork`, `values`, `team` (`enabled: false` toggle), `finalCta` |
| `/services` | `content/pages/services.json` | `seo`, `hero`, `subNav`, `cplSection`, `trafficSolutions`, `mediaBuying`, `campaignManagement`, `cpiSection`, `coreCapabilities`, `faq`, `finalCta` |
| `/advertisers` | `content/pages/advertisers.json` | `seo`, `hero`, `benefits`, `whatYouCanBuy`, `onboarding`, `guarantee`, `reporting`, `inquiryForm`, `faq`, `finalCta` |
| `/publishers` | `content/pages/publishers.json` | `seo`, `hero`, `benefits`, `approvedTraffic`, `howItWorks`, `registerForm`, `faq`, `finalCta` |
| `/quality-compliance` | `content/pages/quality-compliance.json` | `seo`, `hero`, `pipeline`, `commitments` (`confirmed: true/false` gate), `publisherStandards`, `reportingTransparency`, `finalCta` |
| `/verticals` | `content/pages/verticals-index.json` | `seo`, `hero`, `faq`, `finalCta` *(cards load automatically from `content/verticals/*.json`)* |
| `/verticals/[slug]` (8 pages) | `content/verticals/*.json` | `slug`, `order`, `category`, `name`, `shortName`, `model`, `color`, `icon`, `cardSummary`, `image`, `seo`, `hero`, `overview`, `leadTypes`, `qualificationFields`, `trafficSources`, `validationSteps`, `idealAdvertisers`, `deliveryOptions`, `complianceNotes`, `faq` |
| `/contact` | `content/pages/contact.json` | `seo`, `hero`, `cards`, `office`, `directInfo`, `form`, `faq` |
| `/go/auto-insurance` | `content/prelanders/auto-insurance.json` | `slug`, `brandName`, `color`, `seo`, `hero`, `benefits`, `howItWorks`, `steps`, `consent`, `thankYou`, `faq` |
| `/go/personal-loans` | `content/prelanders/personal-loans.json` | `slug`, `brandName`, `color`, `seo`, `hero`, `benefits`, `howItWorks`, `steps`, `consent`, `thankYou`, `faq` |
| `/privacy-policy` | `content/legal/privacy-policy.md` | Markdown document rendered via shared `LegalLayout` |
| `/terms-and-conditions` | `content/legal/terms-and-conditions.md` | Markdown document rendered via shared `LegalLayout` |
| `/cookie-policy` | `content/legal/cookie-policy.md` | Markdown document rendered via shared `LegalLayout` |

---

## Plain-English How-To Guides

### 1. Edit text on any page
1. Open the matching file from the table above (for example, `content/pages/home.json`).
2. Change the text inside the quotes next to the key (for example, `"title": "..."`).
3. Keep commas, braces, and quotes intact. Save the file.

### 2. Swap an image or logo in `/content/media`
1. Place the new image file (`.webp`, `.png`, `.jpg`, or `.svg`) inside `content/media/`.
2. Update the matching path in JSON (e.g., `"/media/logo.svg"` or `"/media/hero-pipeline.svg"`).
3. During `npm run dev` and `npm run build`, `scripts/copy-media.mjs` automatically copies `content/media/` into `public/media/`.
4. For vertical detail images, place `{slug}.webp` inside `public/images/verticals/{slug}.webp`.

### 3. Add a new FAQ item
1. Open the page or vertical JSON file.
2. Inside `"faq"` → `"items"` (or `"faq"` array on vertical files), copy the last `{ "question": "...", "answer": "..." }` block, add a comma after the previous one, and edit the text.
3. Both the accordion UI and the `FAQPage` JSON-LD schema update automatically.

### 4. Add a new vertical
1. Copy an existing file inside `content/verticals/` (for example `auto-insurance.json`) to a new name like `content/verticals/solar.json`.
2. Update `slug` (`"solar"`), `order` (`9`), `category` (`"Insurance" | "Finance" | "Consumer" | "Apps"`), `name`, `shortName`, `color`, `icon`, `seo`, and all content fields.
3. Optionally add a matching entry inside `site.json` → `verticalsSummary` so it appears in the header mega-menu.
4. The `/verticals` index, `/verticals/solar` route, homepage grid, and `sitemap.xml` all include it automatically with zero code changes.

### 5. Resolve `TODO:` placeholders
See [CLIENT-TODO.md](../CLIENT-TODO.md) for the complete checklist of items awaiting client or legal confirmation.

### 6. Publish changes live (Redeploy)
```bash
git add content/
git commit -m "Update website content"
git push
```
Vercel automatically detects the push, runs `prebuild` (copying `/content/media` → `/public/media`), validates all content JSONs with Zod, rebuilds static pages, and publishes the updated site.

## How to Add a Case Study (`/case-studies`)
The Case Studies page reads from `/content/pages/case-studies.json` and stays `noindex` while `"published": false`.

To publish real, client-approved case studies:
1. Open `/content/pages/case-studies.json`.
2. Add entries inside the `"caseStudies"` array using this exact shape:
   ```json
   {
     "title": "Short descriptive title",
     "vertical": "Auto Insurance",
     "challenge": "What problem or cap goal the advertiser needed to solve.",
     "approach": "Traffic channels, filters, and validation steps used.",
     "results": "Verified, client-approved outcomes.",
     "date": "Month YYYY"
   }
   ```
3. Change `"published": false` to `"published": true`.
4. Commit and push — `/case-studies` will automatically switch to `index, follow` and display your published cards instead of the "Coming soon" placeholders.
