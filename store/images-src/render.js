#!/usr/bin/env node
/*
 * store/images-src/render.js
 * Turns the HTML in this folder into the 1280 x 800 store screenshots, using Chrome or
 * Edge in headless mode (no extra packages). Needs internet once, for the handwriting font.
 *
 *   node store/images-src/render.js
 */
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const ROOT = path.join(__dirname, "..", "..");
const SHOTS = [
  { page: "buttons.html", out: ["store/images/pureflow-screenshot-2-every-button-1280x800.png", "src/welcome/every-button.png"] },
  { page: "screenshots.html?s=every-website", out: ["store/images/pureflow-screenshot-3-every-website-1280x800.png"] },
  { page: "screenshots.html?s=how-to-use", out: ["store/images/pureflow-screenshot-5-how-to-use-1280x800.png"] },
];
const BROWSERS = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const browser = BROWSERS.find((b) => fs.existsSync(b));
if (!browser) {
  console.error("Chrome or Edge not found. Set CHROME=/path/to/chrome and try again.");
  process.exit(1);
}
for (const { page, out } of SHOTS) {
  const [file, query = ""] = page.split("?");
  const url = pathToFileURL(path.join(__dirname, file)).href + (query ? `?${query}` : "");
  const first = path.join(ROOT, out[0]);
  execFileSync(browser, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--virtual-time-budget=8000", "--window-size=1280,800", `--screenshot=${first}`, url], { stdio: "ignore" });
  for (const copy of out.slice(1)) fs.copyFileSync(first, path.join(ROOT, copy));
  out.forEach((o) => console.log("wrote " + o));
}
