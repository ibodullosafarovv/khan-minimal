# Verification guide

Run `npm install` and `npm run check` with Node.js 20 or newer.

The automated suite checks shipped JavaScript syntax, settings defaults, exercise width normalization, manifest permissions, packaged assets, and release metadata. It does not replace testing in Chrome.

## Manual smoke test

- Load the extension folder as an unpacked extension.
- Open a Khan Academy exercise. Verify Check, Skip, and progress still work.
- Submit both correct and incorrect answers; verify Check, Retry, and Next stay rounded (including while pressed and when the button is replaced). Verify feedback text, hints, and links remain accessible.
- Verify progress never overlaps the action row; check long action labels, drawing controls, and keyboard focus.
- At narrow widths verify the native calculator toggle remains available and the floating proxy is hidden.
- Open and close the calculator, then switch questions. Check that only one floating calculator control appears.
- Disable Focus mode and confirm native controls return.
- Adjust width to 560, 820 and 1000. Close and reopen the popup to check persistence.
- Disable navigation cleanup and confirm the width slider becomes unavailable.
- Open a long question, a graph exercise, a lesson video, and a course overview.
- Check keyboard navigation and reduced-motion mode.
- Try a narrow browser window and ensure bottom controls do not cover answers.
- Inspect the browser console for errors.

Record the browser version, extension version, page type and outcome. Do not report untested cases as passing.

## Additional regression coverage

The content fixtures check malformed settings, focus-pause races, native calculator notice recognition and proxy lifecycle. The CSS contract test protects native calculator visibility when the proxy is absent. Popup fixtures check preference normalization and write ordering. Packaging tests cover missing assets, archive reproducibility and byte-for-byte verification. Documentation checks resolve relative links and validate the standalone SVG metadata.

These checks are not evidence of visual correctness in a live browser. Confirm the real Khan Academy controls and accessibility tree separately.

The exercise-state fixture runs in headless Chromium if available (set CHROME_BIN to select a browser). It checks replacement-button styling, feedback links, native hidden controls, sidebar persistence, responsive bounds and Focus-off restoration at multiple viewport widths. It uses a synthetic DOM, not the live Khan Academy site.
