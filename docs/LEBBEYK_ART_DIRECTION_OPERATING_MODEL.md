# Lebbeyk — Art Direction & Motion Production Operating Model
**Decision:** ChatGPT ↔ GitHub is the authoring/review loop. Google AI Studio is a secondary preview and experiment environment, not an independent parallel source of truth.

## Why we change the method
The site has working React / TypeScript, GSAP, Three.js, 43 source-transcribed flights and various interior routes. Iterating via repeated all-site prompts has produced generic grids and uneven motion. A true premium transformation needs compositional screen reviews, curated visual assets, choreography and code-level control.

## Single source of truth
1. \`main\` in \`umitgursoy0-dotcom/Lebbeyk-Turizm\` = approved code.
2. Each visual module lives in a reviewed feature branch / pull request.
3. Desktop/mobile browser screenshots and short scroll recordings are required evidence, not optional decoration.
4. Only after CI + UI approval is a feature merged into main.
5. AI Studio imports tested main via **Pull Changes**. Unpushed Studio edits must be saved/pushed separately first. Never simultaneously evolve the same components in AI Studio and GitHub.

## Art direction (fixed)
- Primary visual rhythm: calm **ivory / soft cream / warm sand** reading surfaces, deep **espresso / obsidian** cinematic chapters, micro amounts of **antique gold** as accents.
- Display **Cormorant Garamond medium**, body **Plus Jakarta Sans**, mono only for short archive labels. Never 9px body or highly compressed display.
- No repeating generic card-grid, gold borders, giant dark sections, randomly assigned glass overlays or ubiquitous entry fades.
- One photographic focal point per major act; deliberate image-safe typography; verified media for factual scenes.
- All AI-made Kaaba/Medina artwork is clearly illustrative. Licensed/verified 3D is needed for architectural fidelity.
- Accessible interaction over spectacle. Every scene needs reduced-motion, WebGL fallback, mobile adaptation and keyboard focus.

## Working phases
### M01 — Screen-level design direction (decision gate)
Produce **specific prototypes** for four anchor experiences in order:
1. Homepage: 6–7 acts as continuous narrative, Mekke → transition → Medine, program revelation, guest media, CTA.
2. Premium Tour Atlas: calm ivory, right amount of imagery, robust filters, legible departure rows and full detail.
3. Tour detail / pre-reservation: image hero, travel facts, service/visit galleries, room options only when verified, frictionless CTA.
4. Accommodation / trust pages: documented hotels and distinct press/awards formats.

Compare at 390, 768, 1440, 1920. Ask for feedback on *actual imagery*, not solely a written prompt.

### M02 — Component studio
Refactor the design primitives: type tokens, surfaces, navigation, social dock, filters, media frame, CTA, long-form reader, archive, sources and verified claims. This is not "apply one template to every page".

### M03 — Motion direction by chapter
Use **GSAP/ScrollTrigger and existing Three.js**:
- First paint legible, no blocking curtain.
- Camera/lighting scroll timeline on homepage only.
- Chapter handoff: meaningful dark-to-light transformation; no constant scroll-locking.
- Each inner page gets distinctive, intentionally restrained image and text choreography.
- Action microinteractions ~180–320ms; route handoff ~400–750ms if beneficial; no UX obstruction.
- Validate animation in browser video, not static screenshots alone.

### M04 — Whole-site rollout
20+ route archetypes (including hotels, press, awards, flights) use shared tokens but custom compositions and interaction budgets. Full UI, SEO, error/empty states, responsive QA.

### M05 — Production acceptance
- Code: TypeScript, unit, Playwright E2E, semantic controls and no console errors.
- Art direction: actual desktop/mobile screenshots approved, not just build passing.
- Motion: scroll-recording inspection; no white flash, stuttering camera, pin traps or unreadable text.
- Data: dates, hotels, prices, seat availability and awards source-verified before definitive claims.
- Performance: avoid rendering heavy 3D offscreen; check Core Web Vitals with real measurements.
- Accessibility: WCAG AA text, touch targets, focus, reduced motion and keyboard paths.

## Current social integration
Existing lebbeykturizm.com header linked exactly three accounts:
- Instagram: \`https://www.instagram.com/lebbeykturizm/\`
- YouTube: \`https://www.youtube.com/@lebbeykturizm\`
- Facebook: \`https://www.facebook.com/share/1CYGbHNxhX/\`

Links live in \`src/data/socialLinks.ts\`; fixed desktop rail + expandable mobile control are attached at \`src/components/Layout.tsx\`. Footer repeats URLs as a reliable fallback. No unverified platform profiles were invented.

## Immediate next UI PR after social acceptance
**M01a — Homepage visual storyboard.** Before touching every route, produce and review 390/1440 visual studies of the opening and Mekke↔Medine transition; then implement the approved direction with GSAP timing & actual browser video evidence. In parallel, design the tour filters and data entry without conflating sample plan fares with bookable prices.
