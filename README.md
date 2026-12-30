# SEARCH 2.0

An interactive editorial fieldbook for SEO.Course.Tamil. Thirteen chapters move from a deliberately generic prompt to brand context, proposed reel concepts, a sustainable cadence and a 90-day discussion. The content and script come from the supplied storyboard and content bank. No external AI calls, analytics or network fonts are needed.

## Run the standalone experience

Use Node 22.12 or newer and npm. From this directory:

```sh
npm ci
npm run dev
```

Open http://localhost:3000 for the cover or http://localhost:3000/demo for local chapter controls. Use the chapter index or arrow keys outside controls. The controls menu includes Tanglish notes, resets and fullscreen on supporting browsers. Demo state lasts for the current page visit.

## Live setup

1. Create or select a Supabase project. Run the entire [migration](supabase/migrations/001_search_sessions.sql) once in its SQL editor as the project database administrator. It enables pg_jsonschema, creates the sessions table, grants and policies, and defines the revision-checked write function. For CLI-managed projects, apply the versioned migration using the usual linked-project migration workflow.
2. Enable Email authentication and create a confirmed presenter user with email and password under Authentication → Users. Disable public sign-ups if only invited presenters should create sessions. Password login uses no magic-link callback.
3. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (the project's public anon or publishable key) and `SUPABASE_SERVICE_ROLE_KEY` (server-only service role or secret key). Keep credentials out of Git. Restart development or rebuild after changing public values.
4. Open `/presenter`, sign in and create a session. Open Experience controls → Copy audience link. A second browser or device opens `/live/<uuid>`. For devices on different networks, use an HTTPS deployment accessible to both.
5. Anyone holding that URL can read its current public presentation state. Share it with the intended audience. Removing the session row in Supabase revokes the link. Presenter tab refresh resumes the session using a tab-local ID and owner-authorized read.

### How sync works

The signed-in presenter submits a complete Zod-validated state to a server handler. It verifies the Supabase access token, then calls the database RPC using the presenter's identity. A dedicated non-login role executes the function under RLS. Both the owner and expected revision must match. Postgres independently checks the JSON schema, selected concept/filter compatibility, 20-reel total and size. Direct client table writes and anonymous listing are denied. Writes are serialized in the presenter tab. A conflict reloads the authorized current revision and asks for an intentional retry.

The read-by-link server endpoint accepts one UUID and returns only state, revision and database timestamp. The privileged client is server-only. Responses bypass caching. The viewer polls each second while visible and every six seconds while hidden, retries immediately on focus and network recovery, and applies newer revisions only. A failed read preserves the last valid view and changes the status. Scroll and fullscreen are local. Narration is excluded from the audience route and snapshot. The supplied rehearsal notes are available in the standalone demo.

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

Playwright starts the production server on port 3000 or reuses the running instance. To use installed Chromium, set `CHROMIUM_PATH` to its executable. The standalone suite expects an environment without Supabase keys and checks the configuration-missing screen. The separate live suite requires an application built and running with keys.

### Live integration check

Use a dedicated test project and two distinct confirmed test accounts. Export the public URL and key plus `TEST_PRESENTER_EMAIL`, `TEST_PRESENTER_PASSWORD`, `TEST_OTHER_EMAIL` and `TEST_OTHER_PASSWORD` into the test process. Select the live test explicitly:

```sh
npm run test:browser -- tests/live.spec.ts
```

The test creates a session, signs in through the UI, mirrors changes in a separate browser context, disconnects and reconnects the audience, reloads the viewer, and checks stale, anonymous, non-owner and invalid writes. Test sessions can be removed in the project's SQL editor afterward.

For a deployment rehearsal, open the audience URL on a separate physical device. Change chapters, compare the two scripted brands, transfer a reel, filter GEO, expand a concept, step through the reel storyboard and change from five to three reels per week. Check that each change appears within about 2–3 seconds on a healthy network. Reload the viewer and interrupt its network while advancing the presenter. On reconnection it should show the latest state. Confirm that a viewer sees no notes, next/previous navigation or write controls. Inspect the live response for exactly `state`, `revision` and `updated_at`.

## Vercel

Import the repository with the Next.js framework preset, repository root as the root directory, Node 22 or 24, `npm ci` as install command, and `npm run build` as build command. Use the framework's default output settings. Add all three environment variables to the intended Preview and Production environments, ideally using separate Supabase projects. Deploy or redeploy after setting them. The demo-only build works with all three variables absent.

Before sharing the production link, check the email provider, owner sign-in, migrated project, device-to-device sync, narrow-screen layout and the final offer wording. The 18K figure is reported, the content mix and cadence are proposals, and the experiments require validation before filming.

## Project map

- `app/` — entry, demo, presenter, read-only live route and two server API handlers
- `components/` — original lens artwork, chapter compositions, navigation and live clients
- `lib/` — sourced concepts, narration, shared reducer and validation
- `supabase/migrations/` — ownership, schema and concurrency enforcement
- `tests/` — reducer, responsive browser and live integration suites

Polling is the V1 sync transport. Voting, reactions, a live cursor and WebSocket broadcast are deferred. No external accounts or Vercel deployment were created by this implementation.

## Implementation verification status

The production build, ESLint, TypeScript and all five reducer tests passed. All five standalone Playwright tests passed against the production server, covering 360px, 768px and 1440px widths, chapter interactions, notes, reset, keyboard navigation and reduced motion. The mobile cover was also inspected visually and its clipping issue corrected.

Live integration remains unverified. Starting the local Supabase stack failed while extracting its Postgres image because Docker exhausted available storage. A smaller embedded Postgres distribution lacks the required pg_jsonschema extension and cannot verify this migration as supplied. No hosted Supabase credentials were available. The database migration, Auth/RLS behavior and real cross-device synchronization therefore require the live integration check above before production use. The automated live suite is included and skips when test accounts are absent.

No Vercel deployment has been performed. The implementation uses polling and defers optional voting, reactions and live cursor features.
