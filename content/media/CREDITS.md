# Media Credits & Asset Inventory (`/content/media/`)

All media files in this directory are copied automatically to `/public/media/` during `npm run dev` and `npm run build` by `scripts/copy-media.mjs`.

## Local Generated Editorial Assets (Commercial Use — Original AI-Generated)

| File | Usage | Source |
| --- | --- | --- |
| `hero-home.jpg` | Home hero backdrop & vertical editorial backdrop | Original generated asset via Gemini image-generator (no watermarks, no brand logos) |
| `hero-about.jpg` | About hero backdrop & Home sticky-story visual | Original generated asset via Gemini image-generator |
| `hero-services.jpg` | Services hero backdrop, Traffic Solutions band & CPI card | Original generated asset via Gemini image-generator |
| `hero-advertisers.jpg` | Advertisers hero backdrop & Home Advertisers panel | Original generated asset via Gemini image-generator |
| `hero-publishers.jpg` | Publishers hero backdrop & Home Publishers panel | Original generated asset via Gemini image-generator |
| `hero-quality.jpg` | Quality & Compliance hero backdrop & Validation panel | Original generated asset via Gemini image-generator |
| `hero-contact.jpg` | Contact hero backdrop & About collage | Original generated asset via Gemini image-generator |
| `team-collab.jpg` | Home CPL bento card, About collage & Services split band | Original generated asset via Gemini image-generator |

## New Branded `converz MEDIA` Office Assets (9/9 Complete — Verified)

| File | Usage | Source |
| --- | --- | --- |
| `brand-home-hero.jpg` | Home hero backdrop, Final CTA band & Verticals index hero | Original generated asset (`converz MEDIA` office dusk wide shot, verified crisp logo) |
| `brand-reception.jpg` | About hero backdrop & Contact hero backdrop | Original generated asset (`converz MEDIA` black slatted reception & marble desk, verified) |
| `brand-team.jpg` | Home team/story, About team & Services split | Original generated asset (5 Indian team members + `Connect. Convert. Grow.` wall, verified) |
| `brand-dashboard.jpg` | Home & Services reporting sections | Original generated asset (laptop abstract charts + `converz MEDIA` mug, verified) |
| `brand-media-buying.jpg` | Services hero & Media Buying section | Original generated asset (dual-monitor media buyer + illuminated wall logo, verified) |
| `brand-meeting.jpg` | Advertisers hero & partnership cards | Original generated asset (glass meeting room + vinyl logo, verified) |
| `brand-publishers.jpg` | Publishers hero & affiliate call section | Original generated asset (affiliate manager video call + wall logo, verified) |
| `brand-quality.jpg` | Quality & Compliance hero & validation | Original generated asset (analyst + glowing shield/checks, zero text, verified) |
| `brand-call-center.jpg` | Advertisers validation / call center section | Original generated asset (4 headset specialists + wall logo, verified) |

## New Vertical Editorial Assets (7/8 Complete — 1 Pending 503 Capacity)

| File | Status | Source |
| --- | --- | --- |
| `vertical-auto-insurance.jpg` | Complete & verified | Smiling driver with car keys beside unbranded silver sedan |
| `vertical-home-insurance.jpg` | Complete & verified | Family of four in front of modern suburban American home |
| `vertical-education.jpg` | Complete & verified | Diverse university students walking on modern campus |
| `vertical-loans.jpg` | Complete & verified | Smiling young couple signing abstract loan papers with advisor |
| `vertical-debt-relief.jpg` | Complete & verified | Relieved adult smiling at bright white home desk with organized folders |
| `vertical-sweepstakes.jpg` | Pending (HTTP 503 capacity) | Fallback: `brand-dashboard.jpg` |
| `vertical-gaming.jpg` | Complete & verified | Smiling young gamer with unbranded wireless controller & LED desk |
| `vertical-app-installs.jpg` | Complete & verified | Smiling young adult tapping smartphone with abstract cyan/blue app icons |

## Brand Vector & Client Assets

| File | Usage |
| --- | --- |
| `instagram-qr.jpg` | Client-supplied Instagram QR code (Footer & Contact page) |
| `logo.svg` | Primary ConverzMedia logo (light surfaces) |
| `logo-light.svg` | ConverzMedia logo (dark navy surfaces) |
| `og-default.svg` | Default Open Graph fallback artwork |
| `hero-pipeline.svg` | Fallback hero poster / lead flow diagram |

## Swapping Vertical & Section Photos
To replace any vertical's editorial photo with a dedicated WebP (max 2000px wide, under 300 KB):
1. Add the file to `/public/images/verticals/{slug}.webp` (or `/content/media/`).
2. Update the image path inside the matching `/content/verticals/{slug}.json` or `/content/pages/*.json` file.
3. Update this credits table with the photographer name and license source (e.g., Unsplash / Pexels / licensed shoot).
