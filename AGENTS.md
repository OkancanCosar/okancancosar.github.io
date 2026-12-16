# AGENTS.md

This repository (`OkancanCosar/okancancosar.github.io`) hosts Okancan Coşar's portfolio in two synced targets:

- `web/`: Static resume website deployed to GitHub Pages (`https://okancancosar.github.io/`).
- `cli/`: Zero-dependency npm CLI business card & resume (`npx okancancosar@latest`).
- `.github/workflows/pages.yml`: GitHub Actions workflow that deploys `web/` to GitHub Pages on pushes to `main`.

## Critical Rule: Keep `web/` and `cli/` in Sync

Resume/CV data is maintained in **both** places:

1. `web/assets/js/app.js` (`cvData` — `common`, `tr`, `en`)
2. `cli/bin/index.js` (`cvData` — `common`, `tr`, `en`)

Whenever you update resume information (name, title, summary, work experience, skills, education, languages, or contact/social links), **you MUST apply the change to both `web/assets/js/app.js` and `cli/bin/index.js`**, and update **both `tr` and `en`** locales.

- Do not reintroduce the `8+ yıl mobil geliştirme • 6+ yıl React Native & TypeScript` experience split unless explicitly requested.
- When `cli/` is updated for a new release, bump `version` in `cli/package.json` before publishing.

## Architecture & Constraints

### `web/` (Static Site)
- Pure static HTML/CSS/JS with local fonts (`web/assets/fonts/`). No bundler or build step.
- Keep asset references relative (`assets/...`) so GitHub Pages serves everything cleanly from `/`.

### `cli/` (`okancancosar` npm package)
- **Zero dependencies**: Do not add external npm packages (`chalk`, `boxen`, etc.) to `cli/package.json`. Use pure Node.js and ANSI escape codes.
- Keep `#!/usr/bin/env node` on the first line of `cli/bin/index.js` and maintain executable permissions.
- Avoid wide Unicode emojis inside fixed-width box lines (they break terminal column alignment across emulators); use single-width ASCII/Unicode characters (`•`, `●`, `○`, `▪`).
- Keep `bin` in `cli/package.json` normalized as `"okancancosar": "bin/index.js"`.

## Verification Before Finishing

Run these checks after editing `web/` or `cli/`:

```bash
# Syntax check web JS
node -c web/assets/js/app.js

# Test CLI output modes and box alignment
node cli/bin/index.js
node cli/bin/index.js --en --all
node cli/bin/index.js --json
node cli/bin/index.js --help
```

If `cli/package.json` or `cli/README.md` changed:

```bash
cd cli && npm publish --dry-run
```

## Deployment

- **Web:** Pushing changes under `web/**` to `main` automatically deploys to `https://okancancosar.github.io/`.
- **CLI:** Publish from `cli/` with `npm publish --access public` (requires 2FA / browser verification on npmjs.com).
