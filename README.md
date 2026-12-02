# Bitcoin Clock PWA v6

Mobile-first retro split-flap Bitcoin dashboard.

## v6 — iOS Home Screen rotation / viewport correction

- Replaces the `100dvh`-based vertical centering with a stable `100svh` viewport and flex centering.
- Keeps the document in normal flow; does not use `position: fixed` on `body` or the app shell.
- Adds the Apple Home Screen web-app metadata, including `black-translucent` status-bar style. This metadata must be present when the Home Screen app is installed.
- Updates the service-worker cache to `bitcoin-clock-v6-stable-viewport` so the new shell is installed and old `bitcoin-clock-*` caches are removed on activation.
- Preserves the v5 data feeds, refresh intervals, visual design, split-flap animation, and `Developed by sats4all` credit.

## Important iPhone installation step

Because iOS reads `apple-mobile-web-app-status-bar-style` at installation time, updating the website alone may not repair an already-installed Home Screen app. Remove the old Bitcoin Clock icon from the Home Screen, then add the updated website to the Home Screen again after v6 has been published.

## Files

Upload all files in this folder to the root of the `bitcoin-clock` GitHub Pages repository:
- `index.html`
- `styles.css`
- `app.js`
- `sw.js`
- `manifest.webmanifest`
- `icon.svg`
- `README.md`

## Data sources

Live data is fetched from the public mempool.space API. The app refreshes market/network data every 60 seconds and updates the last-block age every second. Live data requires an internet connection.


## V7 prototype changes
- BTC price polling increased from 60 seconds to 15 seconds (public mempool.space price endpoint).
- Last-block age is now a dedicated split-flap counter that advances every second.
- Subtle amber live-indicator pulse.
- Slightly larger, individually offset screws and restrained patina accents.
- V6 remains unchanged; this is a separate preview prototype and has not been published.
