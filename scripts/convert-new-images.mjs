import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ARTIFACT_DIR = "C:/Users/Vansh/.gemini/antigravity/brain/087b484d-ad42-40aa-af32-a523ebb1e3a4";
const OUT_DIR = path.join(process.cwd(), "content", "media");

const ITEMS = [
  { src: "converzmedia_office_team_1798283503023.jpg", out: "home-hero.webp", width: 2000 },
  { src: "converzmedia_luxury_reception_1798283488197.jpg", out: "about-hero.webp", width: 2000 },
  { src: "converz_office_hero_1798283491920.jpg", out: "team-work.webp", width: 2000 },
  { src: "analytics_laptop_editorial_v2_1798283544277.jpg", out: "dashboard.webp", width: 2000 },
  { src: "media_buyer_workspace_1798283512969.jpg", out: "media-buying.webp", width: 2000 },
  { src: "affiliate_manager_video_call_1798283564264.jpg", out: "publisher-call.webp", width: 2000 },
  { src: "lead_validation_analyst_orange_1798283571842.jpg", out: "quality.webp", width: 2000 },
  { src: "smartphone_social_orange_editorial_1798283575040.jpg", out: "channel-social.webp", width: 1200 },
  { src: "golden_hour_dark_sedan_1798283652300.jpg", out: "vertical-auto-insurance.webp", width: 1200 },
  { src: "modern_luxury_house_warm_dusk_1798283726562.jpg", out: "vertical-home-insurance.webp", width: 1200 },
  { src: "gold_coins_editorial_macro_1798283658338.jpg", out: "vertical-loans.webp", width: 1200 },
  { src: "matte_black_metal_card_warm_editorial_1798283663386.jpg", out: "vertical-debt-relief.webp", width: 1200 },
];

async function convertOne(item) {
  const input = path.join(ARTIFACT_DIR, item.src);
  const output = path.join(OUT_DIR, item.out);

  let quality = 82;
  let buf;
  while (quality >= 48) {
    buf = await sharp(input)
      .resize({ width: item.width, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer();
    if (buf.length <= 295 * 1024) break;
    quality -= 6;
  }

  fs.writeFileSync(output, buf);
  console.log(`${item.out} -> ${(buf.length / 1024).toFixed(1)} KB (q=${quality})`);
}

async function main() {
  for (const item of ITEMS) {
    await convertOne(item);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
