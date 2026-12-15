# OMRI SKINS — CS2 Shop

A responsive Counter-Strike 2 skin catalogue storefront.

## Features

- Loads the English CS2 skin catalogue and item images from the public [CSGO-API](https://github.com/ByMykel/CSGO-API).
- English-only search across skin and weapon names.
- Price range filters in Israeli shekels (₪).
- Discount percentage labels and crossed-out original demo prices.
- Visible wear-condition labels: Factory New, Minimal Wear, Field-Tested, Well-Worn and Battle-Scarred.
- Dark weapon-image panels, responsive product grid and resettable filters.
- No CSMC branding.

## Run locally

No build step or package installation is required. Open `index.html` in a browser, or serve this folder with any static web server.

## Publish with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select branch **main** and folder **/ (root)**, then save.
4. Wait for GitHub Pages to publish the site.

## Important: demo prices

Prices, original prices, discounts and fallback wear grades are illustrative demo values generated in the browser. They are **not live Steam Market prices**, do not represent real offers, and cannot be used to buy or sell items. The catalogue API supplies item names and image URLs; it does not provide this shop's live ILS pricing.

## Data source and disclaimer

Item catalogue: [ByMykel/CSGO-API](https://github.com/ByMykel/CSGO-API). This is an unofficial community project and is not affiliated with Valve or Counter-Strike 2.