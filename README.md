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

## Adding a language

Add the language code and UI messages to `TRANSLATIONS` in `i18n.js` (including `lang_name`). Add the same language code as a name property on each food in `food-catalog.js`, with optional search terms in `aliases[code]`. English `name` values remain the identifiers used by saved entries. Add translations for non-catalogue food names in `EXTRA_FOOD_NAMES`, and add a locale override to `DATE_LOCALES` in `app.js` if the language code is not the desired `Intl` locale. Plant spotlight facts can add the code to each entry of `FOOD_FACTS`; otherwise they fall back to English.

Run `translationCoverage('fr')` in the browser console with the new language code to list missing UI messages and food labels. Missing text displays in English until translated. Run `npm run test:unit` to check food-name lookup, including a sample third language.

## Nutrition data and provenance

All 217 catalogue entries now have a documented source. Of these, 192 use USDA FoodData Central's **SR Legacy, April 2018** download, two use USDA Foundation Foods, ten use the UK CoFID 2021 dataset, two use Australian AFCD Release 3, three use ANSES Ciqual 2025, and eight use individual food composition tables, papers or a product specification. USDA per-100 g values come from the corresponding food record using the nutrient IDs for the tracked nutrients (fiber 1079, vitamin A RAE 1106, choline 1180, folate 1177, vitamin C 1162, vitamin K1 1185, etc.). [USDA FoodData Central downloads](https://fdc.nal.usda.gov/download-datasets/), [CoFID](https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid), [AFCD](https://www.foodstandards.gov.au/science-data/monitoring-nutrients/afcd) and [Ciqual](https://doi.org/10.57745/RDMHWY) provide the source files. Each entry has a record ID or code, the source food description and a link in the Nutrition tab.

The 46 formerly unsourced entries use only values explicitly reported by their named source. Unreported fields are unknown, not zero. Some catalogue names are broader than a source food (e.g. bell pepper uses red pepper, satsuma uses a composite of easy peelers, and ginger tea uses a generic herbal infusion). The record's note makes this limitation visible. For brewed infusions, amounts in mL are approximated as the same weight in g for nutrient scaling. Animal suggestions in `render-nutrition.js` still have legacy estimates and are outside this source audit. Catalogue portion sizes are app assumptions, editable in Settings. Food composition varies with variety, processing and preparation; Open Food Facts data for an unknown custom food are product-specific.

To recheck USDA entries against the original downloads, run `python scripts/verify-nutrition.py FoodData_Central_sr_legacy_food_csv_2018-04.zip FoodData_Central_foundation_food_json_2026-10-29.zip`. The script compares all USDA nutrient values and descriptions, including missing fields, and checks that every catalogue item has provenance. The source files are downloaded separately and are not committed.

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
