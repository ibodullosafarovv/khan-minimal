# Architecture

Khan Minimal is a classic-script Manifest V3 extension. Chrome injects the CSS and compiled content script on the two supported Khan Academy HTTPS hosts. The popup is a separate extension document; it uses Chrome local storage to share settings with content scripts.

## Data flow

1. The popup reads preferences and normalizes unsupported width values.
2. User actions update the popup state and enqueue a storage write.
3. Content scripts receive local-storage change events and apply feature attributes to the document root.
4. CSS rules are scoped to those attributes. Disabling focus removes them.
5. A debounced mutation observer re-scans dynamic page content.

## Calculator

The extension keeps the native calculator control in the DOM. A single body-level proxy copies its label and typography and forwards clicks to the current native control. Disabling focus or leaving the exercise removes the proxy. It does not implement a calculator engine.

## Selector strategy

Prefer semantic class names and known test IDs over generated class names. Keep cleanup scoped to optional interface elements. Protect question, answer, hint, input, math, graph and video containers. Never modify answer data or progress.

## Testing boundaries

Node tests use isolated DOM/storage stubs to exercise control flow and state. They do not validate real browser CSS layout, React integration or accessibility trees. Those require the manual browser checks in [TESTING.md](TESTING.md).
