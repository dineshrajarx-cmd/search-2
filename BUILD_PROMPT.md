# Codex master implementation prompt
You are the senior creative frontend engineer and full-stack developer for SEARCH 2.0. Build a polished, deployable interactive brand strategy website for @seo.course.tamil using all accompanying Markdown specs as the source of truth. Do not merely describe a plan or return snippets; implement the application in the current repository.

1. Inspect repository and docs; identify existing conventions and package manager. If empty, scaffold Next.js App Router with TypeScript. Keep the build straightforward and reproducible.
2. Implement shared content model and deterministic state reducer, then all 13 chapters with distinct editorial compositions. Use CONTENT.md for the twelve reel concepts and sample script. Preserve the story arc; use concise English screen copy and Tanglish presenter notes. Build a local `/demo` that works without credentials.
3. Make interactions substantive: generic prompt simulation, brand audience lens, search paths, purpose tickets, invariant content mix controls, research verification reveal, content filtering/expansion and reel simulator, cadence switch, conversion lanes, milestones and closing. Ensure no generic repeated slide template.
4. Implement presenter and viewer routes following TECH_SPEC.md. Prefer secure read-by-link polling baseline over untested realtime complexity. Store full snapshots and revision; protect writes with auth and RLS, server-only privileged reads, payload validation and reconnect. Document link visibility. Do not expose presenter notes to viewers. Do not fake connection state. If optional voting/realtime is omitted, omit the UI and report it.
5. Polish responsive design, accessibility, reduced motion, navigation, notes, fullscreen and audience link copying. Prioritize 360px mobile and desktop. Use CSS/SVG rather than external assets where practical. No CMS or workspace, no fake metrics, no live AI requirement.
6. Add migration, `.env.example`, README and tests. Run lint, typecheck, tests, production build. Test actual live behavior if configured; otherwise report blocker and provide exact manual integration steps. Do not claim deployment occurred unless it did.

## Acceptance checklist
- All chapters present with meaningful unique interactions and story-driven pacing.
- Demo runs offline from backend configuration, no dummy live badge.
- Presenter state changes reach another independent viewer device/session after setup, including refresh/reconnect.
- Non-owner cannot mutate; keys and private notes not exposed; schema and revision checks enforced.
- 20-reel mix always totals 20; cadence yields 12/20; no invented business metrics.
- Mobile legibility, reduced motion and keyboard navigation; no horizontal overflow or dead controls.
- No content workspace, admin CMS or unrelated features.
- README includes exact install/run/build/setup/deploy steps and testing status.

At completion report changed files, commands run and results, live setup requirements, remaining issues and optional features deferred. Make a best effort to resolve errors before reporting. Do not fabricate passing tests.
