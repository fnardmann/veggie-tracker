# Veggie Tracker

**Eat 30 different plants every week.** A free, offline-capable PWA to track your plant diversity, monitor nutrition gaps, and build healthy streaks.

🌐 **[Try it live →](https://veggie-tracker-30.vercel.app/)**

---

## Features

- **Log foods** — type any plant (vegetable, fruit, legume, nut, seed, grain, herb) and it counts toward your weekly 30
- **Streaks** — daily and weekly streak tracking to keep you motivated
- **Nutrition tab** — see which nutrients you're getting from your logged plants and which are low this week
- **"What to Eat More Of"** — smart suggestions for which plants (and optionally animal foods like eggs, fish, dairy) would fill your current nutrient gaps
- **Gallery** — shareable weekly and daily cards with emoji artwork, downloadable as images
- **Charts & heatmap** — daily, weekly, and monthly progress over time
- **Works offline** — full PWA with service worker caching, installable on iOS and Android
- **Two languages** — English and German
- **Privacy-first** — all data stays on your device, no account needed

## Install

Open [fnardmann.github.io/veggie-tracker](https://veggie-tracker-30.vercel.app/) in your browser and tap **"Add to Home Screen"** (iOS Safari / Android Chrome) to install it as an app.

## The science behind 30 plants

Research from the [American Gut Project](https://pubmed.ncbi.nlm.nih.gov/29795809/) found that people who eat 30+ different plant foods per week have significantly more diverse gut microbiomes than those who eat 10 or fewer. Plant diversity — not just quantity — is what matters.

**What counts as a plant?** Vegetables, fruits, legumes, nuts, seeds, whole grains, herbs, and spices. Each unique plant counts once per week regardless of how many times you eat it.

## Adding a plant

Add one record to `food-catalog.js` with its stable English `name`, German `de` label, optional `aliases` and `plantId`, and per-100 g `nutrition` values (including an assumed portion `g`). Document the exact food, preparation and record in `nutritionSource` before marking values as sourced. The app derives its autocomplete, translated names, and static nutrition lookups from that record. Do not change existing English names: saved entries use them as identifiers.

## Nutrition data and provenance

171 of 217 catalogue entries have been matched to a named food in USDA FoodData Central's **SR Legacy, April 2018** download. Their per-100 g nutrient values come from the corresponding `food_nutrient.csv` record, using the nutrient IDs for the tracked nutrients (fiber 1079, vitamin A RAE 1106, choline 1180, folate 1177, vitamin C 1162, vitamin K1 1185, etc.). Each entry contains an FDC ID and the exact source description. The Nutrition tab links to the original USDA API record. The original source is available from [USDA FoodData Central downloads](https://fdc.nal.usda.gov/download-datasets/). Missing fields in a USDA record are left unknown; they are not zero. Values previously approximated without a matching USDA field, such as biotin in many entries, are removed from those sourced entries.

The other 46 entries retain their older values, clearly labelled **unverified** because an individual source or unambiguous preparation has not been established. Animal suggestions in `render-nutrition.js` also retain legacy estimates and are not part of this source audit. All catalogue portion sizes are app assumptions, not USDA standard serving sizes; users can change them in Settings. Food composition varies with variety, processing and preparation. An Open Food Facts lookup for an unknown custom food is product-specific and may not represent the food entered.

To recheck the catalogue against the original download, run `python scripts/verify-nutrition.py FoodData_Central_sr_legacy_food_csv_2018-04.zip`. This compares every sourced nutrient value and description, including missing fields, with the CSV. The ZIP is downloaded separately and is not committed to the repository.

## Running locally

No build step needed — it's plain HTML, CSS, and JS.

```bash
git clone https://github.com/fnardmann/veggie-tracker.git
cd veggie-tracker
# serve with any static server, e.g.:
npx serve .
```

Then open `http://localhost:3000`.

## Tech stack

- Vanilla JS, HTML, CSS — no framework, no bundler
- [Chart.js](https://www.chartjs.org/) for charts
- [html2canvas](https://html2canvas.hertzen.com/) for gallery card export
- Service Worker for offline support
- Nutrition data from the single `food-catalog.js` file + Open Food Facts

## License

MIT

Plant variants and preparations sharing a `plantId` count once toward the 30-plant goal; nutritional estimates still reflect each logged food. Exports contain entries and settings and can be imported repeatedly without duplicating them. Keep a backup because browser storage can be cleared. Chart.js 4.4.0 is bundled locally under `vendor/` with its MIT license for reliable offline use.
