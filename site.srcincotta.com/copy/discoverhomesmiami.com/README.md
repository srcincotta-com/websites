# Miami Beach listing study

Open index.html directly after extracting the ZIP. No install required. Run python3 build.py after changes and node tests/payment.cjs for financing checks. Serve with python3 -m http.server 8080 for localhost. The map needs internet. File URLs may limit saved favorites, copying and system sharing. Offline sharing uses the production address. No brokerage integrations.

## Sources and gaps • 15 December 2026

property.json records source links and dates for each field. Coldwell Banker’s closed MLS record supports address, folio, specifications, features, schools, parking and rental terms. Zillow’s MLS and public record history supports prices, dates, expenses and amenities. Miami Luxury Homes reports pets allowed. No direct county deed or appraiser confirmation. No current fee, policy, attendance or sale claims. Verify the legal building name, stories, coordinates, school boundaries, pet limits, rental minimum, assessments and insurance. The map resolves the street address on request. Zero insurance excludes premiums until entered.

## Import Apartment 8 photographs

Place a complete set of publication-authorized files or one ZIP in photos/incoming/ in this directory. Use an empty incoming folder for each batch. Keep your originals elsewhere too. From the srcincotta-com workspace run

    python3 websites/site.srcincotta.com/copy/discoverhomesmiami.com/import_photos.py

An optional positional argument specifies another folder or ZIP. Pass --credit "Photographer name" and --source-url "https://..." when provided. The default attribution is Owner supplied and the source URL stays null for local files. No Zillow hotlinks. The first file in natural path order becomes the hero. The importer cannot infer Zillow order from randomly named files. Supply a set already ordered by the photographer and exclude unrelated images. Visually similar variants are compared using 32 × 32 previews and the widest match wins. Review any reported duplicate pairs.

Requires Python 3.9+ with Pillow and WebP support. This Mac automatically falls back to the bundled Codex Python. Elsewhere use Pillow 11.3+ for AVIF and optionally pillow-heif for HEIC. macOS sips is the fallback for HEIC/AVIF. Each successful run replaces the complete generated gallery, copies original bytes into ignored photos/originals/, writes responsive WebPs up to 2400 px and 180 px thumbnails, and rebuilds the manifest, property count, HTML and Worker. Incoming files are untouched. Test with python3 tests/import_test.py using the Pillow interpreter. To make a self-contained browser fixture pass /tmp/gallery-test.html and append tests/gallery.js in a script tag. Fixtures must stay out of production.

A zero-photo gallery shows the pending message and disables the viewer. Populated galleries keep the original component IDs and add property.gallery.thumbnail with a zero-based data-index. Arrow keys, Escape, native pinch zoom and swiping are supported. For offline distribution include index.html and photos/optimized and photos/thumbnails in the same relative layout. Never include incoming or original files.

Reference https://www.discoverhomesmiami.com/idx/1573-pennsylvania-ave-miami-beach-fl-33139/1812935974_spid/
Local iphone-15-pro-crh contains PNGs 2633–2658. Exclude 2634 (unrelated) and 2641 from comparisons. Keep references and evidence local. Comparison crops remove browser chrome. Typography, wordmark, icons, placeholder backgrounds, simplified menu, desktop columns, schools, transit, unavailable listings and footer differ. No real device or pixel equivalence claim.

## Release

https://site.srcincotta.com/copy/discoverhomesmiami.com
The websites repository had a stub on main and no local workflow. Existing portfolio routes are unrelated. Cloudflare account srcincotta.com, dedicated Worker srcincotta-discoverhomes-study, pre-gallery rollback version 527ffd8e-6c1e-4394-b335-a62ea756d52e. Only exact paths with and without trailing slash. No DNS, authentication, existing route or journal Worker changes for the property. Run python3 build.py then python3 worker.py and upload worker.mjs as the module entry to that Worker with compatibility date 2026-10-01. Check both paths. Roll back in Deployments or remove only routes c57999f2b21a4fcfb4e1eff53b7948ac and d3e2ef95327a438d885c2250721ca1a9 to restore prelaunch routing. Git commits alone do not deploy.

For a populated release, stage only the two generated WebP folders under /copy/discoverhomesmiami.com/photos/ in Workers Static Assets. Bind ASSETS on the same Worker, add only the listing-specific photos/* route once, and publish the generated module with that asset snapshot. The module resolves both listing URLs and allows only the generated WebP paths. Confirm image responses before publishing the listing. No asset route or binding is needed or installed for the empty release.

## Tests and observation

Six payment assertions passed including 0% and full down. Append tests/browser.js as a script after the generated page in a disposable browser context. At 393 × 852 all ten checks passed including gallery, menu, sticky actions, favorite, disclosure, anchor scroll, disabled contact and rate update. No actual share, address resolution, touch device or third-party service verification.

data-id values include property.gallery and suffixes fullscreen, collapse, open, next, prev, property.menu, nav.* anchors, property.description.expand, property.details.open, property.favorite, property.share, property.copy, property.map, property.contact and property.tour (disabled). mortgage.* suffixes are purchase_price, down_payment (percent), loan_term, interest_rate, tax, hoa and insurance.

No observer runs by default. Call window.observeListing(callback) for in-memory click and input IDs without field contents, hash navigation, visibility, attribute state and focused visible dwell in milliseconds on focus changes or stop. Returned feedback(1–5) is for explicit ratings only. Call stop() to detach. No keystrokes, credentials, messages or automatic transmission.
