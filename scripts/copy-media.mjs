import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const sourceDir = path.join(rootDir, "content", "media");
const targetDir = path.join(rootDir, "public", "media");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDirectory(src, dest) {
  ensureDir(dest);
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

try {
  if (fs.existsSync(targetDir)) {
    fs.rmSync(targetDir, { recursive: true, force: true });
  }
  if (!fs.existsSync(sourceDir)) {
    console.warn("[copy-media] /content/media does not exist yet; skipping copy.");
    ensureDir(targetDir);
    process.exit(0);
  }
  copyDirectory(sourceDir, targetDir);
  console.log("[copy-media] Synced /content/media -> /public/media");
} catch (error) {
  console.error("[copy-media] Failed to sync media directory:", error);
  process.exit(1);
}
