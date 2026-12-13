# Release checklist

1. Run `npm run check` and review the generated bundle diffs.
2. Complete the relevant checks in [TESTING.md](TESTING.md).
3. Synchronize the manifest, package and popup versions.
4. Add the release notes and verification limitations to the changelog.
5. Run `npm run package` (requires the `zip` command, available on macOS and typical Linux installations). The archive is written to `artifacts/khan-minimal-<version>.zip` with manifest.json at its root. CI also uploads the ZIP after successful verification.
6. Run `npm run verify-package` to compare every archived asset against the built extension and generate a SHA-256 sidecar. The same ZIP implementation and identical contents should produce identical archive bytes.
7. Install the resulting package as an unpacked extension after extracting it into a clean directory.
8. Commit and tag the verified release using the matching version.

Do not bundle node_modules, Git metadata, screenshots containing private information or credentials. A successful build is not evidence that every live Khan Academy layout works.
