# MyBAC

Run these commands in the BAC-Estimator folder with Node.js 22 and npm.

```powershell
npm ci
npm run dev
```

Open the localhost link Vite prints. Check the profile and elapsed time, then tap one bottle per serving. Tap a log entry to change its size, alcohol by volume (ABV), name or quantity. The plus and minus buttons by the clock change the time by 30 minutes. Tap the time itself for exact minutes.

## Phone preview

Connect the phone to the computer’s Wi-Fi. In PowerShell on the computer, run these commands from the same folder.

```powershell
npm run build
npm.cmd run preview -- --host 0.0.0.0
```

Open the Wi-Fi network URL that Vite prints. Use a trusted network and stop the preview with Ctrl+C when finished. For a single network interface, replace `0.0.0.0` with the computer's Wi-Fi IPv4 address.

## Installation and offline use

The React/Vite app serves from the domain root. The web manifest, icons and photos are in `public/`. The production build in `dist/` includes a service worker with a versioned list of local files. No backend or environment settings are required.

For offline testing on the computer, use `npm run build` and `npm run preview`, open localhost online once, wait for the worker to activate, then reload offline. On a phone, use a production build served over HTTPS for installation and offline use. A plain HTTP Wi-Fi preview is for checking the interface. Close all running windows of the app to let a new worker activate.

## Estimates and privacy

MyBAC uses a simplified Widmark calculation with the existing distribution factors and a fixed elimination rate of 0.015 percentage points per hour. Elapsed time is set manually. The time to zero is a model projection. Alcohol absorption and metabolism vary, and the app cannot measure impairment. Never use it to decide whether to drive. See [NHTSA on alcohol and driving](https://www.nhtsa.gov/risky-driving/drunk-driving).

Only sex and weight are saved in local storage. The drink log and elapsed time clear on reload. The app makes no requests to product catalogs while you use it.

## Catalog and credits

Each tap adds one pictured serving. Spirits use 50 ml shots, still wines use 150 ml glasses, and Champagne and Prosecco use 125 ml pours. These are editable defaults. Examples of strengths available locally include [spirits and wines at N. Honest](https://nhonestsupermarket.com/categories/beer-wine-and-liquor), [Prosecco](https://www.nhonestsupermarket.com/categories/beer-wine-and-liquor?page=5) and [rosé Champagne at Isokko](https://app.isokko.com/shop-item/16607/moet-chandon-imperial-rose-75cl-champagne-will-12alc).

The original eight presets are retained. Virunga Mist uses [SKOL Brewery’s published ABV](https://skolbrewery.rw/brands/virunga-beer). Preset sizes describe a serving. Some reference photos show other package sizes. Check the container and adjust the log to match what you consumed.

Beer strengths follow the breweries’ listings for [Skol Malt (5.3%)](https://skolbrewery.rw/brands/products/skol-malt) and [Amstel Malt (5%) and Turbo King (6.5%)](https://www.bralirwa.co.rw/our-brands/beers).

The Other category includes Smirnoff Guarana (330 ml can, 5.5%), Tusker Lager (500 ml can, 4.2%) and Corona Extra (330 ml bottle, 4.5%). Product photos and local pack sizes are from N. Honest Supermarket [page 2](https://www.nhonestsupermarket.com/categories/beer-wine-and-liquor?page=2) and [page 3](https://www.nhonestsupermarket.com/categories/beer-wine-and-liquor?page=3).

Product reference images are optimized local copies from the following sources. The brands and photos belong to their respective owners. Reuse rights have not been verified.

- N. Honest Supermarket for [Amstel Malt and Skol Malt](https://www.nhonestsupermarket.com/categories/beer-wine-and-liquor?page=2) and [Turbo King](https://www.nhonestsupermarket.com/categories/beer-wine-and-liquor?page=5)
- [Instasoko Kigali](https://instasoko.africa/rw/en/kigali/c/beer) for Primus, Mützig and Heineken
- SKOL Brewery for [Skol Lager](https://skolbrewery.rw/brands/products/skol-lager) and [Virunga Mist](https://skolbrewery.rw/brands/virunga-beer)
- [Findit Rwanda](https://www.findit.rw/products/akarusho-banana-wine-500ml) for Akarusho
- [Uganda Breweries](https://www.ugandabreweries.com/our-brands/spirits/uganda-waragi) for Waragi
- N. Honest Supermarket for [Amarula](https://www.nhonestsupermarket.com/products/amarula-cream-with-marula-spirit-liqueur-17-alc-vol-375ml) and [Exo](https://www.nhonestsupermarket.com/products/exo-vodka-energy-mix-18-vol-250-ml-e)

The Kigali skyline and the serving glass illustrations were generated with AI. Manrope is bundled locally through Fontsource under the SIL Open Font License.

## Checks

```powershell
node --test src/utils/bacUtils.test.js
npm run lint
npm run build
```

Project code is licensed under the [Apache License 2.0](LICENSE).
