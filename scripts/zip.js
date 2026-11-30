#!/usr/bin/env node
/*
 * scripts/zip.js
 * Makes the file you upload to a store, in two places (same file):
 *   dist/pureflow-<browser>-<version>.zip    next to the dist/<browser> folder it was made from
 *   store/pureflow-<browser>-<version>.zip   next to the listing text and images
 *
 *   npm run build            -> builds every browser AND makes every zip (uses this file)
 *   npm run zip              -> only Chrome
 *   npm run zip -- edge      -> only Edge (or firefox, or all)
 *
 * Always builds fresh first. Chrome writes a "_metadata" folder into dist/ when you
 * "Load unpacked", and the stores reject a zip that has it, so we never zip an old dist/.
 */
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { build, buildDocs, PLATFORMS } = require("./build");

const ROOT = path.join(__dirname, "..");
// Windows 10+ and macOS have bsdtar, which writes zips with forward-slash paths (stores need that).
const TAR = process.platform === "win32" ? path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe") : "tar";

/** Build one browser fresh, zip it into dist/, copy the zip to store/. Returns the file name. */
function zip(platform) {
  const { version } = JSON.parse(fs.readFileSync(path.join(ROOT, "brand.json"), "utf8"));
  build(platform);
  const src = path.join(ROOT, "dist", platform);
  const name = `pureflow-${platform}-${version}.zip`;
  const out = path.join(ROOT, "dist", name); // beside dist/<browser>, never inside it
  fs.rmSync(out, { force: true });
  if (process.platform === "linux") execFileSync("zip", ["-qr", out, "."], { cwd: src });
  else execFileSync(TAR, ["-a", "-c", "-f", out, "-C", src, ...fs.readdirSync(src)]);
  fs.copyFileSync(out, path.join(ROOT, "store", name));
  return { name, kb: Math.round(fs.statSync(out).size / 1024) };
}

function main() {
  const wanted = process.argv[2] || "chrome";
  const targets = wanted === "all" ? PLATFORMS : [wanted];
  if (!targets.every((p) => PLATFORMS.includes(p))) {
    console.error(`Unknown browser "${wanted}". Use: ${PLATFORMS.join(", ")} or all`);
    process.exit(1);
  }
  if (wanted === "all") buildDocs();
  const made = targets.map(zip);
  console.log("\nReady to upload (same file in dist/ and store/):");
  for (const { name, kb } of made) console.log(`  dist/${name}  (${kb} KB)`);
}

if (require.main === module) main();
module.exports = { zip };
