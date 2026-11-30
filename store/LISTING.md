# PureFlow: Chrome Web Store listing

Copy each part into the matching field in the Chrome Web Store Developer Dashboard.
The word "YouTube" is used in only one public place: the "not affiliated" line.

Upload file: `store/pureflow-chrome-<version>.zip`

---

## 1. Store listing tab

**Name** (comes from the manifest)
```
PureFlow - Ad Blocker & Focus Mode
```

**Summary** (comes from the manifest, 115 of 132 characters)
```
Block video ads, skip sponsors and hide Shorts. Ad-free, distraction-free watching that is light, fast and private.
```

**Description** (paste as is)
```
PureFlow makes watching videos calm again. No ads, fewer distractions, and nothing about you ever leaves your browser.

NEW IN v2.0.0
• The floating PureFlow button: speed, quality, screenshot, repeat a part, focus and all settings in one row on the video
• No ads on every website, not only on videos. One switch per site if a page needs its ads
• Pick your picture quality (144p to 8K), and every video starts in it
• No black screen between videos: the next one plays right away
• Save a screenshot (Shift+S) and repeat part of a video (Shift+L)
• Volume with the mouse wheel (optional)
• After installing, a short welcome page shows you how everything works

WHAT IT DOES
• Blocks video ads, banner ads and sponsored cards
• If an ad still slips in, it is muted at once and skipped
• Focus mode: hide Shorts, comments, recommendations and end-of-video suggestions
• Playback speed from 1x to 3x, applied the moment you tap it
• Skip sponsor parts inside videos (optional)
• Support creators: allow ads on channels you choose
• See how many ads were blocked and how much time you saved
• Light and dark mode, plus a friendly greeting with your name

HOW TO USE
1. Click "Add to Chrome", then "Add extension". A welcome page opens and shows you around.
2. Click the puzzle icon at the top right of Chrome and pin PureFlow.
3. Open any video or website. Ads are blocked straight away, nothing to set up.
4. On a video, tap the round PureFlow button (bottom right) for speed, quality, screenshot and more.
5. Want to support a creator? Open one of their videos, click the PureFlow icon and switch on "Allow ads on this channel".
6. Need a break? Use the switch at the top of the popup to pause PureFlow.
7. See the guide again any time: PureFlow icon → "What's new and how to use".

LIGHT AND FAST
PureFlow uses Chrome's built-in blocking engine, so pages load faster, not slower. On videos, its extra tools only run while a video is open.

PRIVATE BY DESIGN
• No account, no tracking, no analytics
• Your settings and stats stay in your browser
• On other websites, blocking happens inside your browser. The pages you visit are never sent or stored anywhere
• Sponsor skip is off until you turn it on. When on, it sends only a 4-character code to SponsorBlock, never the video or anything about you

CREDITS
Sponsor segment data from SponsorBlock (sponsor.ajay.app), licensed CC BY-NC-SA 4.0.

PureFlow is an independent project. Not affiliated with, endorsed by, or sponsored by YouTube or Google LLC. YouTube is a trademark of Google LLC.
```

**Category:** Tools
**Language:** English

**Images** (all in `store/images/`, already the exact sizes Google asks for)

| Store field | File | Size |
|---|---|---|
| Store icon | `pureflow-store-icon-128x128.png` | 128 x 128 |
| Screenshot 1 | `pureflow-screenshot-1-ad-free-1280x800.png` | 1280 x 800 |
| Screenshot 2 | `pureflow-screenshot-2-every-button-1280x800.png` | 1280 x 800 |
| Screenshot 3 | `pureflow-screenshot-3-every-website-1280x800.png` | 1280 x 800 |
| Screenshot 4 | `pureflow-screenshot-4-focus-mode-1280x800.png` | 1280 x 800 |
| Screenshot 5 | `pureflow-screenshot-5-how-to-use-1280x800.png` | 1280 x 800 |
| Small promo tile | `pureflow-small-promo-tile-440x280.png` | 440 x 280 |
| Marquee promo tile | `pureflow-marquee-promo-tile-1400x560.png` | 1400 x 560 |

Upload the screenshots in this order (1 to 5). The first one is what people see first.

**Additional fields**
- Official URL: leave empty, or your site (dineshshinde.com) if it is verified in Search Console
- Homepage URL: the public guide, `docs/index.html` (e.g. https://dineshdcshinde.github.io/PureFlow/ once GitHub Pages is on)
- Support URL: https://github.com/dineshdcshinde/PureFlow/issues

---

## 2. Privacy practices tab

These answers go only to Google's reviewers, not the public page. They must name the site
PureFlow runs on, so the domain `youtube.com` appears here. Leave it, it is required to be accurate.

**Single purpose**
```
PureFlow is an ad blocker: it removes ads and distractions while you watch videos and browse the web. On youtube.com it removes video ads and optional distractions (Shorts, comments, recommendations) and adds simple playback controls; on other websites it blocks ad servers and hides empty ad boxes using the public EasyList.
```

**Permission justifications** (v2.0.0 asks for all websites and activeTab. Both are new since 1.0.0, so fill in every row.)
| Permission | Paste this |
|---|---|
| declarativeNetRequest | Blocks requests to known ad servers (YouTube ad servers and the public EasyList) using Chrome's built-in rule engine. Also lets ads through on channels and websites the user chooses to allow. |
| scripting | Starts PureFlow in tabs that were already open when it was installed or switched on, and hides ad boxes on a website right away when the user turns blocking on for it, without a reload. |
| storage | Saves the user's settings (on/off, focus mode, speed, quality, sites where ads are allowed) and local stats (ads blocked, time saved). |
| activeTab | When the user opens the popup, reads the current tab's address to show the "Block ads on this site" switch for that site, and reloads that tab when the user turns blocking off for it. |
| Host permission (all websites) | Needed to block ads on every website the user visits, not only YouTube: ad-server requests are blocked and empty ad boxes are hidden on the page. Everything happens inside the browser; no page content or browsing history is collected or sent anywhere. Users can turn this off per site or completely. |

**Remote code:** No, I am not using remote code.

**Data usage:** tick only
- [x] Website content (only when the optional "Skip sponsor parts" setting is on: the first 4 characters of a SHA-256 hash of the video id are sent to SponsorBlock. Off by default.)

Leave everything else unticked. The optional first name never leaves the computer, so it is not "collected". The same goes for website addresses: PureFlow uses a site's name only on the computer, to pick that site's ad-box rules, and never sends or stores the pages you visit.

**Certify all three boxes** (not selling data, not using it for other purposes, not for credit/lending).

**Privacy policy URL:** https://dineshdcshinde.github.io/PureFlow/privacy.html (once GitHub Pages is on, see `store/README.md`).

---

## 3. Distribution tab
- Visibility: Public
- Regions: All regions
- Price: Free
