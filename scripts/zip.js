#!/usr/bin/env node
/*
 * scripts/zip.js
 * Makes the file you upload to a store, in two places (same file):
 *   dist/pureflow-<browser>-<version>.zip    next to the dist/<browser> folder it was made from
 *   store/pureflow-<browser>-<version>.zip   next to the listing text and images
 *
 *   npm run zip              -> Chrome
 *   npm run zip -- edge      -> Edge (or firefox)
 *
 * Always builds fresh first. Chrome writes a "_metadata" folder into dist/ when you
 * "Load unpacked", and the stores reject a zip that has it, so we never zip an old dist/.
 */
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { build, PLATFORMS } = require("./build");

const ROOT = path.join(__dirname, "..");
const platform = process.argv[2] || "chrome";
if (!PLATFORMS.includes(platform)) {
  console.error(`Unknown browser "${platform}". Use: ${PLATFORMS.join(", ")}`);
  process.exit(1);
}
const { version } = JSON.parse(fs.readFileSync(path.join(ROOT, "brand.json"), "utf8"));

build(platform);
const src = path.join(ROOT, "dist", platform);
const name = `pureflow-${platform}-${version}.zip`;
const out = path.join(ROOT, "dist", name);  // beside dist/<browser>, never inside it
fs.rmSync(out, { force: true });

// Windows 10+ and macOS have bsdtar, which writes zips with forward-slash paths (stores need that).
const tar = process.platform === "win32" ? path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe") : "tar";
if (process.platform === "linux") execFileSync("zip", ["-qr", out, "."], { cwd: src });
else execFileSync(tar, ["-a", "-c", "-f", out, "-C", src, ...fs.readdirSync(src)]);

fs.copyFileSync(out, path.join(ROOT, "store", name));
console.log(`ready to upload (${Math.round(fs.statSync(out).size / 1024)} KB):
  dist/${name}
  store/${name}`);
