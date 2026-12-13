# Privacy

Khan Minimal is an independent Chrome extension that changes presentation on Khan Academy pages.

## Data processed

The extension reads page elements to identify optional interface regions and native exercise controls. It saves the master switch, filter toggles and exercise width using Chrome local storage. It does not require a separate Khan Minimal account.

## Network and permissions

The manifest requests storage permission and restricts content scripts to the supported Khan Academy HTTPS origins. The current extension has no separate backend or analytics integration. Khan Academy itself may continue its normal network requests; its own privacy policy governs its services.

## Removing preferences

Use Reset defaults in the popup to reset preferences, or remove the extension in Chrome to remove its local extension data.

## Reporting

If you identify unexpected data collection or a privacy concern, follow [SECURITY.md](SECURITY.md). Do not include session cookies, tokens or identifying student information in reports.
