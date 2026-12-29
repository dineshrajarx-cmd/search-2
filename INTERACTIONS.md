# Interaction contract
STORYBOARD.md defines exact screen content and narration. Each chapter has deterministic defaults. In live mode, presenter actions update a validated shared snapshot; in demo mode same controls use local state. No real AI API needed.

| Chapter | Shared state / actions |
|---|---|
| 00 | Begin advances to 01; optional reveal step |
| 01 | Generate, then compare another fictional brand; stages 0/1/2; simulated label always visible |
| 02 | Reveal conclusion |
| 03 | audienceLens: business / learner |
| 04 | queryLens: business / career; illustrative routes only |
| 05 | objective: authority / service / course / discovery; optional vote |
| 06 | mix: seven integers, sum 20; transfer one from chosen source to destination, reset to [5,5,4,2,2,1,1] |
| 07 | researchChecklistOpen boolean, source links open separate tab |
| 08 | category filter, selected concept ID or null, signature series reveal, reel simulator step 0–3; filter change closes incompatible selection |
| 09 | cadence 3 or 5, sample-week reveal; 12 or 20 per four weeks; DNA mix is explicitly the 20-reel reference scenario |
| 10 | funnelLane service/course; reveal metrics |
| 11 | milestone reveal 0–3, discussion toggle |
| 12 | final reveal; replay or chapter map; never workspace |

## Navigation and feedback
Presenter: next/previous chapter, jump, reset current chapter, full reset with confirmation, speaker notes, fullscreen (if supported), copy audience URL. Arrow keys navigate chapters outside controls and editable elements; Escape closes overlays. Audience: read-only mirrored content, local scroll, fullscreen, connection status. No navigation writes. Optional votes/reactions must be distinct from presentation state; no fake votes. If optional features are not implemented, remove controls entirely. On chapter change reset local scroll; preserve shared chapter selections until explicit reset. On mobile use bottom-safe controls. Announce chapter and connection changes accessibly without announcing every animation frame.

## Priorities
P0: all chapters, deterministic interactions, presenter/audience sync including reconnect, secure writes, responsive layout. P1: refined animation, notes, fullscreen, copy link. P2: optional voting, live cursor/spotlight. No P2 work until P0 verified. Audience participation can be deferred without breaking story.
