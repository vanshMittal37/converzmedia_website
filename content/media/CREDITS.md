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

## Brand Vector Graphics (Created In-House)

| File | Usage |
| --- | --- |
| `logo.svg` | Primary ConverzMedia logo (light surfaces) |
| `logo-light.svg` | ConverzMedia logo (dark navy surfaces) |
| `og-default.svg` | Default Open Graph fallback artwork |
| `hero-pipeline.svg` | Fallback hero poster / lead flow diagram |

## Swapping Vertical & Section Photos
To replace any vertical's editorial photo with a dedicated WebP (max 2000px wide, under 300 KB):
1. Add the file to `/public/images/verticals/{slug}.webp` (or `/content/media/`).
2. Update the image path inside the matching `/content/verticals/{slug}.json` or `/content/pages/*.json` file.
3. Update this credits table with the photographer name and license source (e.g., Unsplash / Pexels / licensed shoot).
