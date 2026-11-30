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
Watch videos without ads and without distractions. Browse every website without ads too.

PureFlow is free, simple and private. Install it, open a video or any website, and the ads are gone. Nothing to set up.

NEW IN v2.0.0

✓ The PureFlow button
A small round button on every video. Tap it for speed, picture quality, screenshot, repeat a part, focus mode and all settings, in one row. Drag it anywhere you like.

✓ No ads on every website
News sites, blogs, recipe pages: banner and pop-up ads are removed there too, not only on videos. If a site ever looks broken, switch PureFlow off for just that site.

✓ Choose your picture quality
Every video starts in the quality you pick, from 144p up to 8K.

✓ No black screen between videos
The next video starts right away. No more waiting on a countdown.

✓ Screenshot and repeat
Save the picture on screen in one click (Shift+S), or repeat one part of a video again and again (Shift+L). Great for songs, workouts and lessons.

✓ Volume with the mouse wheel (optional)
Scroll over the video to make it louder or quieter.

✓ A short welcome page
After installing, a simple page shows you how everything works.

WHAT YOU GET

✓ No ads
Video ads, banner ads and pop-up ads are removed. If one ever sneaks through, PureFlow mutes it and skips it for you.

✓ Focus mode
Hide Shorts, comments and suggested videos with one tap. Watch the video you came for, then get on with your day.

✓ Faster playback
Speed up any video, from 1x to 3x. Great for lessons, podcasts and long videos.

✓ Skip sponsor talk (optional)
Jump past the "this video is sponsored by…" parts automatically. Turn it on only if you want it.

✓ Support creators you love
Want to help a favourite channel? Allow ads on just that channel with one switch.

✓ See your savings
PureFlow shows how many ads it blocked and how much time you saved.

HOW TO START

1. Click "Add to Chrome", then "Add extension". A welcome page opens and shows you around.
2. Click the puzzle icon at the top right of Chrome (next to your profile picture) and pin PureFlow.
3. Open any video or website. That's it, the ads are gone.
4. On a video, tap the round PureFlow button at the bottom right for speed, quality, screenshot and more.

YOUR PRIVACY

• No sign-up, no account
• We don't track you or collect your data
• Your settings stay on your computer
• On other websites, blocking happens inside your browser. The pages you visit are never sent or stored anywhere

Light and fast. PureFlow uses Chrome's built-in blocking engine, so pages load faster, not slower.

QUESTIONS

Is it free? Yes, 100% free.
Do I need to set anything up? No. It works the moment you install it.
Can I pause it? Yes. Use the switch at the top of the PureFlow window.
A website looks broken? Click the PureFlow icon on that site and switch off "Block ads on this site".
Where can I see how it works again? Click the PureFlow icon, then "What's new and how to use".

Sponsor skip data from SponsorBlock (sponsor.ajay.app), CC BY-NC-SA 4.0. Website ad blocking uses EasyList (easylist.to).

PureFlow is an independent project, not affiliated with YouTube or Google LLC. YouTube is a trademark of Google LLC.
```

**Category:** Privacy & Security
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
