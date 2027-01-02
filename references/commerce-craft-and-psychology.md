# Commerce UX, MorphNav, Footers, Specimens, Anti-Slop Tells, Performance, Loaders, Craft Details & Ethical Psychology

**Canonical skill:** [`skill.md`](../skill.md) (Section 38)
**Companion implementations:** [`Gokulraj-templates`](https://github.com/gokulrajmisox/Gokulraj-templates) (`components/navigation/MorphNav.tsx`, `components/footers/`, `components/loaders/`, `components/specimens/`, `components/detail-layer/`, `components/performance/`, `components/psychology/`, `templates/e-commerce/order-tracking/`, `templates/e-commerce/account-list/`, `templates/e-commerce/editorial-product-page/`, `templates/landing-pages/variant-heroes/`, `scripts/audit-implementation.mjs`)

> **Deduplication Contract:** This module extends — never duplicates or contradicts — Section 1.0 (3-tier scope: flexible UI, strict UX, strict real components + zero hero repetition), [`ux-design-rules.md`](./ux-design-rules.md) (§32), [`named-design-motion-rules.md`](./named-design-motion-rules.md) (§36), [`section-transition-direction.md`](./section-transition-direction.md) (§21), [`content-preservation-and-assets.md`](./content-preservation-and-assets.md) (§37 HDR web images default), and Rule #0D (zero technical leakage). Template-first direct reuse still applies everywhere: compose from existing templates/components first, preserve layout/structure/motion, and adapt brand content and assets.

---

## 1. Strict-UX Commerce & Account Rules

Applies strictly to order tracking, account lists, saved items, and purchase histories across every visual style:

1. **One primary action per screen:** Never display multiple equal-weight primary buttons side by side. Group secondary actions (Invoice, Cancel, Return, Share, Support) inside a single **"More"** control one tap away (`>=44px` tap target, keyboard & Esc accessible).
2. **Human status with concrete date/time:** Write plain human language (`"Arriving Tuesday before 8 PM"`, `"Delivered May 12 at 2:14 PM"`) — **never** raw system codes (`SHIP_IN_TRANSIT`, `ORD_STATUS_3`, `FULFILLED_PARTIAL`).
3. **Visual 4-stage progress tracker:** Always show order progression as a connected visual stepper: **Ordered → Packed → On its way → Delivered**, with clear current-step semantics (`aria-current="step"`).
4. **Product names + real product photos first:** Never lead with order IDs (`#ORD-894120`) or generic cardboard-box icons as the primary visual identifier. Show the actual product photograph and human product title first; tuck the reference number quietly in secondary metadata.
5. **Whole row tappable, zero repeated row buttons:** On order/account lists, make the entire row the navigation target rather than stamping identical `"View Order"` / `"Track"` buttons on every row.
6. **Color reserved for urgency and action:** Keep status labels quiet and neutral; reserve vivid accent/semantic color strictly for the primary CTA or genuine urgent attention (delivery exception, payment action required).

### Universal 10-Point UX Dictionary Checklist (Check on Every Build)

| # | Term | Mandatory Engineering Rule |
|---|---|---|
| 1 | **Open Graph preview** | Every shareable page ships complete `<title>`, `meta[name="description"]`, `og:title`, `og:description`, `og:image`, and `twitter:card` tags. |
| 2 | **Gaze cueing** | When hero or editorial photography includes a human subject, orient or frame the subject so their gaze/posture leads naturally toward the headline or primary CTA (never looking away off-screen). |
| 3 | **HiDPI 2x / 3x images** | Serve `srcSet` (`1x`, `2x`, `3x`) or crisp high-resolution imagery (`>=2400px` hero target per §37) so retina displays never show soft upscaled bitmaps. |
| 4 | **Reassurance microcopy** | Place one concise, honest line directly under primary CTAs addressing the user's top hesitation (e.g., `"Free 14-day returns · Ships within 24h"` — never hype or fake urgency). |
| 5 | **Optical icon centering** | Compensate asymmetrical icons visually (e.g., play triangles nudged `+1–2px` right, arrows balanced against text cap-height) rather than relying purely on geometric bounding boxes. |
| 6 | **Visible affordance** | Interactive controls must visibly read as pressable (surface contrast, border/elevation, pointer cursor, `:hover`, `:active` `scale(0.97)`, `:focus-visible`). |
| 7 | **Front-loaded notification/toast text** | Put the outcome in the first 2–4 words (`"Order cancelled. Refund started."` instead of `"We have successfully processed your request to cancel..."`). |
| 8 | **BlurHash / instant LQIP placeholders** | Render an immediate tinted/blurred placeholder frame while imagery decodes so users never stare at blank white holes. |
| 9 | **Zero-CLS reserved aspect-ratio** | Set explicit `width`/`height` or CSS `aspect-ratio` on every image, video, embed, and card media container before load. |
| 10 | **Semantic color tokens** | Define and consume tokens by UI role (`--color-primary`, `--color-secondary`, `--color-surface`, `--color-ink`, `--color-muted`, `--color-danger`) — never scatter raw hex literals across components. |

Companion templates: `Gokulraj-templates/templates/e-commerce/order-tracking/` and `templates/e-commerce/account-list/`.

---

## 2. Premium Product-Page Subtraction Audit (8 Decisions)

Extends `components/ecommerce/PremiumProductPage.tsx` (which bans discount clutter, crossed-out coupon noise, fake countdowns, and emoji trust rows) with the **8 positive craft decisions** that make a product page feel genuinely expensive:

1. **Shoppable tags pinned on the photo** — subtle numbered/interactive pins anchored directly on styling details/materials in the lookbook photo, revealing clean popover cards on click/focus.
2. **Subtle motion** — restrained transform/opacity entrances, gentle hover zoom, and smooth sticky panel settlement (`<300ms` UI responses, instant under reduced motion).
3. **Large-scale imagery** — commanding high-resolution photography (HDR web photography by default per §37 when the user supplies none) dominating `>=55–65%` of desktop canvas width.
4. **Subject cut-out breaking the box** — a cleanly isolated product or detail silhouette overlapping/breaking out of its editorial container border to add sculptural depth.
5. **Sticky side purchase panel** — uncluttered right-hand specification & buy rail that stays reachable while scrolling the vertical photo story.
6. **Custom typography** — distinctive editorial display face paired with crisp UI grotesk and `tabular-nums` pricing (max 3–4 sizes).
7. **Limited palette** — disciplined 2–3 neutral tones + at most one restrained brand accent sampled from the product photography.
8. **Generous whitespace** — deliberate negative space around photography, titles, and controls so perceived value stays high.

### Mandatory Subtraction Audit Rule
Before shipping any premium product page, **mentally or interactively remove each of the 8 decisions one at a time.** If removing a decision does **not** make the page noticeably worse, that decision was decoration rather than craft — strip or rework it until every remaining element earns its place.

Companion template: `Gokulraj-templates/templates/e-commerce/editorial-product-page/`.

---

## 3. MorphNav (Merged Bar-and-Panel Frosted Surface)

Distinct from `MorphingNav` (which morphs a dropdown panel across multiple navbar triggers). **`MorphNav`** merges the navigation trigger bar and expanded menu panel into **one continuous frosted-glass surface**:

- **Surface tokens:** near-black translucent surface (`rgba(14, 14, 16, 0.88)`), `backdrop-filter: blur(18px)`, expanded panel radius `32px`, generous inner padding `60px` (recomposed cleanly for mobile), link size `44px` (`clamp(1.75rem, 3.2vw, 2.75rem)` desktop), pill-shaped close button.
- **Zero decorative noise:** NO eyebrows, NO status badges, NO link subtitles, and NO decorative icons inside the menu surface.
- **Exact two-phase opening morph:**
  1. **Phase 1 (Width):** expands first using `cubic-bezier(0.2, 0, 0, 1)` over `0.65s`.
  2. **Phase 2 (Height):** expands second using `cubic-bezier(0.3, 0.65, 0.05, 1)` over `0.65s`, delayed `0.12s`.
- **Link choreography:** Links stagger in with `cubic-bezier(0.19, 1, 0.22, 1)` spaced `0.06s` apart. Hovering (or focusing) one link subtly fades sibling links (`opacity: 0.34`) on fine pointers (`@media (hover: hover) and (pointer: fine)`).
- **Timing violation notice (aligned with §42.1.4 & §39.0):** The legacy two-phase total (`0.65s + 0.12s + 0.65s ≈ 1.42s`) exceeds the `<300ms` interactive UI motion ceiling — treat that duration as a **known violation to fix (`<= 280ms` total in mobile and everyday UI contexts), NOT a timing pattern to copy** onto mobile tab bars, sheets, or drawers.
- **Accessibility & reduced motion:** Full keyboard navigation, focus trap inside open panel, `Escape` closes and returns focus to trigger, `aria-expanded` / `aria-controls`, and under `@media (prefers-reduced-motion: reduce)` opens **instantly** with zero width/height morph or stagger delay.

Companion component: `Gokulraj-templates/components/navigation/MorphNav.tsx`.

---

## 4. Footer Module (7 Intentional Last-Impression Patterns)

A footer is the website's **final brand impression**, never an afterthought dump of a tiny logo plus four generic link columns. Choose one pattern matching the brand:

| # | Pattern | Component | When to Use & Hard Guardrails |
|---|---|---|---|
| 1 | **Hidden-Dashboard Footer** | `HiddenDashboardFooter` | Scrolling past the page reveals the actual live product UI underneath. **Use ONLY when the product interface itself is the pitch** (SaaS, dev tools, analytics). |
| 2 | **Illustrated SVG Scene Footer** | `IllustratedSceneFooter` | Custom inline SVG scene matched to the brand's niche (architectural skyline, botanical greenhouse, studio workbench) with crisp vector tokens and subtle motion. |
| 3 | **Cursor-Reactive Particle / Dot Logo** | `ParticleLogoFooter` | Canvas/SVG particle field forming the brand wordmark that parts smoothly around pointer movement on fine pointers and rests as a sharp static wordmark on touch/reduced motion. |
| 4 | **Lift-Up Wordmark Reveal** | `LiftUpWordmarkFooter` | A restrained upper footer card rises on scroll to expose a monumental full-width brand wordmark anchored beneath. |
| 5 | **Zoom-Out Reveal Footer** | `ZoomOutRevealFooter` | Full-bleed campaign photograph scales smoothly down into a framed plate, exposing the brand name and thin-padding dual CTAs around it. |
| 6 | **WebGL Cursor-Light Scene** | `WebGLCursorLightFooter` | Real-time WebGL shader/scene where sculpted brand geometry glows near the cursor. **Mandatory guardrails:** `devicePixelRatio` capped at `<=2`, GPU cleanup on unmount, and automatic static fallback on mobile or `prefers-reduced-motion: reduce`. |
| 7 | **Self-Opening Menu Footer** | `SelfOpeningMenuFooter` | Instead of static columns, an interactive navigation surface opens cleanly at page end. **Mandatory guardrails:** fully keyboard navigable, **never traps focus**, and allows users to tab cleanly past or back up the page. |

**Universal Footer Contract:** Every footer MUST keep legal, privacy, and contact links reachable with `>=44px` tap targets and full keyboard access, and MUST function cleanly with zero hover dependency.

Companion module: `Gokulraj-templates/components/footers/`.

---

## 5. Transition, Button Feedback & Object-Metaphor Specimen Catalogs

AI agents rarely build these interactions unless requested by exact name. All standard UI transitions MUST remain **`<300ms`** unless explicitly marked as a deliberate showcase piece, and MUST NOT animate rapid keyboard-driven movement or high-frequency workflows (per §36).

### 5.1 Nine Named Transitions (`components/specimens/`)
1. **Dark-Mode Wipe (`DarkModeWipe`)** — circular clip-path theme reveal spreading outward from the exact `(x, y)` coordinates of the theme toggle button (View Transitions API with CSS clip-path fallback; instant swap under reduced motion).
2. **Text Decode (`TextDecode`)** — deterministic character scramble resolving cleanly left-to-right into the real headline (reuses/extends `TextScramble` semantics; renders final text immediately under reduced motion, exposing real text to screen readers).
3. **Drag Lift (`DragLiftList`)** — dragging a card lifts it visually (`scale`, elevated tinted shadow) while neighboring items smoothly part to show the drop slot, with full keyboard reorder controls (Alt+Up/Down or move buttons).
4. **Avatar Fan-Out (`AvatarFanOut`)** — overlapping avatar stack fans out smoothly on hover **and** `:focus-within` with legible name tooltips and zero layout shift.
5. **Toast Stack (`ToastStack`)** — multiple notifications compress cleanly into a layered deck and expand on hover/focus/click, with front-loaded message copy and pause-on-hover timers.
6. **Swipe Actions (`SwipeActionRow`)** — horizontal touch/pointer swipe reveals Archive / Delete actions, **always paired with accessible visible/keyboard button alternatives** (never swipe-only).
7. **Checkmark Draw (`CheckmarkDraw`)** — SVG circle closes cleanly and inner tick draws via `stroke-dashoffset` (`<=280ms`; instant solid check under reduced motion).
8. **Carousel Depth (`CarouselDepth`)** — active card lifts forward in perspective while flanking cards recess gently in scale and contrast, with keyboard arrow buttons and `aria-roledescription="carousel"`.
9. **Delete Collapse (`DeleteCollapseList`)** — deleted row folds out cleanly, surrounding gap closes without jump, and an **Undo** banner/button stays reachable before permanent removal.

### 5.2 Button Specimen Taxonomy (Grouped by Feedback — `ButtonSpecimens.tsx`)
Extends `components/buttons/GokulrajButtons.tsx` by organizing button feedback explicitly by tactile language:
- **Press & Surface:** `press-down` (`:active` `scale(0.97)`), `ripple` (origin-aware wave), `jelly` (restrained elastic settle), `3d-tilt` (pointer tilt on fine pointers), `peel` (corner surface lift).
- **Pointer & Halo:** `magnetic` (damped fine-pointer pull), `echo-ring` (single pulse confirmation halo).
- **Deliberate Commitment:** `hold-to-confirm` (fill while holding, reverses on early release), `slide-to-unlock` (drag rail with full keyboard slider/Enter alternative).
- **Social & Utility:** `like-burst` (delivers crisp tactile burst), `stepper` (`−` / tabular count / `+` with `>=44px` targets), `share-split` (button splits cleanly into destination actions), `search-expand` (icon expands into input), and **State-Confirmation Labels** (`Copy → Copied`, `Send → Sent`, `Save → Saved` with `aria-live="polite"`).

### 5.3 Object-Metaphor Toggles (Showcase / Delight-Only — `ObjectMetaphorToggles.tsx`)
Seven tactile physical-object switch specimens: **Geode**, **Tortoise**, **Claw**, **Drawbridge**, **Coil**, **Sewn Button**, and **Balloon**.
- **Strict usage rule:** Showcase, playful editorial, or delight-only contexts — **NEVER** use object-metaphor toggles as default dense settings/admin UI (use `components/primitives/Switch` or `ToggleSquash` there).
- **Non-negotiable a11y:** Every specimen uses `role="switch"`, `aria-checked`, Space/Enter keyboard toggling, `>=44px` hit target, visible `:focus-visible`, and instant state swap under `prefers-reduced-motion: reduce`.

---

## 6. Product-Variant Hero Archetypes (Compatible with Zero Hero Repetition)

Five specialized hero templates where interactive switching mutates **real product variant data** — colorways, flavors, materials, specs, availability, and price — **not** decorative background pictures:
1. **Product Colorway Hero (`ColorwayVariantHero`)** — physical finish swatches updating product photo, finish spec, stock note, and price.
2. **Beverage Flavor Hero (`BeverageFlavorHero`)** — flavor selector shifting real tasting notes, botanical ingredients, nutrition callout, palette tokens, and bottle/can photography.
3. **Sneaker Bold-Type Hero (`SneakerBoldTypeHero`)** — oversized kinetic model code + colorway switcher updating drop specs, weight, cushioning tech, and sizing availability.
4. **Gallery Scroll Hero (`GalleryScrollHero`)** — scroll-scrubbed editorial gallery strip transitioning across curated editions/releases with real edition metadata.
5. **Portfolio Variant Hero (`PortfolioVariantHero`)** — discipline/case-study switcher updating real project metrics, year, role, deliverables, and flagship frame.

> **Anti-Repetition Guardrail (Preserves v1.7.1):** These archetypes **DO NOT** override Section 1.0's ban on the default 3-image rotating background switcher (`UnslopHero` / `rejouice-agency`). Use a variant-cycler hero **ONLY** when the subject genuinely has selectable variants (colorways, flavors, editions, disciplines) whose real specs/data change on switch.

Companion templates + copy-paste usage prompts: `Gokulraj-templates/templates/landing-pages/variant-heroes/README.md`.

---

## 7. Anti-Slop Tells Audit (20 Tells · 3+ = Redesign Section)

Run this pre-ship audit on every generated page alongside `ux-design-rules.md §8.1` and `npm run audit`:

| # | AI-Slop Tell to Flag | Why It Reads Generic |
|---|---|---|
| 1 | Arrow icon (`→`) bolted onto every single button | Dilutes visual priority; reserve directional arrows for navigation/progression CTAs. |
| 2 | Default beige/cream `#faf7f2` background with no brand justification | Unmistakable generic template palette when disconnected from brand identity. |
| 3 | One random *italic* word forced into every single headline | Overused editorial cliché when repeated mechanically on every section heading. |
| 4 | Decorative sparkles (`✨` / 4-point star SVGs) scattered near copy | Screams stock "AI-powered" boilerplate. |
| 5 | Glowing radial blur blob floating behind every hero title | Cheap pseudo-depth replacing real lighting and photography. |
| 6 | Tiny uppercase eyebrow pill/label above every headline | Clutter that repeats what the headline already says. |
| 7 | `"Now in beta"` / `"v2.0 Live"` pill when there is no real beta | Dishonest filler chrome. |
| 8 | 3 generic icons + 3 equal cards as the default Features section | Cookie-cutter SaaS layout ignoring the real product workflow. |
| 9 | Colored left accent border (`border-left: 4px solid ...`) on every card | Generic dashboard boilerplate; use typography and spacing for hierarchy. |
| 10 | Blinking green status dot (`animate-pulse`) with no live telemetry | Fake "live" theatre that distracts peripheral vision. |
| 11 | `01 / 02 / 03` numbered section prefixes by default | Decorative numbering when order is not a true sequential process. |
| 12 | Mid-dots (`·`) stuffed between words purely as decoration | Visual noise substituting for real typography hierarchy. |
| 13 | Blanket `opacity: 0 → 1` fade-in on every element during scroll | Makes pages feel sluggish and disconnected; choreograph selectively. |
| 14 | Card nested inside card nested inside card | Border soup that crushes content area and adds cognitive load. |
| 15 | Fancy high-contrast serif chosen with zero brand rationale | Mismatched tone on technical/utilitarian products. |
| 16 | Typewriter character-by-character effect with no narrative purpose | Delays reading and irritates returning visitors. |
| 17 | Excessively squeezed negative letter-spacing on body or small headings | Hurts legibility and creates colliding glyphs. |
| 18 | Invented stats, ratings, or user counts (`"10,000+ happy users"`, `"4.9★"`) | **Zero-tolerance rule:** Real verified data or NO stat at all. |
| 19 | Cryptic two-word sentence headlines (`"Design. Faster."`, `"Scale. Effortlessly."`) | Empty marketing fluff with zero concrete value. |
| 20 | The buzzword `"seamless"` (or `"elevate"`, `"revolutionize"`, `"game-changing"`) | Generic filler copy — say specifically what the product does. |

**Enforcement Rule:**
- **Any tell present** must be a deliberate, documented brand decision (e.g., an editorial magazine intentionally using a heritage serif, or a real beta program).
- **3 or more undocumented tells in a section = REDESIGN that section before shipping.**
- **Fabricated numbers/ratings/user counts = immediate FAIL.** Automated checks run in `scripts/audit-implementation.mjs`.

---

## 8. Premium Detail Layer (7 Finishing Layers)

Seven cohesive finishing layers that elevate a sound UX layout into a flagship experience (companion components in `Gokulraj-templates/components/detail-layer/`):

1. **Section Transitions (`SectionFlowBridge`)** — adjacent sections flow continuously via shared surface tones, masked edges, or gentle overlap rather than abrupt flat cuts (integrates with §21).
2. **Page Transitions (`ViewTransitionLink`)** — uses the native View Transitions API (`document.startViewTransition`) when available, with an instant clean fallback and integration with `components/page-transitions/`.
3. **Subtle Depth Parallax (`DepthParallaxLayer`)** — transform-only (`translate3d`), restrained speed ratios for optical depth; **automatically disabled** under `prefers-reduced-motion: reduce` and low-end/coarse-pointer mobile devices (`hardwareConcurrency <= 4` or `pointer: coarse`).
4. **Choreographed Scroll Entrances (`ChoreographedReveal`)** — intentional, grouped staggered entrances (`~0.07s`) that reward reading progression — never blanket fade-everything.
5. **Pointer-Aware Cursor Interactions (`CursorReactiveSurface`)** — elements respond subtly to pointer proximity **strictly inside `@media (hover: hover) and (pointer: fine)`**, with 100% equivalent touch and keyboard affordances.
6. **Media Showcase Entrance (`MediaEntranceFrame`)** — hero photographs and flagship videos arrive via a crisp `clip-path`/scale settle (`1.04 → 1.0`, `opacity`) rather than popping in flat.
7. **Micro-Interactions on Every Control** — real tactile press (`scale(0.97)`), state confirmation, and feedback across every interactive element.

**Guardrails:** Stay within compositor-only (`transform`, `opacity`, `clip-path`) performance budgets; **never** block essential content waiting for an animation to finish; `prefers-reduced-motion: reduce` always receives the complete static experience immediately.

---

## 9. Performance Rules (Speed Is a Design Feature)

Audit every full-stack and frontend build against these 5 concrete engineering checks:

1. **Eliminate N+1 queries:** One page render must never trigger dozens or hundreds of per-row database or API calls — batch with `IN (...)`, SQL joins, `DataLoader`, or eager-loading relations.
2. **Index searched, filtered, and sorted columns:** Add explicit database indexes (single or composite) on columns used in `WHERE`, `ORDER BY`, and foreign-key joins, and verify query plans.
3. **Cache rarely-changing data with explicit invalidation:** Cache menus, navigation trees, site settings, and catalog metadata with clear TTL or tag/event invalidation rules (never stale forever, never re-queried on every sub-component).
4. **Lazy-load below-the-fold media with reserved aspect-ratio:** Keep above-the-fold hero media `loading="eager"` + `fetchpriority="high"`; set `loading="lazy"` + explicit `width`/`height` or `aspect-ratio` + instant LQIP/BlurHash placeholder on every below-the-fold image/video.
5. **Optimistic UI with visible rollback:** For user mutations (likes, todo toggles, list reorders, cart updates, settings saves), update local UI immediately (`<16ms`), reconcile with the server in the background, and **visibly roll back with a clear actionable error message + retry** if the request fails.

**Honest Measurement Rule:** Report real before/after timings (query count, LCP/CLS, interaction latency) when claiming optimization wins — never invent speed numbers without measuring.

Companion patterns: `Gokulraj-templates/components/performance/` (`OptimisticList`, `OptimisticForm`, `LazyAspectMedia`, `SkeletonContentHandoff`).

---

## 10. Waiting / Loader Module (16 Code-Drawn Specimens)

The loading state is often the single most-watched screen in an app — design it intentionally. All specimens live in `Gokulraj-templates/components/loaders/` and are **100% code-drawn (CSS / SVG / Canvas — zero GIFs or heavy Lottie blobs)**:

**16 Named Specimens:**
`CometRingLoader`, `ElasticDotsLoader`, `LiquidFillLoader`, `OdometerLoader`, `SkeletonSweepLoader`, `HalftoneBlobLoader`, `TiltedOrbitLoader`, `PulseBarsLoader`, `CheckMorphLoader`, `ButtonMorphLoader`, `HourglassFlipLoader`, `InfinityTraceLoader`, `CardShuffleLoader`, `GridRippleLoader`, `ThinkingTextLoader`, `NewtonsCradleLoader`.

### Waiting UX Rules (Non-Negotiable)
1. **Shape-matched skeletons for content loads** — use `SkeletonSweepLoader` / `SkeletonHandoff` whenever the incoming layout shape is known.
2. **Spinners only for short indeterminate waits** — never hold a bare spinner over an entire blank page for multi-second content loads.
3. **Determinate progress whenever measurable** — uploads, exports, and multi-step pipelines must show real percentage/step progress (`LiquidFillLoader` / `OdometerLoader`).
4. **Button morph for submit states** — morph the clicked submit button in place (`Label → Spinner → Check` via `ButtonMorphLoader`) while disabling duplicate submissions.
5. **Thinking text with honest status for AI waits** — narrate real pipeline phases (`ThinkingTextLoader`: `"Reading files..." → "Checking types..."`) rather than fake poetic filler.
6. **Zero loader flash under `~300ms`** — delay spinner appearance (`useDelayedVisibility(loading, 300)`) so fast `<300ms` responses never flicker a loader.
7. **Accessible announcements + reduced motion** — set `aria-busy="true"` on the loading container, announce status via a `role="status"` `aria-live="polite"` region, and render a calm static progress indicator under `prefers-reduced-motion: reduce`.

---

## 11. Craft-Detail Checklist (17 Polish Checks on Every Build)

Consolidates and enforces 17 high-leverage visual & interaction details across every build (automated where feasible in `scripts/audit-implementation.mjs`):

1. **Align everything to the same 2–3 grid edges** — no drifting margins or half-aligned columns.
2. **Title + social preview on every page** — unique `<title>`, description, and Open Graph card.
3. **Smooth animation or none at all** — never ship janky main-thread layout animations.
4. **Single-temperature grey scale** — tint all neutrals from one consistent cool or warm family (never mix raw `#808080`, warm stone, and cold slate randomly).
5. **Button text never wraps to two lines** — enforce `white-space: nowrap` and concise action labels.
6. **Banding-free smooth gradients** — multi-stop eased gradients or subtle grain dithering so no harsh color stripes appear.
7. **Tabular numerals + slashed zeros (`font-variant-numeric: tabular-nums slashed-zero`)** — mandatory on prices, metrics, timers, codes, and tables.
8. **Soft color transitions** — blend adjacent surfaces and stops organically without harsh muddy midpoints.
9. **Readable text contrast (WCAG AA minimum)** — `>=4.5:1` for normal copy, `>=3:1` for large display text and UI borders/controls.
10. **Real brand colors used** — derive surfaces/accents from the brand or photography, never default AI blue/purple.
11. **Focus outline kept and styled** — NEVER write `outline: none` without a clearly visible `:focus-visible` replacement ring.
12. **Zero horizontal side-scroll at any viewport** — verified at `375px`, `768px`, and `1280px+`.
13. **No thin small text** — never pair `font-weight < 400` (`100–300`) with body/micro copy (`<=16px`); keep body copy readable (`>=14–16px`, weight `400+`).
14. **Actionable error messages** — always tell the user **what went wrong** AND **how to fix it** (plus a retry control for network errors).
15. **Zero layout jump as content loads** — explicit media aspect ratios, font-display/fallback metrics, and skeleton geometry locks.
16. **Surface/brand-tinted shadows** — tint box-shadows with the underlying surface or brand hue (`rgba(hue, ...)`), never flat dead black/grey.
17. **Hanging punctuation on display quotes** — apply `hanging-punctuation: first last;` (and optical left pull on blockquotes where supported).

---

## 12. Product-Psychology Patterns (20 Principles + Mandatory Ethical Guardrails)

Twenty behavioral design principles translated into honest, buildable UI patterns (`Gokulraj-templates/components/psychology/`):

| # | Principle | Honest Buildable Implementation |
|---|---|---|
| 1 | **Variable reward** | Delightful milestone reveals or bonus tips unlocked after real completed actions (never gambling loot-boxes). |
| 2 | **Loss aversion (streaks)** | Visual consistency streak paired with **grace days / streak freeze** so real life never punishes paying users. |
| 3 | **Price anchoring** | Show clear tier comparison from highest-value flagship down to core plan with transparent scope differences. |
| 4 | **Reciprocity (give first)** | Deliver a genuine free interactive preview, tool, or template result before asking for signup. |
| 5 | **FOMO (real events only)** | Surface **actual** cohort seats or real seasonal release windows — never fabricated scarcity. |
| 6 | **IKEA effect** | Let users customize their workspace, bundle, or preferences during onboarding so the product feels theirs. |
| 7 | **Decoy effect (honest tiers)** | Structure 3 clear plans where the recommended middle tier offers genuinely superior value per feature. |
| 8 | **Commitment & consistency** | Begin onboarding with one tiny, zero-friction first choice before asking for full setup. |
| 9 | **Sunk cost (respectful continuity)** | Show real accumulated work/history and always provide clean **data export** so users stay by choice, not lock-in. |
| 10 | **Endowed progress** | Pre-credit Step 1 (e.g., `"Account created — 1 of 4 complete"`) with honest visual progress toward setup completion. |
| 11 | **Curiosity gap** | Preview concrete upcoming insights or chapters truthfully — never clickbait traps. |
| 12 | **Framing (per-day vs per-year)** | Show transparent billing toggle (monthly vs annual total **and** equivalent per-month/per-day breakdown clearly alongside full billed amount). |
| 13 | **Loading the trigger** | Strictly **opt-in** schedule/reminder selector chosen by the user, easy to pause or disable in one tap. |
| 14 | **Fresh start** | Clean weekly/monthly goal reset cards welcoming users back without shaming missed days. |
| 15 | **Tamagotchi effect** | Gentle visual companion/garden/craft meter reflecting real user care habits, never guilt-tripping or dying if paused. |
| 16 | **Scarcity** | Display real remaining inventory or real batch sizes backed by live data only. |
| 17 | **Status (leagues / tiers)** | Clear mastery milestones and community tiers earned through real contributions, with an opt-out privacy toggle. |
| 18 | **Social proof** | Real, verified customer quotes or authentic aggregate metrics — zero invented testimonials or fake live-purchase popups. |
| 19 | **Social currency** | Clean, privacy-safe shareable milestone/summary cards users are genuinely proud to share. |
| 20 | **Identity-based habits** | Frame positive user identity (`"You're building a daily runner's habit"`) around goals the user themselves selected. |

### Mandatory Ethical Guardrails (Non-Negotiable)
- **Real scarcity and real deadlines ONLY** — zero fake countdown timers, zero invented stock numbers (`"Only 2 left!"` when stock is unlimited).
- **Real reviews and real numbers ONLY** — never fabricate user counts, ratings, or quotes.
- **Reminders strictly opt-in** — default unchecked, single-tap off.
- **Never punish paying users with loss mechanics** — offer streak freezes, pause modes, and zero-guilt fresh starts.
- **Cancel / exit ALWAYS as easy as join** — symmetric self-serve cancellation and export, zero dark-pattern mazes.
- **The Transparency Gate:** Every pattern MUST pass: *"Would we be proud if the user read the exact code and spec showing how this works?"* If the answer is no, **do not ship it**.
