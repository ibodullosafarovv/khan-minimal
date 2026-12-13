<div align="center">
  <img src="assets/readme-hero.svg" width="960" alt="Khan Minimal. Less interface. More learning.">
  <br><br>
  <a href="#installation"><strong>Get started</strong></a> &nbsp;·&nbsp;
  <a href="#the-workspace">The workspace</a> &nbsp;·&nbsp;
  <a href="#development">Development</a> &nbsp;·&nbsp;
  <a href="CHANGELOG.md">Changelog</a>
  <br><br>
  <a href="https://github.com/ibodullosafarovv/khan-minimal/actions/workflows/check.yml"><img src="https://github.com/ibodullosafarovv/khan-minimal/actions/workflows/check.yml/badge.svg" alt="Build and test status"></a>
  <br>
  <sub>CHROME · MANIFEST V3 · TYPESCRIPT · LOCAL-FIRST</sub>
</div>

---

## A space for learning

Khan Minimal removes unnecessary interface noise from Khan Academy, so the exercise becomes the center of the experience.

It is a reversible presentation layer. Your courses, answers, progress and calculator continue to belong to Khan Academy. No new account, backend or replacement learning platform.

## The workspace

| Feature | Experience |
| --- | --- |
| **Exercise canvas** | Centered questions with a reading width you can adjust from 560 to 1000 CSS pixels |
| **Floating controls** | Compact progress, restart, Skip, Check and native calculator access |
| **Minimal navigation** | Clean white header and reduced sidebar clutter |
| **Focus mode** | Nine independent cleanup filters, with one master switch |
| **Personal preferences** | Saved locally; bulk toggles, live width adjustment and reset |

The default exercise width is 820px. The calculator proxy delegates clicks to the native control rather than implementing a new calculator.

### Choose what stays

The popup organizes nine filters into three groups:

| Layout | Distractions | Visual noise |
| --- | --- | --- |
| Navigation & exercise controls | Donation banners | Points & badges |
| Site footer | Comments & discussions | Decorative illustrations |
| Exercise sizing & spacing | Khanmigo prompts | |
| | Recommendations | |

Pause Focus mode to restore the original interface without losing your preferences.

## Installation

Khan Minimal is currently an unpacked Chrome extension, not a Chrome Web Store listing.

```sh
git clone https://github.com/ibodullosafarovv/khan-minimal.git
cd khan-minimal
```

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the **extension/** directory.
4. Refresh Khan Academy and pin the extension.

The repository includes compiled JavaScript, so Node.js is not required just to install it.

### Update

```sh
git pull
```

Reload Khan Minimal in Chrome's extension manager, then refresh the page.

## Development

Use Node.js 20 or newer.

```sh
npm install
npm run check
```

| Command | Purpose |
| --- | --- |
| `npm run build` | Compile content and popup scripts |
| `npm test` | Run automated regression checks |
| `npm run check` | Build and test |
| `npm run package` | Build a versioned extension ZIP (requires `zip`) |
| `npm run verify-package` | Compare packaged assets and generate SHA-256 checksum (requires `unzip`) |

Package output goes to `artifacts/`. Successful CI runs can also provide a downloadable archive and checksum. See the [visual identity guide](docs/BRAND.md) for the repository logo and banner.

```text
src/           TypeScript source
extension/     Installable Chrome extension
tests/         Regression tests and isolated DOM harnesses
scripts/       Release tooling
assets/        Repository identity
docs/          Engineering and release guides
```

Read the [architecture](docs/ARCHITECTURE.md), [testing guide](docs/TESTING.md), [troubleshooting](docs/TROUBLESHOOTING.md) and [release checklist](docs/RELEASING.md) for details.

## Privacy by design

The extension uses Chrome local storage for preferences. Its manifest restricts content scripts to Khan Academy and requests storage permission. Khan Minimal does not have a separate backend or telemetry integration.

Read the [privacy information](PRIVACY.md) and [security reporting policy](SECURITY.md).

## Compatibility

Khan Academy can change its DOM, and some filters depend on English UI labels. Automated fixture tests do not replace live browser testing. If a feature interferes with a lesson, disable the relevant filter or pause Focus mode.

For contributions, see [CONTRIBUTING.md](CONTRIBUTING.md). For current changes, see [CHANGELOG.md](CHANGELOG.md).

---

<div align="center">
  <img src="assets/logo.svg" width="44" height="44" alt="Khan Minimal mark">
  <p><strong>Make room for learning.</strong></p>
  <sub>An independent project. Not affiliated with or endorsed by Khan Academy.</sub>
</div>
