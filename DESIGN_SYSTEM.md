# Art direction — playful editorial / search laboratory
Build a bespoke digital editorial story, not a centered slideshow with a repeated card grid. Think oversized typography, asymmetry, kinetic search motifs, paper-like canvases, ink and punchy accents. Use space deliberately. Make every chapter recognizable from its silhouette.

## Tokens
- Paper #F5F3EA; ink #151515; dark #15151B; muted ink #55554F; lime #C6F65B; lilac #D9CCFF; orange #FFC38B; sky #BCE7FA; pink #F7C8DC; dark border #38383F.
- Use dark ink on bright accent surfaces. On dark canvases use paper/white text; muted dark-mode text #B8B8BE. Check WCAG AA contrast, including focus and disabled states.
- Display: Space Grotesk or similar geometric sans, weight 600–700; body: Inter or system sans; metadata: monospace. Prefer locally available or self-hosted licensed fonts; robust system fallbacks. Avoid requiring network fonts to build.
- Display sizes fluid clamp(2.75rem,7vw,7rem), body 1–1.25rem, labels 0.75–0.875rem. Text line lengths 45–70 characters. 8px spacing rhythm. 1–2px intentional borders; rounded corners reserved for interactive objects, not every panel.
- Use CSS/SVG illustration and typography; no stock photography dependency, no generic AI gradient blobs, no gratuitous glassmorphism. No autoplay audio.

## Chapter composition
| Chapter | Distinct visual treatment |
|---|---|
| 00 | Paper editorial cover; cursor underline and search motif |
| 01 | Oversized simulated prompt interface; output becomes duplicated newspaper columns |
| 02 | Quiet ink-black canvas with a single giant question |
| 03 | Brand orbit with four fact tokens and branching audience paths; stack on mobile |
| 04 | Animated search query routes, drawn as a transit map |
| 05 | Four bold purpose tickets; selected ticket opens an example |
| 06 | Full-width segmented content DNA ribbon; direct count controls |
| 07 | Research conveyor / source constellation; reveal verification checklist |
| 08 | Colorful editorial index of concepts, expandable cards, phone reel storyboard |
| 09 | Week strip / rhythm visualization with cadence toggle |
| 10 | Two-lane content-to-customer path, no invented numbers |
| 11 | Large numbered milestones with sequential reveals |
| 12 | Dark cinematic typographic closing, lime final line |

## Motion and layout
Use Motion or CSS, restrained 180–350ms micro-interactions and 400–650ms chapter entrances. Animate transform/opacity, avoid expensive continuous effects. Render state immediately on reconnect, skip replay of old reveals. Honor prefers-reduced-motion; no essential information depends on animation. No scroll hijacking. Main chapter can scroll independently with fixed slim navigation; account for mobile safe areas. Use semantic landmarks, visible focus, native controls, keyboard support, 44px touch targets. Presenter notes in a separate collapsible side panel; audience never sees them. Avoid clipped text at 360px, 768px and desktop. Use chapter index rather than a conventional slide toolbar on audience mode.
