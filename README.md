# Khan Minimal

Local Chrome Manifest V3 extension. No network calls, account access, telemetry, or backend. Preferences are stored in chrome.storage.local.

## Install
1. Extract the ZIP.
2. Open chrome://extensions in Chrome.
3. Enable Developer mode.
4. Click Load unpacked and select the `extension` folder (the folder containing manifest.json).
5. Open or reload Khan Academy. Pin Khan Minimal using Chrome's Extensions menu.

The popup has nine independent switches and a master switch. Turning off Focus mode restores hidden elements immediately; preferences are retained. Settings apply across Khan Academy tabs. All nine filters default to on.

## Develop
`npm install` then `npm run build`. Reload the extension in chrome://extensions and refresh Khan Academy after changes. Built JavaScript is included, so installation requires no Node.js.

## Scope and limitations
English UI labels and known semantic/test selectors are used conservatively. The extension hides elements with CSS instead of deleting them and does not block requests. Header removal can hide account/search/course discovery controls; disable that filter to access them. Illustration filtering avoids lesson content. Spacing only adjusts main-container top padding. The TypeScript build and JavaScript syntax checks pass; live signed-in Khan Academy UI and Chrome behavior have not been tested. Khan Academy may use different selectors or change its layout; some filters may miss content. This is an independent extension, not affiliated with Khan Academy.
