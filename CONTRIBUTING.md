# Contributing to Khan Minimal

Read [architecture](docs/ARCHITECTURE.md) before changing page integration. The goal is a reversible presentation layer, not a replacement for Khan Academy.

## Development workflow

1. Create a branch from main.
2. Install dependencies with npm install.
3. Make a focused change in the TypeScript source or CSS.
4. Run npm run check and review generated JavaScript.
5. Complete the relevant manual browser checks in [TESTING.md](docs/TESTING.md).
6. Open a pull request describing the change, evidence and remaining limitations.

Use meaningful commit messages. Do not include unrelated formatting changes or modify exercise answers. A DOM fixture can test state transitions but cannot establish that a live React page looks or behaves correctly.

For release changes, follow [RELEASING.md](docs/RELEASING.md).
