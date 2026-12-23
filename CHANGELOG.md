# Changelog

## Unreleased
- Refresh repository branding with an original SVG logo and hero banner; leave installed browser icons unchanged.
- Validate stored page preferences, cancel queued scans when focus pauses, and hide native calculator controls only with a mounted proxy.
- Add privacy, security, contribution and brand documentation.
- Add reproducible ZIP staging, byte-for-byte archive validation and SHA-256 sidecar generation.
- Expand regression coverage for malformed settings, pause races, calculator notice recognition, packaging and documentation links.
- Correct TypeScript DOM iterable configuration and avoid a popup browser-global naming conflict.
- Add dependency-free regression checks for settings, width, manifest assets and release metadata.
- Document browser testing and release packaging. Full build and test execution pending.

## 1.7.1 — 2026-12-23
- Keep footer buttons consistently rounded across native answer states; avoid shape transitions, hard-coded action widths, and independently fixed controls.
- Preserve native feedback layout, answer-result borders, keyboard focus, and drawing controls.
- Stabilize exercise sizing and sidebar cleanup; retain native calculator access on narrow windows.
- Live Khan Academy verification pending.

## 1.7.0 — 2026-12-23
- Preserve the minimal exercise shell across answer feedback and next-question transitions. Live browser verification pending.

## 1.6.9 — 2026-12-23
- Restrict floating footer controls to the Check-answer state and restore native feedback layout when that control disappears.
- Live browser verification pending.

## 1.6.8 — 2026-12-13
- Match floating calculator typography to the native calculator label's computed font properties instead of using system-ui.
- Preserve proxy click behavior and positioning. Live rendering remains unverified.

## 1.6.7 — 2026-12-13
- Remove obsolete calculator positioning and display overrides that compete with the proxy.
- Hide all marked native calculator toggles while the proxy is active and respect native disabled state.
- Live behavior remains unverified.

## 1.6.6 — 2026-12-13
- Introduce a body-level floating calculator proxy forwarding clicks to the native button, with label and disabled-state synchronization.
- Restore white detail in the green logo icon without recoloring the navy wordmark.
- Native calculator availability remains authoritative; browser and build verification pending.

## 1.6.5 — 2026-12-13
- Remove whole-logo monochrome filter; recolor explicit white SVG fills only.
- Restore native calculator button placement and remove unreliable conditional hiding pending live verification.
- Live logo and calculator behavior remain unverified.

## 1.6.4 — 2026-12-13
- Show the floating calculator only when the native calculator-needed notice is detected; retain the close control if already open.
- Live question transitions remain unverified.

## 1.6.3 — 2026-12-13
- Restore the original graphical Khan Academy logo in the native header link.
- Apply a navy monochrome filter for contrast on white without rewriting SVG paths.
- Live logo rendering remains unverified.

## 1.6.2 — 2026-12-13
- Restore readable navy header branding using a text wordmark in the native logo link.
- Remove targeted exercise dividers and soften radio-answer layout, with hover and keyboard focus styling.
- Retain 820px default width and native answer handlers. Live rendering remains unverified.

## 1.6.1 — 2026-12-13
- Style global navigation with a white background and navy text/logo using known header anchors.
- Change the default exercise width to 820 CSS px; preserve explicitly saved preferences.
- Live header rendering remains unverified.

## 1.6.0 — 2026-12-13
- Add a live exercise-width slider (560–1000 CSS px, default 760) to the popup.
- Persist width locally and retain centering and responsive bounds.
- Browser and TypeScript build verification pending.

## 1.5.1 — 2026-12-13
- Cap the centered exercise reading column at 640 CSS pixels, with responsive width on smaller screens.
- Keep exercise zoom and floating controls unchanged. Live rendering pending.

## 1.5.0 — 2026-12-13
- Redesign popup with grouped controls, animated switches and filter meter.
- Add bulk controls, initialization guard, serialized preference writes and save-error feedback.
- Keep existing setting keys and exercise styles. Browser and build verification pending.

## 1.4.5 — 2026-12-13
- Replace outer-panel centering with inner exercise scroll-container centering based on observed DOM dimensions and semantic classes.
- Use auto margins to allow overflowing questions to remain reachable.
- Live rendering remains unverified.

## 1.4.4 — 2026-12-13
- Center short exercises vertically within the content panel using flex auto margins, retaining top alignment on short viewports.
- Live layout and long-question scrolling remain to be verified.

## 1.4.3 — 2026-12-13
- Suppress structural exercise panel focus outlines while retaining interactive control focus indicators.
- Reduce exercise zoom from 125% to 110%; adjust inverse zoom for floating controls.
- Live rendering remains unverified.

## 1.4.2 — 2026-12-13
- Normalize floating control height and spacing; prevent Skip/Check overlap.
- Suppress mouse-only exercise panel focus outlines while preserving keyboard focus.
- Live rendering remains unverified.

## 1.4.1 — 2026-12-13
- Add original green-on-graphite focus icon in four Chrome sizes and display it in the popup.
- Synchronize version metadata.

## 1.4.0 — 2026-12-13
- Replace full-width exercise footer styling with floating controls.
- Synchronize manifest, package metadata and popup version.
- Live positioning and calculator clipping remain unverified.

## Retrospective milestones
These describe development milestones, not separately published or tagged releases.

- 1.3.0: Floating exercise progress, relocated calculator, hidden drawing tools.
- 1.2.0: Larger exercises; remove exercise title and sharing controls.
- 1.1.0: Minimal global header, sidebar and streak banner cleanup.
- 1.0.1: Correct selectors using observed Khan Academy DOM.
- 1.0.0: Initial TypeScript Manifest V3 extension.

## Versioning policy
Use semantic versioning: patch for fixes, minor for compatible features, major for breaking changes. Synchronize extension/manifest.json, package.json and the popup version display; document each release here. Tag releases as vX.Y.Z. Record verification limitations accurately.
