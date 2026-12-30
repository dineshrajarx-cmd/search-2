# SEARCH 2.0

A standalone interactive strategy website for SEO.Course.Tamil with 13 chapters, the supplied content bank, Tanglish speaker notes, animations, keyboard navigation and fullscreen controls.

## Run

Use Node 22.12 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000 and choose Begin experience. Each visitor controls their own chapter and interactions. Screen share during a meeting to guide everyone through the same view. State resets when the page reloads.

## Deploy to Vercel

Import this GitHub repository and select the branch containing this implementation. Choose the Next.js framework preset, repository root directory, Node 22 or 24, install command `npm ci` and build command `npm run build`. Keep the default output settings and deploy. No environment variables or external database are required.

## Checks

```sh
npm run build
npm run typecheck
npm run lint
npm test
npx playwright install chromium
npm run test:browser
```

For an installed Chromium binary, set CHROMIUM_PATH to its path. Browser checks cover all chapters, mobile widths, keyboard navigation, notes, reset and interactions.

The original Markdown briefs describe the earlier synchronized version. The user's revised scope is this standalone website. Presenter accounts, audience routes and database integration have been removed.
