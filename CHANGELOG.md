# Changelog

All notable changes to **Frontend Craft Director** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.14.0] - 2027-01-02

### Added
- [`references/search-bars-rules.md`](./references/search-bars-rules.md) and **`skill.md` Section 45 (Search Bars, Command Palettes & WAI-ARIA Combobox Rules)** (deduplicated with `SearchUnroll`, `ForgivingSearch`, `BottomSearchBar`, `AdaptiveTabBar`, and `§39.0` Motion Tiers):
  - **Context-Driven Pattern Matrix:** Pill field default (primary search), Expanding icon-to-field (`click/tap/focus` trigger ONLY — never hover-only, `<= 300ms`, zero layout jump), Command Palette (`⌘K`/`Ctrl+K` accelerator on apps/docs/dashboards, never sole search on commerce/marketing), Name Pill mobile bottom tab search, and Autocomplete for large corpora.
  - **Command Palette Anatomy & Fuzzy Honesty:** Native `<dialog>`/focus trap, pinned auto-focused input, grouped results, recents first, per-row shortcuts, `ESC` chip, platform-correct `⌘K`/`Ctrl+K` trigger hint, and mandatory scored fuzzy matching whenever labelled "fuzzy".
  - **Empty-Query Order, States & Rotating Placeholders:** Recents (persisted, removable) → Trending (real data only) → Shortcut hints; title + subtitle + match highlighting + searching status line; full 6-state matrix with zero auto-return timers; concrete rotating placeholders pausing on focus/hover, stopping after first interaction, disabled under reduced motion, always paired with a real `<label>`.
  - **Doc-Verified WAI-ARIA 1.2 Combobox Contract & Known Gaps:** Full `role="combobox"` / `aria-activedescendant` / `role="listbox"` / `role="option"` keyboard spec, polite live-region count, labelled `>= 44px` clear button preserving input focus, `max(16px, 1rem)` + `inputmode="search"`, plus explicit disclosure of voice/image entry, faceted search, and no-results recovery as unverified gaps.

### Changed
- Routed `references/search-bars-rules.md` (Section 45) in `skill.md` Section 28 Step 5 and updated `README.md` to `v1.14.0`.

## [1.13.0] - 2027-01-02

### Added
- [`references/typography-system-rules.md`](./references/typography-system-rules.md) and **`skill.md` Section 44 (Typography System, Micro-Typography & Kinetic Type Guardrails)** (extending and deduplicating `references/typography-direction.md`, §§32, 36, 38.7, 38.11, and 42.2):
  - **Single-Typeface Default & Display Budget:** Single-family hierarchy (size/weight/optical/tracking/contrast) as premium default; max 1 oversized edge-to-edge display moment per viewport (`clamp()`, leading `1.0–1.1`).
  - **Scale, Measure, Leading & Tracking Ladder:** `5–6` page scale steps (`16/20/24/32/48/64`), `<= 3–4` sizes per view, body `>= 16px` (`60–70ch` measure; sub-`14px` named editorial exception only), headings `1.0–1.15` (`-0.01em` → `-0.03em`), body `1.5–1.6` (`0em`, squeezed body tracking banned), uppercase labels `+0.06em–0.1em`.
  - **Contrast Pairing & License Discipline:** `>= 2` axis contrast, clean sans for small text, single-italic tell check, mono strictly for labels/stats/metadata, verified SIL OFL-1.1 presets (`Inter`, `Anton + Instrument Serif`, `Plus Jakarta Sans + IBM Plex Mono`, `Newsreader + Inter`), plus explicit **Indic/multilingual pairing gap** disclosure.
  - **Kinetic Type, Marquee & 11-Point Doc-Verified Micro-Typography Checklist:** Expressive-tier max 1 per page, scroll/drag-reactive marquees pausing on hover/focus with `aria-hidden` duplicates and reduced-motion off-state; reserved bold width, Baseline-2026 `@supports (text-box: trim-both cap alphabetic)` progressive enhancement (headings/buttons/badges only), `text-underline-offset: 0.2em`, `sup { line-height: 0 }`, `font-variant-caps: all-small-caps`, curly punctuation, middle truncation, `hyphens: auto` + `lang`, `-webkit-line-clamp`, proximity + 3-level contrast, and variable-vs-static WOFF2 loading policy.

### Changed
- Cross-referenced `references/typography-system-rules.md` in [`references/typography-direction.md`](./references/typography-direction.md), routed Section 44 in `skill.md` Section 28 Step 3, and updated `README.md` to `v1.13.0`.

## [1.12.0] - 2027-01-02

### Added
- [`references/hero-pages-rules.md`](./references/hero-pages-rules.md) and **`skill.md` Section 43 (Hero Pages Architecture, Archetype Taxonomy & Conversion Copy Stack)** (deduplicated and cross-referenced against §§1.0, 35, 36, 37, 38.6, 38.7, 39.0, 40–41, 42.2, and `references/hero-composition.md`):
  - **18-Archetype Job Taxonomy:** `Centered Minimal`, `Classic Split` (never unexamined default), `Split-Interleaved`, `Full-Bleed Magazine Cover`, `Cinematic Product`, `Gallery Row / Wall`, `Orbit Hero`, `Bento Hero`, `Grid Commerce`, `Interface Product`, `Masthead / Wordmark`, `Typography-Led`, `Type + 3D`, `Cursor / Interactive`, `Scroll Cinematic Zoom`, `Inline-Media Headline`, `Form-Led Lead Hero`, and `Commerce Product Hero`.
  - **Conversion Copy Stack & Proof Rules:** Above-the-fold 3-question test (*What / Who / Why*), outcome/pain headline + qualifying subhead (never repeating headline smaller), concrete CTA copy (banning generic *"Learn more / Get started"* tells), hero media as proof (`§37` HDR default), **exactly 3 objection bullets** ordered most-common first on conversion/form-led heroes, lead-quality-matched form fields, max one restrained proof line near CTA + full proof below fold, and zero invented stats/reviews.
  - **Layout Intent Split & Verified Sizing/Performance:** Brand/portfolio spread vs SaaS/lead/commerce clustered stack; single LCP hero asset (`fetchpriority="high"`) with deferred secondary orbit/gallery/bento media; first-frame HTML legibility + reduced-motion static fallback; explicit derivation from `typography-direction.md` `clamp()` scale and `min-height: 100svh` (flagging that reference reels provide no sizing specs).

### Changed
- Cross-referenced `references/hero-pages-rules.md` in [`references/hero-composition.md`](./references/hero-composition.md), routed Section 43 in `skill.md` Section 28 Step 4, and updated `README.md` to `v1.12.0`.

## [1.11.0] - 2027-01-02

### Added
- [`references/mobile-navigation-and-fixes.md`](./references/mobile-navigation-and-fixes.md) and **`skill.md` Section 42 (Mobile Navigation Architecture & Mobile-Fix Checklist)** (deduplicated and cross-referenced against §§1.0, 32, 34, 36, 37, 38, 39, and 40):
  - **Mobile Navigation Decision Rules (§42.1):** Destination-count & frequency matrix (`3–5` daily destinations = bottom tab bar; `>5` overflows to `"More"` or secondary drawer; hidden primary nav banned; drawer/hamburger strictly for secondary/rare items; full-screen overlay for portfolio/brand/marketing only; floating pill nav for marketing/premium tab bars; segmented control / top tabs + search; breadcrumbs strictly depth `>2`; single screen + back; stack nav; hub & spoke grid; bottom sheet; command search as additive layer only), gestures strictly as accelerators, center action inline-tab vs FAB clearance rule, 7 named adaptive tab-bar behaviors enforcing `<300ms` transitions (flagging `MorphNav`'s legacy `~1.42s` open as a known timing violation to fix, not copy), Orientation Trio (marked active state, `<300ms` slide transitions, still bar in app/commerce & shrink-safe active state in marketing), tab craft (Title Case `11–12px` labels, consistent outline icon set, equal grid, thumb-zone primary placement), and Apple HIG / Material Design 3 doc-verified bar heights (`49pt` / `80dp` / `56–64px` web + `env(safe-area-inset-bottom)` with `viewport-fit=cover`) and touch target sizing (`>=44px` floor / `>=48px` under `@media (pointer: coarse)`).
  - **Mobile Fix Checklist (§42.2 — Symptom → Cause → Fix):**
    - **P0 (7 blocking defects):** Sideways scroll + red-outline debug pass + sticky-safe `overflow-x: clip`, `100svh` vs `100dvh` stability tradeoff (MDN-verified), `@media (hover: hover) and (pointer: fine)` primary action reachability, iOS form zoom (`max(16px, 1rem)` + `inputmode`, banning `user-scalable=no`/`maximum-scale=1`), modal scroll chaining (`overscroll-behavior: contain`), safe-area fixed bar clearance, and `375px` table→card collapse `<640px` + contained `<pre>` scroll.
    - **P1 (7 high-friction UX defects):** Coarse-pointer separated icon vs hit targets, thumb-zone CTA placement + one-thumb reach test, single slim sticky header budget + MDN-verified `scroll-margin-top: calc(var(--header-h) + 16px)`, landing popup ban before content, KPI `nowrap` + capped `clamp()`, `rem`/`clamp()` scaling (root `vw` font-size banned), and mandatory viewport meta + real-device QA.
    - **P2 (8 doc-verified web-platform gaps):** Virtual keyboard (`interactive-widget=resizes-content` + `window.visualViewport` `--keyboard-inset` iOS fallback), `touch-action: manipulation` + explicit `:active` when clearing tap highlight, cheap-Android JS (`<=170 KB`) & CWV budgets, explicit image dimensions/`srcset`/CLS, subsetted `WOFF2` + `font-display: optional`/`swap` with metric overrides, outdoor contrast headroom, `autoplay muted loop playsinline` + `poster` + Save-Data/reduced-motion video policy, and `scrollbar-gutter: stable` modal jump compensation.

### Changed
- Merged explicit `<300ms` timing-violation correction into [`references/commerce-craft-and-psychology.md`](./references/commerce-craft-and-psychology.md) §3 (`MorphNav`) to align with §39.0 and §42.1.4.
- Routed `references/mobile-navigation-and-fixes.md` in `skill.md` Section 28 (Steps 5 & 8) and updated `README.md` to `v1.11.0`.

## [1.10.0] - 2027-01-01

### Added
- [`references/realistic-3d-pipeline.md`](./references/realistic-3d-pipeline.md) and **`skill.md` Section 41 (Realistic 3D Rendering, Materials, Lighting, Geometry & Blender-to-Web Pipeline)** (deduplicated and cross-referenced with §§1.0, 22, 30, 33, 37, 39, and 40):
  - **Realism Floor & Look-Dev Order (§41.0):** Six never-cut low-cost traits (Environment IBL + ACES tone mapping + correct color space + varied roughness + beveled edges + contact grounding), mandatory one-layer-at-a-time build order (*Materials → Sun/shadows → Reflections/atmosphere → Fog + tone grade*), and fake-scene audit order (*environment → roughness variation → edges → grounding → lights → color pipeline → post*).
  - **Materials (§41.1):** Pure-diffuse albedo (no baked shadows), OpenGL `+Y` normal, AO, displacement-last rule; ban on uniform default roughness on hero/visible objects (`~0.05` polished metal → `~0.80` sanded matte, gloss `= 1 − roughness` inversion warning); binary `0 / 1` metalness switch with doc-verified bright metal F0 reference ranges (Gold, Copper, Iron, Aluminium verified against Google Filament, Adobe PBR Guide, Physically Based, and Lagarde tables rather than copying unverified reel values); subtle imperfection system (heavy grunge banned as default); doc-verified Three.js r152+ color spaces (`SRGBColorSpace` vs `NoColorSpace`), grazing-angle `texture.anisotropy` capped via `getMaxAnisotropy()`, screen-size texture tiers (`2048/1024/512`), KTX2 (`ETC1S` / `UASTC`), and per-asset license verification.
  - **Lighting & Rendering (§41.2):** Missing-environment diagnostic for black metal; zero-KB `RoomEnvironment` PMREM default (`three/addons/environments/RoomEnvironment.js`) with size-budgeted Hero-tier HDRIs (`HDRLoader`); environment choice as mood state; flat-ambient ban + 3-point lighting contract (low golden-hour key `<45°` as sole default shadow caster, fill ratio as mood dial, rim separation); verified Three.js `WebGLRenderer` color pipeline (`SRGBColorSpace` textures & output, `ACESFilmicToneMapping`, exposure `1`, `OutputPass` requirement for `EffectComposer`); cost-ordered grounding tiers + Baked Lighting static-scene tier; aligned Reduced-tier post/atmosphere cut order with FPS-verified AA & DPR caps.
  - **Geometry, Scene, Blender-to-Web Pipeline & Diagnosis (§41.3–41.5):** Mandatory edge bevels (`1–2` segments + smooth/weighted normals), real-world metres & applied transforms, contact grounding seam rule, jittered/clustered `InstancedMesh` (identical grid clones banned) + foliage budgets; Cycles baking vs Eevee/glTF shipping truth, baking all procedural nodes into one Principled BSDF, Blender `glTF Material Output` `Occlusion` socket for packed linear ORM (`R=AO / G=Rough / B=Metal`), explicit `Apply Modifiers` export checklist + mandatory GLB re-import side-by-side check, and an 11-row **Symptom → Cause → Fix Diagnosis Checklist**.

### Changed
- Merged overlapping 3D environment (`RoomEnvironment` zero-KB default), mood-state, texture-tier, and post/atmosphere cut-order cross-references into [`references/scroll-3d-and-worlds.md`](./references/scroll-3d-and-worlds.md) and routed `references/realistic-3d-pipeline.md` in `skill.md` Section 28 Step 6.

## [1.9.0] - 2027-01-01

### Added
- [`references/premium-detail-layer-addendum.md`](./references/premium-detail-layer-addendum.md) and **`skill.md` Section 39 (Premium Detail Layer Addendum & Motion Tiers):**
  - **Motion Tiers:** UI feedback `<300ms`, spatial/sequenced `<=400ms`, page nav `<=600ms`, capped non-LCP intros skipped on repeat/reduced-motion; content visible by default in initial HTML.
  - **Section Transitions:** CSS-only `StickyStack` (no `z-index` hacks), scrubbed `ExpandingPanel`, capped `PinnedSwap` (`~100px/step`, unpinned on mobile/reduced-motion), `WordOpacityManifesto`, and `SectionEdge`.
  - **Page Transitions:** Route selection vocabulary, both-pages-alive choreography, View Transitions API specs (`~250ms`, `match-element` + `view-transition-class`, zero duplicate `view-transition-name` audit rule, `t.ready.catch(()=>{})`), `PixelWaveTransition` (count helper, `steps()`, orientation flip, DOM cleanup), plus mandatory back-direction reversal, scroll restoration, focus management, and non-gating navigation.
  - **Subtle Parallax, Scroll Animations, Cursors, Media Showcase & Micro-Interactions:** `FLAT vs DEEP` acceptance test, capped `InnerImageParallax` (banning `60vh` default), `ColumnWrapGallery`, `FloatingOverText` legibility budget, `data-speed` (`2:3:5`), strict-UX smoothing ban (`smooth:2`/`normalizeScroll`), `ScrollProgressBar` (`scaleX` + `transform-origin: left`), Library Ladder (Lenis → GSAP+ScrollTrigger → Locomotive), max 1 pinned sequence + mobile fallback, approved cursor whitelist (incl. 34-pt SVG `CometTrailCursor`, capped `CursorDotGrid`, `PressToFlattenHero`) & fairy-dust/rainbow blacklist, non-LCP intro selection menu, scroll-scrubbed `SvgMaskReveal`, `TypeAsMaskHero`, `PixelStepReveal` (`18→15→12→9→clear`), and named micro-interactions + 7 Inbox patterns.
- [`references/scroll-3d-and-worlds.md`](./references/scroll-3d-and-worlds.md) and **`skill.md` Section 40 (Scroll-Driven 3D & 3D World Websites):**
  - **Shared 3D Rules:** Cheap-device FPS gate (named test device class & measured FPS; mid/low-end defaults to Reduced tier if needed), 4 mandatory fallback tiers (`Full → Reduced → Guided/Static → Plain HTML`), HTML-first LCP paint, off-screen/hidden-tab pause, reduced-motion static/jump-cut parity, pre-build Asset Budget Table (`<=25%` per non-hero model, size-budgeted in-world skybox vs 2D HDR), per-asset license verification (incl. Tripo avatar option), and explicit When-NOT-to-use-3D gate.
  - **Scroll-Driven 3D:** Static-object anti-pattern test, Theatre.js vs GSAP vs Spline vs R3F/Three.js decision rule, `ScrollCameraScene` (`ease: "none"`), `StationsScene` (campaign/portfolio microsites only), `VelocityGrid` (`fract()` shader), verified Three.js `MeshPhysicalMaterial` `RefractiveHero` (`transmission` cut first in Reduced tier), and selectable DOM overlay over `aria-hidden` canvas.
  - **3D World Websites:** Bounded archetypes (`WorldShell`, `IslandPortfolio`, `CitySitemap`, `MuseumHall`, `LandscapeDiorama`), POI navigation primary + persistent 2D chrome + guided default, HTML-inside-shell zero unique canvas content, `ENTER WORLD` gate w/ loader, avatar-as-host, discrete moods (`noon | dusk | midnight`), 10-layer droppable rendering stack, budgeted opt-in ambient audio, and mobile touch/guided-tour rules.

## [1.8.0] - 2027-01-01

### Added
- [`references/commerce-craft-and-psychology.md`](./references/commerce-craft-and-psychology.md) and **`skill.md` Section 38** (deduplicated against §§1.0, 21, 32, 34, 36, 37 and Rule #0D):
  - **Strict-UX Commerce & Account Rules + 10-Point UX Dictionary Checklist** (one primary CTA + `"More"`, human date/time status, 4-stage visual progress tracker, product photos/names over order IDs, whole-row tap targets, urgency-only color, OG preview, gaze cueing, HiDPI 2x/3x, CTA reassurance microcopy, optical icon centering, visible affordance, front-loaded toast copy, BlurHash/LQIP, zero-CLS aspect-ratio, semantic color tokens).
  - **Premium Product-Page Subtraction Audit** (8 perceived-value decisions + mandatory remove-one-at-a-time craft audit).
  - **MorphNav Specification** (merged frosted-glass bar-and-panel surface, `blur(18px)`, `32px` radius, `60px` padding, `44px` links, two-phase width→height morph curves, `0.06s` stagger, sibling fade, focus trap + Escape + instant reduced-motion fallback).
  - **7 Intentional Footer Patterns** (hidden-dashboard, illustrated SVG scene, cursor-reactive particle logo, lift-up wordmark reveal, zoom-out photo reveal, WebGL cursor-light w/ DPR cap & mobile/reduced-motion static fallback, self-opening menu w/ zero focus trap).
  - **Transition, Button Feedback & Object-Metaphor Specimen Catalogs** (9 named transitions, grouped button feedback taxonomy + state-confirmation labels, 7 showcase-only object-metaphor toggles).
  - **Product-Variant Hero Archetypes** (5 real-data variant-cycler archetypes, explicitly preserving Section 1.0's ban on the default 3-image rotating switcher).
  - **20 Anti-Slop Tells Audit** (any tell requires documented brand decision; 3+ undocumented tells = redesign section; zero invented stats).
  - **7 Premium Detail Layers** (section flow, View Transitions API links, safe depth parallax, choreographed entrances, fine-pointer cursor reactions, media entrance reveals, universal micro-interactions).
  - **Performance Engineering Rules** (N+1 elimination, search/filter/sort DB indexes, config caching w/ explicit invalidation, below-fold lazy media w/ reserved aspect-ratio, optimistic UI w/ visible rollback, honest before/after measurement).
  - **16 Code-Drawn Waiting/Loader Specimens & Waiting UX Rules** (zero GIFs, `<300ms` flash delay, `aria-busy` + polite live region, static reduced-motion fallback).
  - **17 Craft-Detail Polish Checks** and **20 Product-Psychology Patterns with Mandatory Ethical Guardrails** (real scarcity/reviews only, opt-in reminders, never punish paying users, symmetric cancel/exit, Transparency Gate).

## [1.7.1] - 2026-12-29

### Changed
- **Hard Anti-Repetition & Multi-Template Hero Diversity (`skill.md` Section 1.0 & Section 36, `references/named-design-motion-rules.md §§4, 5, 9`, `README.md`):**
  - Explicitly banned recycling one default hero style across different websites — specifically prohibiting defaulting to a **2–3 image rotating background switcher + bottom wordmark + side dot rail** (`UnslopHero` / `rejouice-agency` poster pattern) for every project.
  - Demoted `templates/landing-pages/unslop-hero/` explicitly to **1 of 275** reference templates, and made multi-image hero switchers strictly optional (use one decisive visual, typographic stage, editorial grid, 3D scene, or SaaS canvas matching the selected template unless the template or user explicitly wants scene switching).
  - Required querying `Gokulraj-templates/registry/templates-index.json` via `scripts/search-registry.mjs`, shortlisting 2–3 genuinely distinct templates for the domain, opening the chosen template's real hero source files, and adopting its actual hero architecture and image count.

## [1.7.0] - 2026-12-29

### Changed
- **Authoritative 3-Tier Rule Scope (`skill.md` Section 1.0, Sections 34 & 36, `references/named-design-motion-rules.md §5`, `README.md`):**
  - **Flexible UI / Visual Direction (Templates First → Other Styles Allowed):** Clarified that we can build any visual UI style — check and directly adopt matching `Gokulraj-templates` first, and freely use other intentional visual styles whenever existing templates are not enough (removing any impression that every site is locked into a single aesthetic or hero formula).
  - **Strict Rules Apply to UX Only:** Clarified that non-negotiable hard rules govern UX (hierarchy, 1-second primary action, 15 UX laws, mobile `375px` & desktop recomposition, `>=44px` tap targets, zero subject-face collision, keyboard/ARIA accessibility, reduced motion, zero CLS, form hygiene, content preservation, HDR real imagery default, and zero technical leakage) — not arbitrary visual style dogma.
  - **Strictly Enforce Real Components, Navigations (Desktop & Mobile), Buttons, Cards, Page & Section Transitions & Animations:** Required adopting and theming real implementations from `Gokulraj-templates/components/` (`navigation/`, `tab-bar/`, `buttons/`, `cards/`, `page-transitions/`, `microinteractions/`, `cursors/`, `primitives/`, `showcase/`, `typography/`, `ecommerce/`, `data-table/`, plus `halftone/` and `3d-interactions/` where fitting) across both template-based and custom-styled UIs.

## [1.6.2] - 2026-12-27

### Changed
- **Section 36 (`skill.md`) & [`references/named-design-motion-rules.md`](./references/named-design-motion-rules.md):**
  - **Mandatory Real Awwwards Templates First:** Require opening and directly adopting real Awwwards template heroes from `Gokulraj-templates` (`01-awwwards-clones/`, `02-apple-product/`, `03-fashion-agency/`, `05-hidden-gems/` — e.g. `rejouice-agency`, `cynthia-ugwu-locomotive`, `wibe-fashion-studio`, `dennis-snellenberg-clone`, `zentry-award-winning-clone`, `fizzi-3d-soda`, `iphone-15-jsm`, `basement-scrollytelling`), explicitly banning generic 2-column SaaS split-screen rounded-card hero slop for editorial, artist, fashion, portfolio, and brand sites.
  - **`LiquidHeart` Geometry & Full-Lobe Fill Guard:** Require `width: max-content; flex-shrink: 0; white-space: nowrap;` on the pill container (preventing numeric counts from spilling outside narrow responsive CSS Grid tracks) and full top-lobe wave lift (`translateY(-8px)` so 100% of both upper heart lobes fill with zero unfilled white crescent).

## [1.6.1] - 2026-12-27

### Changed
- **Section 36 (`skill.md`) & [`references/named-design-motion-rules.md`](./references/named-design-motion-rules.md):**
  - Enforced **Hero Subject Anti-Collision** — never overlay paragraphs or stacked button pills across a photographic subject's face, torso, or focal silhouette; require unobstructed negative space or an architectural editorial split/rail.
  - Required real navigation pattern adoption from `Gokulraj-templates/components/navigation/` (`FullScreenNav`, `ExpandingNotchNav`, `SmartHeader`, etc.) and coherent full-collection synthesis (navigation, buttons, cards, cursors, showcase, microinteractions).
  - Upgraded the `Liquid heart` specification to require a real animated SVG liquid wave crest rising & sloshing inside the heart clip, tactile pop bounce, and radial splash droplets settling calm (rejecting bare `scaleY` rectangles).

## [1.6.0] - 2026-12-27

### Added
- **Section 37 (`skill.md`) & upgraded [`references/content-preservation-and-assets.md §4`](./references/content-preservation-and-assets.md):** **Image Source Rule — HDR Web Images by Default**. User images always win; when omitted, automatically source license-safe HDR real web photography (never empty placeholders or random Google Images hotlinks), `>=2400px` hero long edge, layout/crop lock, headline negative space, photo-derived colors, photorealistic generation fallback for hyper-specific subjects, responsive WebP/AVIF + priority hero loading + zero CLS, attribution logging, and live URL load verification.

## [1.5.0] - 2026-12-27

### Added
- [`references/named-design-motion-rules.md`](./references/named-design-motion-rules.md): complete **Named Design & Motion System** covering visual hierarchy, 8-pt layout & spacing, 3–4 size typography discipline, media & directional depth, the 11-step Hero Unslop Sequence, 21 practical UI animation rules (incl. `:active` `0.97`, `scale(0.95)` entrances, warm tooltips, trigger-anchored `transform-origin`, fine-pointer hover guard, `~2px` icon crossfade blur, `~0.07s` stagger, `popLayout` swaps, arc travel paths, odometer rolling numbers, and universal reduced motion), 10 named micro-interactions (`Toggle squash`, `Hold-to-delete`, `Gliding tab`, `Menu-from-button`, `Skeleton handoff`, `Button-to-progress`, `Search unroll`, `Drag tilt`, `Elastic pull`, `Liquid heart`), restraint & accessibility rules, explicit deduplication & easing reconciliation with Sections 32–35, and a 15-item pass/fail audit checklist.
- Section 36 in `skill.md` routing agents to `references/named-design-motion-rules.md`.

## [1.4.0] - 2026-12-26

### Added
- [`references/s-tier-library-stack.md`](./references/s-tier-library-stack.md): the 20-library S-tier stack (Three.js, GSAP, Spline, Rive, Motion, React Three Fiber, Lenis, Lottie, WebGL, Shaders, OGL, Theatre.js, React Bits, Aceternity UI, Magic UI, shadcn/ui, PixiJS, p5.js, Babylon.js, Anime.js) with the golden rule — never force all 20 into every website; select by concept, performance, and visual direction. Includes one-engine-per-job and smallest-tool rules, proven combinations, website-generation priorities (cinematic 3D + meaningful physics, scroll-driven camera, premium typography, textured realistic materials, mobile interactions, production performance), anti-rules, and a required decision record.
- Section 33 in `skill.md` routing agents to the stack rules.

## [1.3.0] - 2026-12-26

### Added
- [`references/ux-design-rules.md`](./references/ux-design-rules.md): reel-derived rulebook (23 references, deduplicated, rules only — no templates): name-the-effect vocabulary (rendering + UI part names), 15 UX laws, 19 motion terms + micro-interaction rules (pulse-to-confirm, expand-the-same-element, blur-crossfade icons, mask reveals, frequency-of-use), per-part easing system, 7 navigation patterns + smart-header rule + 10 tab-bar patterns + 7 page transitions, 5 showcase animations with performance budget, 20 practical design tips, gradient-psychology presets, 10 implementation hygiene rules, 20 unslop rules + $30K landing rules, e-commerce rules (size advisor, premium product-page bans), data-table rules, and the Search Console long-tail SEO playbook. Includes pre-ship checklist, audit questions, and explicit conflict resolutions.
- Section 32 in `skill.md` routing agents to the rulebook.

## [1.2.0] - 2026-12-24

### Added
- MaxiBestOf-informed research modules under `references/`:
  - [`references/typography-direction.md`](./references/typography-direction.md): editorial display, modern grotesk, and technical mono pairings, fluid `clamp()` scales, variable fonts, optical alignment, and kinetic typography.
  - [`references/color-art-direction.md`](./references/color-art-direction.md): 5 reference inspiration palettes (*Warm Editorial*, *Bold Red*, *Magenta & Neutral*, *Minimal Red & Monochrome*, *Refined Neutral*), semantic CSS tokens, WCAG contrast rules, `oklch` photo-derived extraction, and light/dark themes.
  - [`references/hero-composition.md`](./references/hero-composition.md): mandatory 3-layer massive-typography-behind-main-character hero architecture, coordinated scroll/parallax/staggered reveal choreography, mobile recomposition, and zero generic buttons/cards rules.
  - [`references/motion-engineering.md`](./references/motion-engineering.md): shared spring/easing tokens, velocity-preserving interruptibility, frame-rate-independent damping, compositor budgets, reduced motion, and lifecycle cleanup.
  - [`references/interaction-patterns.md`](./references/interaction-patterns.md): 13 motion-engineered interaction patterns (`01 Button Press` through `13 Animated Undo`) with complete 10-point specifications and working React/TypeScript implementations.
  - [`references/cursor-effects.md`](./references/cursor-effects.md): *"36 Ways to Move a Cursor — One Pointer. 36 Effects."* (preserving all **38 named effects** across 5 families), shared single-pointer engine architecture, and experience/accessibility rules.
  - [`references/keyword-to-cinematic-3d.md`](./references/keyword-to-cinematic-3d.md): Keyword-to-Cinematic 3D Rendering Engine with Example A (`toy set` → cove, 15 coordinated techniques), Example B (`orange race car` 12-word object → photorealistic race scene, 12 techniques), optional 15-specialist-agent orchestration + single-agent fallback, and **High / Balanced / Mobile** quality tiers.
- Six working React/TypeScript example modules under `examples/`:
  - [`examples/kinetic-typography/`](./examples/kinetic-typography/)
  - [`examples/hero-character-overlap/`](./examples/hero-character-overlap/)
  - [`examples/interaction-patterns/`](./examples/interaction-patterns/)
  - [`examples/cursor-specimen/`](./examples/cursor-specimen/) (complete single-engine implementation of all 38 named cursor effects)
  - [`examples/animated-undo/`](./examples/animated-undo/)
  - [`examples/drag-and-drop/`](./examples/drag-and-drop/)
- Three new validation scenario briefs under `examples/`:
  - [`examples/editorial-hero-portfolio-scenario.md`](./examples/editorial-hero-portfolio-scenario.md)
  - [`examples/interactive-product-workspace-scenario.md`](./examples/interactive-product-workspace-scenario.md)
  - [`examples/experimental-cursor-landing-scenario.md`](./examples/experimental-cursor-landing-scenario.md)

### Changed
- Extended canonical [`skill.md`](./skill.md) with Sections 24–28 and updated YAML frontmatter while keeping Sections 1–23 completely intact for backwards compatibility.
- Updated `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/usage.md`, and `docs/installation.md`.

## [1.1.0] - 2026-12-24

### Added
- Dedicated `section-transition-direction` module in [`skill.md`](./skill.md) (Section 21) and deep reference guide [`references/section-transition-direction.md`](./references/section-transition-direction.md) covering all 7 cinematic section transition techniques (Animated Edges, Fullscreen Takeover, Seamless Blend, Typography Zoom, Expanding Panel, Push-back Effect, Shared Elements), 9 motion direction rules, practical React/GSAP/Framer Motion/SVG/GLSL code patterns, technology selection matrix, bad-vs-good direction, and an 8-point implementation contract.
- Dedicated `cinematic-3d-art-direction` module in [`skill.md`](./skill.md) (Section 22) and deep reference guide [`references/cinematic-3d-art-direction.md`](./references/cinematic-3d-art-direction.md) covering all 9 production 3D concepts (Low-poly vs High-quality Geometry, Bevel + Subdivision, Procedural Modeling, PBR Materials, Glass Transmission, Emissive Lighting, Soft Shadows, Particle Systems, Depth of Field + Bloom + Color Grading), production R3F/Three.js/Drei/GLSL/postprocessing code patterns, GPU tier budgets, compression/instancing/disposal rules, and bad-vs-good visual quality gates.
- Pre-Implementation Agent Decision Protocol (Section 23) codifying the 7-step decision workflow and selective restraint discipline before implementing motion or 3D.
- Focused cinematic direction task prompt: [`prompts/cinematic-direction.md`](./prompts/cinematic-direction.md).
- Three validated end-to-end example scenarios and implementation blueprints under `examples/`:
  - [`examples/photography-portfolio-transitions.md`](./examples/photography-portfolio-transitions.md)
  - [`examples/product-shared-element-takeover.md`](./examples/product-shared-element-takeover.md)
  - [`examples/immersive-3d-cinematic-scene.md`](./examples/immersive-3d-cinematic-scene.md)

### Changed
- Extended `skill.md` (Phase B, Sections 5, 6, 10, 14, and the Master Prompt) to integrate cinematic section transitions, production 3D craft, adaptive rendering quality, GPU-aware particle limits, texture/mesh compression, instanced rendering, efficient postprocessing, and mobile/reduced-motion fallbacks while preserving Sections 1–20 completely intact for backwards compatibility.
- Updated `prompts/full-frontend-redesign.md`, `prompts/performance-audit.md`, `README.md`, `docs/design-principles.md`, `docs/usage.md`, `docs/installation.md`, `docs/customization.md`, `CONTRIBUTING.md`, and `SECURITY.md`.

## [1.0.0] - 2026-12-22

### Added
- Canonical [`skill.md`](./skill.md) covering creative direction, anti-AI-slop principles, five-phase workflow, visual direction, typography, palette, imagery, interaction design, motion system, 3D/parallax, mobile-first recomposition, accessibility, frontend architecture, performance engineering, portfolio-specific direction, QA checklists, and the complete Master Prompt.
- High-priority visual direction rules (Section 16): photography-led hero composition, material-derived 3D, OTP / verification screen reference, and composition/detail rules.
- Full library of 20 interaction patterns with an 8-part implementation contract (Section 17).
- Website-wide completion and hygiene checklist (Section 18) and final design-system consistency pass (Section 19).
- Strict 7-tier conflict resolution priority order (Section 20).
- Actionable scenario briefs under `examples/`:
  - `photography-led-hero.md`
  - `otp-verification.md`
  - `cinematic-portfolio.md`
  - `developer-tool-ui.md`
  - `interaction-patterns.md`
- Reusable agent task prompts under `prompts/`:
  - `full-frontend-redesign.md`
  - `frontend-audit.md`
  - `interaction-audit.md`
  - `mobile-optimization.md`
  - `performance-audit.md`
- Documentation under `docs/`:
  - `installation.md`
  - `usage.md`
  - `customization.md`
  - `design-principles.md`
- Open-source governance files: `LICENSE` (MIT), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, and `.gitignore`.
