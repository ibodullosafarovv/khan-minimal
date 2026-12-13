<div align="center">
  <img src="extension/icons/icon-128.png" width="96" height="96" alt="Khan Minimal icon">
  <h1>Khan Minimal</h1>
  <p><strong>Less interface. More learning.</strong></p>
  <p>A distraction-free Chrome extension for Khan Academy.</p>
  <p><code>TypeScript</code> · <code>Manifest V3</code> · <code>Local-first</code></p>
  <p><a href="#installation">Install</a> · <a href="#features">Features</a> · <a href="#development">Development</a> · <a href="CHANGELOG.md">Changelog</a></p>
</div>

---

## Why Khan Minimal?

Learning deserves your attention, not the interface around it. Khan Minimal transforms the existing Khan Academy experience into a quieter workspace with adjustable exercise sizing, a simplified header, and floating exercise controls.

It is a presentation layer, not a replacement for Khan Academy. Questions, answer checking, course progress, and calculator functionality remain owned by the original site.

## Features

| Workspace | What changes |
| --- | --- |
| Exercise layout | Centered questions and a configurable reading column |
| Width control | 560–1000 CSS pixels, with an 820px default |
| Navigation | Minimal white header and reduced exercise sidebar clutter |
| Floating controls | Compact progress, restart, calculator, Skip and Check controls |
| Focus filters | Nine independent switches for navigation, footer, spacing, donations, discussions, Khanmigo prompts, recommendations, rewards and illustrations |
| Preferences | Local settings, master switch, bulk toggles and reset |

The floating calculator delegates clicks to the native calculator control rather than recreating its functionality.

## Installation

Khan Minimal is currently distributed as an unpacked development extension, not through the Chrome Web Store.

```sh
git clone https://github.com/ibodullosafarovv/khan-minimal.git
cd khan-minimal
```

1. Open `chrome://extensions` in Chrome.
2. Enable **Developer mode**.
3. Select **Load unpacked**.
4. Choose the **extension/** folder containing `manifest.json`.
5. Open or refresh Khan Academy. Pin Khan Minimal for quick access.

Compiled JavaScript is included; Node.js is not required for installation.

### Updating

```sh
git pull
```

Reload Khan Minimal in Chrome's extensions manager, then refresh Khan Academy. Changing preferences through the popup does not normally require an extension reload.

## Development

```sh
npm install
npm run build
```

| Path | Purpose |
| --- | --- |
| `src/shared.ts` | Settings and defaults |
| `src/content.ts` | Page integration and calculator proxy |
| `src/popup.ts` | Popup interactions and preference storage |
| `extension/content.css` | Reversible page styling |
| `extension/popup.html` | Popup structure |
| `extension/popup.css` | Popup design |
| `extension/manifest.json` | Chrome extension configuration |
| `CHANGELOG.md` | Development history |

After building, reload the extension and refresh the target page.

Run `npm test` to check the bundled scripts, settings, manifest and release metadata, or `npm run check` to build and test together. See the [browser verification guide](docs/TESTING.md), [architecture](docs/ARCHITECTURE.md), [troubleshooting](docs/TROUBLESHOOTING.md) and [release checklist](docs/RELEASING.md).

Run `npm run package` to build the versioned extension ZIP (requires `zip`). Successful [GitHub Actions runs](https://github.com/ibodullosafarovv/khan-minimal/actions) also publish an extension archive.

## Privacy & permissions

- Uses Chrome local storage for preferences.
- The manifest scopes content scripts to Khan Academy and requests the storage permission.
- No backend, telemetry or account credentials are required by the extension's design.

## Compatibility & limitations

Khan Minimal depends on Khan Academy's DOM and English interface labels. Website updates may affect individual filters. Some layouts and controls are still undergoing testing; complete cross-course compatibility and a clean build of the current release have not been independently verified. Disable Focus mode or the relevant filter to restore the native interface if something breaks.

## Contributing

Useful bug reports include the extension version, browser version, affected page type, reproduction steps, and a screenshot with personal information removed. Prefer small, meaningful changes and document verification results. See the [changelog](CHANGELOG.md) for versioning conventions.

---

<div align="center">
  <strong>Built for learners who prefer a quieter workspace.</strong>
  <br>
  Independent project. Not affiliated with or endorsed by Khan Academy.
</div>
