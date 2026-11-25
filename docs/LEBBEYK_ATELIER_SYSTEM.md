# Lebbeyk Atelier — Design System v1.0

## Creative premise

Lebbeyk Turizm is an immersive Umrah journey and editorial architecture experience,
not a tourism dashboard, generic SaaS homepage, or templated luxury storefront.
The design is restrained, ceremonious, high-contrast, and deeply tactile.

The motion direction is established separately in `MotionDirector` and the 3D
architectural explorers. The design system governs their typography, composition,
navigation and interaction.

## Typography

- Display / headlines: **Bodoni Moda** (regular, optical sizing on; italic used as
  a measured emphasis, not every second word).
- Functional copy / navigation / actions: **Manrope** with quiet, precise tracking.
- Index numbers / coordinates / overlines / verification notes: **IBM Plex Mono**.
- `.lbk-display`: 4rem to 10rem, near-black ink or ivory; negative tracking.
- `.lbk-section-title`: 2.8rem to 6.15rem.
- `.lbk-lead`: 15–18px, tall line-height for long Turkish sentences.
- Do not render long paragraphs in all-caps or mono. Use monospace for indexing only.

## Surfaces / color

| Semantic role | Token | Hex |
| --- | --- | --- |
| deep stage | `--lbk-ink` | #090807 |
| raised ink | `--lbk-ink-raised` | #241A13 |
| ivory typography | `--lbk-porcelain` | #F6F0E5 |
| antique gold | `--lbk-gold` | #B8975A |
| pale foil | `--lbk-gold-light` | #E0C58E |
| Medina accent | `--lbk-pine` | #243C2F |

**Gold is an accent, not a box color.** Avoid thick gold frames and repeated
background panels. Use gradients only for meaningful optical depth, not ornamental noise.

## Composition

- Outer page rhythm: `.lbk-container` with responsive margin
  `clamp(22px, 4.3vw, 86px)`, max width 1680px.
- Interior page heading: `<EditorialMasthead />`.
- Unboxed editorial archive items: `.lbk-editorial-row`, with an index, title,
  description and single directional action.
- Primary call to action: `.lbk-action`.
- Secondary editorial action: `.lbk-action.lbk-action--text`.
- Clear filter state, no invented price or availability claims.
- Photography-led hero is an entire viewport stage, never an image inside a
  400px card with 24px rounded corners.

## Interaction and motion

- Existing GSAP + ScrollTrigger choreography is the canonical engine.
- GSAP timelines follow scroll rather than autoplaying everything.
- Route curtain: one subtle handoff; scroll progress: 2px.
- Editors can mark intentional content entrances via `data-motion-reveal`.
- Keep native tab semantics, keyboard focus, form labels and validation intact.
- Respect `prefers-reduced-motion`; never rely on motion to communicate essential text.
- Target responsive behavior at 390px, 768px, 1440px and 1920px.
- Respect accessibility: focus-visible gold outline, readable body copy,
  no scroll-hijacking and no motion-triggered input interference.

## Media authenticity

`public/assets/lebbeyk/mekke.webp` and `medine.webp` are AI-generated
**artistic representations**, not documentary photography. They may be used
as atmospheric page imagery, but must not imply exact historical or
architectural fidelity. Do not substitute either one for a sacred site
or hotel detail photograph. Use verified source assets for documentary claims.

The official user-provided Lebbeyk logo lives at
`public/assets/lebbeyk/logo.png`; don't synthesize or approximate it.

## Implemented surfaces in Atelier v1

- Typography and semantic spacing/colors: `src/index.css`.
- Fonts: `index.html`.
- Header / fullscreen mobile index: `src/components/Header.tsx`.
- Editorial signature footer: `src/components/Footer.tsx`.
- Interior chapter architecture: `src/components/design/EditorialMasthead.tsx`.
- Programs, Services, About, SacredPlaces, GuideHub, GuestStories, Contact,
  and PreReservation screens.
- Program search controls and catalog cards receive unboxed presentation.

## Remaining art-direction work

The system is intentionally not described as a complete redesign of every
detail page. Detail templates, accommodation, FAQ, comparisons and calendar
require future screen-specific composition, tested against the same tokens.

**Acceptance criteria:** Not only `npm run lint` and `npm run build`, but also
real browser screenshots and mobile checks before claiming visual completion.
