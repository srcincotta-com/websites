# Miami Beach listing study

Open index.html directly after extracting the ZIP. No install required. Run python3 build.py after changes and node tests/payment.cjs for financing checks. Serve with python3 -m http.server 8080 for localhost. The map needs internet. File URLs may limit saved favorites, copying and system sharing. Offline sharing uses the production address. No brokerage integrations.

## Sources and gaps • 15 December 2026

property.json records source links and dates for each field. Coldwell Banker’s closed MLS record supports address, folio, specifications, features, schools, parking and rental terms. Zillow’s MLS and public record history supports prices, dates, expenses and amenities. Miami Luxury Homes reports pets allowed. No direct county deed or appraiser confirmation. No current fee, policy, attendance or sale claims. Verify the legal building name, stories, coordinates, school boundaries, pet limits, rental minimum, assessments and insurance. The map resolves the street address on request. Zero insurance excludes premiums until entered.

Change property.json and photos/manifest.json together. Photos follow array order. Supply authorized local paths, srcset, alt, credit URL and caption. No licensed images or tour supplied. Upload any future image files separately and update the Worker to serve them. Inputs to the build are trusted editorial files. Review the narrative in app.js before switching properties. Sibling designs belong in their own copy directories.

Reference https://www.discoverhomesmiami.com/idx/1573-pennsylvania-ave-miami-beach-fl-33139/1812935974_spid/
Local iphone-15-pro-crh contains PNGs 2633–2658. Exclude 2634 (unrelated) and 2641 from comparisons. Keep references and evidence local. Comparison crops remove browser chrome. Typography, wordmark, icons, placeholder backgrounds, simplified menu, desktop columns, schools, transit, unavailable listings and footer differ. No real device or pixel equivalence claim.

## Release

https://site.srcincotta.com/copy/discoverhomesmiami.com
The websites repository had a stub on main and no local workflow. Existing portfolio routes are unrelated. Cloudflare account srcincotta.com, dedicated Worker srcincotta-discoverhomes-study, deployment b6e8afbc868d417eafa7fec2d3e8d7ca. Only exact paths with and without trailing slash. No DNS, authentication, existing route or journal Worker changes for the property. Run python3 build.py then python3 worker.py and upload worker.mjs as the module entry to that Worker with compatibility date 2026-10-01. Check both paths. Roll back in Deployments or remove only routes c57999f2b21a4fcfb4e1eff53b7948ac and d3e2ef95327a438d885c2250721ca1a9 to restore prelaunch routing. Git commits alone do not deploy.

## Tests and observation

Six payment assertions passed including 0% and full down. Append tests/browser.js as a script after the generated page in a disposable browser context. At 393 × 852 all ten checks passed including gallery, menu, sticky actions, favorite, disclosure, anchor scroll, disabled contact and rate update. No actual share, address resolution, touch device or third-party service verification.

data-id values include property.gallery and suffixes fullscreen, collapse, open, next, prev, property.menu, nav.* anchors, property.description.expand, property.details.open, property.favorite, property.share, property.copy, property.map, property.contact and property.tour (disabled). mortgage.* suffixes are purchase_price, down_payment (percent), loan_term, interest_rate, tax, hoa and insurance.

No observer runs by default. Call window.observeListing(callback) for in-memory click and input IDs without field contents, hash navigation, visibility, attribute state and focused visible dwell in milliseconds on focus changes or stop. Returned feedback(1–5) is for explicit ratings only. Call stop() to detach. No keystrokes, credentials, messages or automatic transmission.
