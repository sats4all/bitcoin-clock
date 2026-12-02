# Bitcoin Clock PWA v2

Mobile-first retro split-flap Bitcoin dashboard with responsive portrait, landscape and desktop layouts.

## Visual updates
- Individual split-flap tiles with subtle animation on changed digits.
- Dark brushed-metal-inspired cabinet, inset panels and corner screws.
- Improved iPhone safe-area spacing and landscape layout.
- Desktop-friendly wider layout.
- Footer credit: `Developed by sats4all`.

## Live data
Uses the same public mempool.space endpoints as v1: BTC/USD, block height, latest block timestamp, 3-day hashrate estimate and recommended fastest fee. Data refreshes every 60 seconds; block age updates every second.

## Notes
No API keys are required. The PWA shell is cached for basic offline loading; live data requires internet. iOS may suspend background updates.

Version 4 rotation-centering fix: viewport height is re-measured from iOS visualViewport after orientation changes, with follow-up measurements while the rotation transition settles. The JavaScript measures the iOS visual viewport after resize/orientation changes and repeats measurements while the rotation transition settles. CSS uses that measured height for the page layout. The service-worker cache name is bumped to v4 so installed PWAs fetch the updated files.

## Verification performed
- JavaScript syntax checked with Node.js.
- Manifest JSON parsed successfully.
- All local files referenced by the HTML and service-worker shell are present.
- ZIP archive integrity checked.
- Automated iOS Safari/PWA rotation testing is not available in this environment; the final portrait → landscape → portrait test must be done on the iPhone.
