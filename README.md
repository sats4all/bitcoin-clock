# Bitcoin Clock PWA v5

Mobile-first retro split-flap Bitcoin dashboard.

## v5 – rotation layout change
- Removes JavaScript viewport-height measurement based on `visualViewport`.
- Uses CSS dynamic viewport sizing (`100dvh`) and safe-area padding instead.
- Keeps the existing portrait and landscape layouts, visual design, data endpoints, and 60-second refresh.
- Changes the service-worker cache name to `bitcoin-clock-v5-dvh-layout` so installed clients can receive the new shell.
- Footer credit remains `Developed by sats4all`.

## Files
- `index.html` – page structure
- `styles.css` – layout and visual styling
- `app.js` – live Bitcoin/network data and block-age timer
- `sw.js` – offline app-shell cache
- `manifest.webmanifest` – PWA metadata
- `icon.svg` – app icon

## Deploy
Upload all seven files to the repository root and overwrite existing files.

## Note on testing
The JavaScript, manifest, local asset references, CSS structure, and ZIP contents are checked before release. Actual iOS Home Screen rotation behavior still requires confirmation on the target iPhone; desktop browser emulation cannot fully reproduce iOS standalone viewport behavior.
