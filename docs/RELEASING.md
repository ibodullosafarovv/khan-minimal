# Release checklist

1. Run `npm run check` and review the generated bundle diffs.
2. Complete the relevant checks in [TESTING.md](TESTING.md).
3. Synchronize the manifest, package and popup versions.
4. Add the release notes and verification limitations to the changelog.
5. Package only the contents of the extension directory, with manifest.json at the archive root.
6. Install the resulting package as an unpacked extension after extracting it into a clean directory.
7. Commit and tag the verified release using the matching version.

Do not bundle node_modules, Git metadata, screenshots containing private information or credentials. A successful build is not evidence that every live Khan Academy layout works.
