# How to publish PureFlow on the Chrome Web Store

Everything Google asks for is in this folder:

| File | What it is |
|---|---|
| `pureflow-chrome-<version>.zip` | The file you upload |
| `LISTING.md` | All the text to copy into the dashboard, field by field |
| Privacy policy | Lives in `docs/privacy.html` (the only copy). Online at https://dineshdcshinde.github.io/PureFlow/privacy.html |
| `images-src/` | Source of screenshots 2, 3 and 5. Re-make them with `node store/images-src/render.js` |
| `images/` | Store icon, 5 screenshots, small and marquee promo tiles, all at the right sizes |

## 1. Put the two pages online (5 min, free)
1. The privacy contact is the GitHub issues page. The user guide is `docs/index.html` (built from `src/welcome/` by `npm run build`).
2. Go to https://app.netlify.com/drop and drag both files in together (or put them on dineshshinde.com/pureflow/).
3. Copy the links.

## 2. Developer account (one time)
1. Open https://chrome.google.com/webstore/devconsole and sign in.
2. Accept the developer agreement and pay the one-time registration fee.
3. Account tab: add and verify your contact email. Choose "Non-trader" if asked.

## 3. Upload and submit
1. **New item**, upload the zip.
2. Fill **Store listing**, **Privacy practices** and **Distribution** from `LISTING.md`.
3. Add the images from `images/` (table in `LISTING.md` shows which goes where).
4. **Submit for review**. The first review usually takes a few days.

## Every update after that
Bump `version` in `brand.json`, run `npm run zip`, upload `pureflow-chrome-<version>.zip` (same file in `dist/` and `store/`), submit.
(`npm run zip` always builds fresh, so the `_metadata` folder Chrome adds after "Load unpacked" never ends up in the upload.)
