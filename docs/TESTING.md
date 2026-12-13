# Verification guide

Run `npm install` and `npm run check` with Node.js 20 or newer.

The automated suite checks shipped JavaScript syntax, settings defaults, exercise width normalization, manifest permissions, packaged assets, and release metadata. It does not replace testing in Chrome.

## Manual smoke test

- Load the extension folder as an unpacked extension.
- Open a Khan Academy exercise. Verify Check, Skip and progress still work.
- Open and close the calculator, then switch questions. Check that only one floating calculator control appears.
- Disable Focus mode and confirm native controls return.
- Adjust width to 560, 820 and 1000. Close and reopen the popup to check persistence.
- Disable navigation cleanup and confirm the width slider becomes unavailable.
- Open a long question, a graph exercise, a lesson video, and a course overview.
- Check keyboard navigation and reduced-motion mode.
- Try a narrow browser window and ensure bottom controls do not cover answers.
- Inspect the browser console for errors.

Record the browser version, extension version, page type and outcome. Do not report untested cases as passing.
