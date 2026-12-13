# Troubleshooting

| Symptom | What to check |
| --- | --- |
| Chrome cannot load the extension | Select the extension folder, not the repository root. It must contain manifest.json. |
| Updates do not appear | Pull the latest commit, reload the unpacked extension, then refresh Khan Academy. |
| Focus mode changes nothing | Confirm the master switch and relevant filter are enabled. Check that the current page uses a supported Khan Academy host. |
| Calculator is missing or duplicated | Disable navigation cleanup as a temporary fallback. Report the extension version, page type and a redacted screenshot. |
| Exercise is too wide or narrow | Adjust the popup width slider. Its value is a CSS width and may differ from the rendered pixel width after zoom. |
| TypeScript build fails | Check Node and npm versions, run npm install, then npm run check and retain the first compiler error. |
| Popup cannot save settings | Reopen the popup and retry. Record any Chrome extension errors. |

## Safe diagnostics

On a Khan Academy page, inspect only extension feature attributes:

```js
document.documentElement.getAttributeNames()
  .filter(name => name.startsWith('data-km-enable-'))
```

Do not share account data, session tokens or question text. Restore the original interface through the master switch if the extension interferes with a lesson.
