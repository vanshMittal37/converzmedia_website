import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const MEDIA_DIR = path.join(process.cwd(), "content", "media");
const PREVIEW_PATH = path.join(
  "C:/Users/Vansh/.gemini/antigravity/brain/087b484d-ad42-40aa-af32-a523ebb1e3a4",
  "logo-orange-preview.png"
);

// Gradient endpoints: #F7A23B -> #E8661A
const GRAD_START = { r: 247, g: 162, b: 59 };
const GRAD_END = { r: 232, g: 102, b: 26 };

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function lerp(a, b, t) {
  return Math.round(a + (b - a) * t);
}

/**
 * Recolor blue pixels (including anti-aliased edges) to the orange gradient
 * while preserving pure white pixels and full alpha transparency.
 */
async function recolorToOrange(inputPath, outputPath, opts = { pureIcon: false }) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const out = Buffer.from(data);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];

      if (a === 0) continue;

      // Smooth diagonal gradient factor
      const gt = clamp01((x / width) * 0.55 + (y / height) * 0.45);
      const or = lerp(GRAD_START.r, GRAD_END.r, gt);
      const og = lerp(GRAD_START.g, GRAD_END.g, gt);
      const ob = lerp(GRAD_START.b, GRAD_END.b, gt);

      if (opts.pureIcon) {
        out[i] = or;
        out[i + 1] = og;
        out[i + 2] = ob;
        out[i + 3] = a;
        continue;
      }

      // On the full logo, blend smoothly between white text and blue brand shapes
      // Blue pixels have high (b - r); white pixels have b ~= r.
      const blueStrength = clamp01((b - r - 6) / 60);

      // Keep crisp white pixels white; recolor blue pixels & anti-aliased fringes
      out[i] = lerp(r > 180 ? 255 : r, or, blueStrength);
      out[i + 1] = lerp(g > 180 ? 255 : g, og, blueStrength);
      out[i + 2] = lerp(b > 180 ? 255 : b, ob, blueStrength);
      out[i + 3] = a;
    }
  }

  await sharp(out, { raw: { width, height, channels } })
    .png()
    .toFile(outputPath);

  console.log(`Saved ${outputPath} (${width}x${height})`);
}

/**
 * Build a multi-resolution Windows ICO file containing PNG-encoded 16x16, 32x32, 48x48 icons.
 */
function buildIco(pngBuffers) {
  const count = pngBuffers.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let offset = headerSize + dirEntrySize * count;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(count, 4);

  const entries = [];
  for (const { size, buf } of pngBuffers) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
    entry.writeUInt8(0, 2); // palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // planes
    entry.writeUInt16LE(32, 6); // bit count
    entry.writeUInt32LE(buf.length, 8); // bytes in res
    entry.writeUInt32LE(offset, 12); // image offset
    entries.push(entry);
    offset += buf.length;
  }

  return Buffer.concat([header, ...entries, ...pngBuffers.map((p) => p.buf)]);
}

async function main() {
  const fullSrc = path.join(MEDIA_DIR, "logo-full.png");
  const iconSrc = path.join(MEDIA_DIR, "logo-icon.png");
  const fullOut = path.join(MEDIA_DIR, "logo-full-orange.png");
  const iconOut = path.join(MEDIA_DIR, "logo-icon-orange.png");

  // 1. Recolor full logo and icon
  await recolorToOrange(fullSrc, fullOut, { pureIcon: false });
  await recolorToOrange(iconSrc, iconOut, { pureIcon: true });

  // 2. Generate icon-512.png (transparent, square)
  await sharp(iconOut)
    .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(MEDIA_DIR, "icon-512.png"));
  console.log("Saved content/media/icon-512.png");

  // 3. Generate apple-touch-icon.png (180x180 on #0E0E10 dark surface)
  const appleIconInner = await sharp(iconOut)
    .resize(124, 124, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  await sharp({
    create: { width: 180, height: 180, channels: 4, background: { r: 14, g: 14, b: 16, alpha: 1 } },
  })
    .composite([{ input: appleIconInner, gravity: "center" }])
    .png()
    .toFile(path.join(MEDIA_DIR, "apple-touch-icon.png"));
  console.log("Saved content/media/apple-touch-icon.png");

  // 4. Generate favicon.ico (16/32/48)
  const icoSizes = [16, 32, 48];
  const icoPngs = [];
  for (const size of icoSizes) {
    const buf = await sharp(iconOut)
      .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    icoPngs.push({ size, buf });
  }
  fs.writeFileSync(path.join(MEDIA_DIR, "favicon.ico"), buildIco(icoPngs));
  console.log("Saved content/media/favicon.ico (16/32/48)");

  // 5. Generate preview image on #0E0E10 dark background showing full logo + favicon sizes
  const fullPreview = await sharp(fullOut).resize({ width: 520 }).png().toBuffer();
  const icon48 = await sharp(iconOut).resize(48, 48).png().toBuffer();
  const icon32 = await sharp(iconOut).resize(32, 32).png().toBuffer();
  const icon16 = await sharp(iconOut).resize(16, 16).png().toBuffer();
  const iconBadge = await sharp(path.join(MEDIA_DIR, "apple-touch-icon.png"))
    .resize(96, 96)
    .png()
    .toBuffer();

  await sharp({
    create: { width: 920, height: 320, channels: 4, background: { r: 14, g: 14, b: 16, alpha: 1 } },
  })
    .composite([
      { input: fullPreview, left: 60, top: 86 },
      { input: iconBadge, left: 680, top: 64 },
      { input: icon48, left: 680, top: 196 },
      { input: icon32, left: 744, top: 204 },
      { input: icon16, left: 792, top: 212 },
    ])
    .png()
    .toFile(PREVIEW_PATH);
  console.log("Saved preview to " + PREVIEW_PATH);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
