# LEBBEYK 4.0 — Experience & Design Transformation Masterplan

**Status:** Proposed implementation sequence, 2026-11-25. This is a source-code-grounded design/engineering plan, not a claim of completion.

**Decision brief:** The currently committed Atelier 03 type family (Bodoni Moda + Manrope) has reduced readability. The all-dark sequence makes most page types indistinguishable. The previous cream/gold/brown reference direction is retained, but reorganized as a purposeful editorial/cinematic experience rather than a busy travel portal or a monochrome brochure.

## North star
A visitor should **feel the transition between intention, place, preparation and trust**, while being able to find programs and request assistance without friction.

### Non-negotiables
1. **Quiet luxury, not forced maximalism.** Motion is narrative and reactive, never noisy or competing with reading.
2. **Brand authenticity.** Use the provided original Lebbeyk logo, never synthetically rebuild its letterforms.
3. **Verified facts.** No invented hotel, distance, price, departure, review, regulatory document or 3D accuracy claim.
4. **Contrast rhythm.** Obsidian for emotional chapters, ivory for investigation/reading/selection, warm espresso for transitions, occasional muted Medina green.
5. **Mobile first.** 390px must feel designed, not a collapsed 1440px page.
6. **Working journeys stay working.** Preserve forms, API, filters, comparisons, routes and permissions while redesigning their appearance.

## A — Design foundation and text readability (FIRST RELEASE)
- Replace Bodoni Moda with **Cormorant Garamond** for display/title/editorial quotation; medium weight for readability; generous vertical room and moderate tracking.
- Replace Manrope with **Plus Jakarta Sans** for body/UI; leave IBM Plex Mono for sparse numeric/archival labels only.
- Body **>=16px**, mobile long-form 16–17px; line height 1.7–1.9. Aim for navigation >=12–13px, metadata >=11–12px, buttons >=12px. Set headline tracking around -0.02em, not -0.06em; line heights around 1.0–1.1, not .8–.9 outside intentional display art.
- Contrast target WCAG AA: 4.5:1 for ordinary text, 3:1 for large type/UI boundaries. Gold on cream may fail; use darker walnut/gold-brown for small text in light contexts.
- Semantic design tokens: --lbk-surface-paper, --lbk-surface-sand, --lbk-surface-espresso, --lbk-surface-obsidian; --lbk-ink-paper, --lbk-ink-dark; --lbk-action; --lbk-border; dedicated visible focus styles.
- **Do not globally invert components**: each page/chapter explicitly declares theme and its child text/action contrast.
- Deliverables: type/token revision; masthead light variant; initial light interior surfaces; screenshot comparison desktop/mobile.

## B — Light/dark visual choreography
Avoid a site made of endless black/dark-brown panels. **Deliberate sequence**:

| Page chapter | Surface | Principle |
| --- | --- | --- |
| Homepage opening "Niyet" | Dark cinematic / image | Emotive monumental impact |
| Makkah 3D | Dark / warm spotlights | Devotional spatial focus |
| Makkah→Madinah | Dark→warm ivory | Meaningful location transition |
| Madinah 3D | Luminous ivory / muted green | Relief, peace, architecture |
| Program discovery | Warm ivory / sand | Easy comparison and confident reading |
| Stories & social proof | Ivory with intentional dark film-room | Real video documentary focus |
| Closing CTA / footer | Obsidian + gold | Return to brand signature |

Across the whole site, target **roughly 55–65% visually light reading surfaces**, 20–30% intentional dark cinematic scenes, with the remainder image-led/mixed. This is a design target, not a pixel-level quota.

**No long uninterrupted sequence of five dark sections.** Every major chapter should deliberately introduce a new lighting/color relationship. Keep text and controls consistently legible after transitions.

## C — Art direction system, eight screen archetypes
1. **Film overture**: full-bleed hero and typography; very limited chrome.
2. **Spatial explorer**: navigable 3D/immersive locations with contextual annotation overlays.
3. **Program atlas**: filters in a compact utility rail; cinematic featured journey + clear results.
4. **Program dossier**: decisive factual details, timeline, room comparisons and clear conversion.
5. **Editorial archive**: large typography, numbered items, whitespace and intentional still images.
6. **Hotel/site dossier**: verifiable imagery, location relationships, practical details and trust markers.
7. **Stepwise action**: accessible reservation and contact forms with progressive disclosure.
8. **Reading room**: guides, articles, documentation, FAQs with excellent legibility.

Components: editorial masthead (light/dark/image), image-bleed, animated chapter rail, restrained progress indicator, image reveal, accordion, filter tab, program stage, testimonial viewer, verified-asset placeholder, accessible form stepper, sticky action bar. **No reusable card-grid everywhere.**

## D — Motion grammar (one common engine)
Use existing GSAP + ScrollTrigger and Three.js; add dependencies only if justified.

| Interaction | Motion behavior |
| --- | --- |
| Initial view | Cinematic depth reveal, 1 title sequence, static legible action |
| Scroll chapter | Image foreground/background parallax and synchronized camera/light timeline |
| Chapter boundary | Light/tonal transformation, not simply opacity fade |
| Route navigation | 400–850ms non-blocking handoff; cannot hide form success/keyboard focus |
| Text introduction | Masked upward reveal once only where content is editorial |
| Image entering viewport | 1.03→1.00 scale/clip reveal; no repeated gimmick |
| Hover/focus | 180–300ms directional micro-response, accessible focus always visible |
| Program selection | Real content change with 250–450ms crossfade and stable layout |
| Form step change | 250–400ms directional transition; errors and live confirmation never delayed |
| Reduced motion | Disable camera/fade choreography, show instantly readable static content |

No mandatory scroll-jacking, no forced cursor trail, no continuous 3D rendering when chapter is offscreen, no excessive blur. Scroll-trigger cleanup is required on route unmount.

## E — Exact route-by-route transformation map (20 types)

| Route | Distinct intended experience |
| --- | --- |
| / | Film overture → Makkah spatial discovery → transition → luminous Madinah → warm ivory program atlas → guest film room → signature CTA |
| /umre-programlari | Editorial atlas on ivory with meaningful filters; featured large visual and legible factual result rows |
| /umre-programlari/:slug | Program dossier: hero, date/status evidence, accommodation facts, visual itinerary and sticky request CTA |
| /umre-takvimi | Calendar-as-journey with month controls, confident dates/empty states and relevant program links |
| /mekke-medine | Two connected spatial chapters with deliberate color/lighting, navigable 3D anchors |
| /ziyaret-noktalari | Numbered editorial archive with city switch; light reading background |
| /ziyaret-noktalari/:slug | Site story with history/source notes, imagery, map context and dignified transitions |
| /konaklama | Visual accommodation standards with trustworthy photography and city context |
| /konaklama/:slug | Hotel dossier showing documented conditions/distance claims with image gallery (when verified) |
| /hizmetler | Four-stage service journey; cream reading room and dark closing commitment |
| /umre-rehberi | Warm ivory magazine-style guide archive with article hero and categorical editorial listing |
| /umre-rehberi/:slug | Accessible long-form reading view, anchored outline, source differentiation, consistent typographic hierarchy |
| /rehberlerimiz | Human-centered editorial profiles, only verified names/photographs |
| /misafir-deneyimleri | Documentary cinema library for consented real media; honest placeholders when missing |
| /hakkimizda | Light manifesto with numbered principles; one dark signature vow |
| /sss | Searchable/organized calm FAQ, accessible accordion controls, no forest of outlined boxes |
| /iletisim | Light intro, clear verified channels and unobtrusive accessible form |
| /kurumsal-belgeler | Document reading room; transparent verified files and available labels |
| /program-karsilastir | Comfortable side-by-side factual comparison; sticky labels on mobile, no ungrounded prices |
| /on-rezervasyon | Guided 3-step path, readable controls and explicit server-confirmed submission |

Each route can share the tokens but **must not be visually the same page with different labels**.

## F — Asset and 3D production standards
- Official logo: available under public/assets/lebbeyk/logo.png.
- Makkah and Madinah artwork: **AI-generated artistic representations**, label accordingly; do not imply documentary fidelity.
- Acquire/verify hotel photography, sacred-place images, guest testimonials/releases, official program documentation before corresponding production features.
- Current procedural Three.js scene is illustrative, not architecturally certified. A verified licensed GLB/glTF can replace where factual 3D fidelity is required. Maintain fallback still images on reduced motion, unsupported WebGL or constrained devices.
- Assets: optimized AVIF/WebP with breakpoint sizes, lazy load below the fold; respect cropping and text-safe zones; avoid prominent repeating the same two scene images across twenty routes.

## G — Functional conversion and trust
- Preserve server POST /api/enquiries and /api/pre-reservations and Zod validation. Verify persistent storage and monitoring before production launch.
- Remove placeholder/demonstration itinerary labels from real booking paths and distinguish sample planning from actually available programs.
- No fabricated “booked”, “open spots”, “exact hours”, hotel class, official certification, ratings or guest quotes.
- Program discovery: compact filters, query/state persistence, comparison with independent mobile usability, accessible form inputs, clear room/party logic.
- CTA hierarchy: one main next step per screen, not three equally gold-colored competing buttons.

## H — Testing and acceptance gates
**For each major screen release:**
1. Typecheck, production build, basic route navigation and no console errors.
2. Screenshot comparison at **390 / 768 / 1440 / 1920px**.
3. Readability review: WCAG AA contrast, 16px+ reading copy, no clipping/overlaps, visible focus.
4. Motion review: screen recording of 1 scroll narrative; no abrupt jumps, over-pin, trapping or accidental obscuring of text.
5. Core flows: program search/filter/compare → detail → pre-reservation validation; contact API success/failure.
6. Mobile GPU/performance and reduced-motion fallback; avoid jank and fixed 3D under modal/keyboard.
7. Core Web Vitals target where measured in production: LCP <=2.5s, CLS <=0.1, INP <=200ms on representative visits. Do not declare these achieved without real measurements.

## Release sequence and dependencies

**04A — Readability & palette proof:** font rollback, light/dark masthead modes, About/Services paper surfaces, token contrast and screenshots. No business logic changes.

**04B — Complete core components:** editorial button/field/filter hierarchy, full light-safe program discovery, global header/footer variants, image and interaction primitives.

**04C — Homepage cinematic master:** rehearse all 5+ chapters as one continuous storyboard with performance-controlled 3D and actual imagery.

**04D — Transactional user journeys:** program listing/detail, calendar, comparison, 3-step reservation and contact; validate each actual conversion flow.

**04E — Spatial and editorial interiors:** Makkah/Madinah, place/hotel details, services, guide, team, reviews, FAQ, docs and About with authentic media.

**04F — Production QA:** audit full set of 20 routes, mobile/reduced motion, SEO/structured data, accessibility, images, legal content, error handling, API persistence and deployment.

**Rule for merges:** small reversible feature branches + GitHub Action + real screenshots; merge only after checks. Google AI Studio sync happens **after** a reviewed merge into main; uncommitted Studio changes must be backed up beforehand.

## Design freeze criteria
Do not call a design stage "complete" merely because the repo has a new file, typography loads, or Vite builds. A stage closes only after actual mobile and desktop views have been reviewed and the user's art-direction feedback has been addressed.
