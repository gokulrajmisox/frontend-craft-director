# Premium Detail Layer Addendum — Motion Tiers, Section & Page Transitions, Subtle Parallax, Scroll Choreography, Cursors, Media Showcase & Micro-Interactions

**Canonical skill:** [`skill.md`](../skill.md) (Section 39)
**Companion implementations:** [`Gokulraj-templates`](https://github.com/gokulrajmisox/Gokulraj-templates) (`components/detail-layer/`, `components/page-transitions/PixelWaveTransition.tsx`, `components/page-transitions/SafeViewTransition.ts`, `components/cursors/CursorAddendum.tsx`, `components/specimens/MicroInteractionAddendum.tsx`, `scripts/audit-implementation.mjs`)

> **Deduplication Contract:** Extends — never duplicates — Section 1.0 (3-tier scope + zero hero repetition), [`section-transition-direction.md`](./section-transition-direction.md) (§21), [`cursor-effects.md`](./cursor-effects.md) (§26), [`named-design-motion-rules.md`](./named-design-motion-rules.md) (§36), [`content-preservation-and-assets.md`](./content-preservation-and-assets.md) (§37 HDR default), and [`commerce-craft-and-psychology.md`](./commerce-craft-and-psychology.md) (§38). Template-first direct reuse applies throughout.

---

## 0. Motion Tiers (Hard Duration & Paint Budget)

| Tier | Duration Ceiling | Examples | Guardrails |
|---|---|---|---|
| **UI Feedback** | **`< 300ms`** | Press, toggle, copy morph, tooltip, inline validation, dropdown | Exits faster than enters (`~140–200ms` exit vs `~220–280ms` enter); zero animation on rapid keyboard-driven movement or high-frequency controls. |
| **Spatial / Sequenced Moves** | **`<= 400ms`** | Stepper draw-fill-wake, fly-into-bin + FLIP gap close, folder swallow, panel expansion | Compositor properties first (`transform`, `opacity`, `clip-path`). |
| **Page Navigation** | **`<= 600ms`** | View Transitions cross-fade (`~250ms` default), pixel-wave, logo/curtain cover | Never gates route navigation completion; interruptible. |
| **Intros / Entrances** | **Capped** | Keyhole, curtain, counter, hero reveal | **Never gates LCP paint.** Skipped automatically on repeat visit (`sessionStorage`) and under `prefers-reduced-motion: reduce`. |

**Visibility-First Principle:** Essential content is **visible by default in initial HTML** (including final stat/count values); animation enhances from a visible state and never traps content at `opacity: 0` if JS or observers fail.

---

## 1. Section Transitions (Taxonomy & Concrete Contracts)

Extends §21 with concrete engineering budgets and zero-bloat components (`components/detail-layer/SectionTransitions.tsx`):

- **7-pattern taxonomy:** animated edges (bubble / pixel / diagonal divider), fullscreen takeover, seamless blend (**max 1 per page**), typography zoom (letterform becomes the next section's surface), expanding panel, push-back (outgoing darkens + scales down while incoming overlaps), shared-element travel across sections.
- **`StickyStack`:** Pure CSS — `min-height: 100svh; position: sticky; top: 0;` with opaque backgrounds so natural DOM order covers prior sections (**zero `z-index` hacks**).
- **`ExpandingPanel`:** Scrubbed from `scale(0.6)`, `border-radius: 48px`, `opacity: 0` → full-bleed natural (`scale(1)`, `border-radius: 0`, `opacity: 1`) across viewport travel (`start: "top bottom"`, `end: "center center"`).
- **`PinnedSwap`:** Pinned panels crossfade outgoing `translateY(-40px)` / incoming `translateY(40px)`; **pin budget `~100px` scroll per step with a hard cap**; automatically unpins into a clean vertical stack on mobile (`< 768px`) and `prefers-reduced-motion: reduce`.
- **`WordOpacityManifesto`:** Scrubbed word-by-word opacity reveal (`0.15 → 1.0`, `0.1` stagger weight), pinned with a hard capped end distance (instant full `opacity: 1` under reduced motion).
- **Scrub discipline:** Use scroll-scrub **ONLY** for takeovers, pins, progress bars, and parallax. Content entrances trigger **once** — never blanket-fade every block on scroll.

---

## 2. Page Transitions (Vocabulary, Both-Pages-Alive, View Transitions & Pixel-Wave)

- **Selection vocabulary (match route relationship):** `curtain` = portfolio, `slide-over` = product, `shared-element` = card → detail, `circle` = checkout, `staggered-column` = section switch, `scale-and-fade` = calm default, `title-takeover` = blog/editorial, `diagonal` = product reveal.
- **Both-pages-alive choreography:** Outgoing page animates out **simultaneously** with the incoming page — never animate only the incoming view while the outgoing view vanishes instantaneously. Companion patterns in `components/page-transitions/`: `LogoCover`, `ScribbleReveal` (SVG stroke colored to destination surface), `DiagonalClipReveal` (diagonal clip + title blur-to-sharp), `BendingImages`, `ColorStack`.
- **View Transitions API specifications (`SafeViewTransition.ts`):**
  - Default cross-fade duration `~250ms`.
  - Shared-element continuity via `view-transition-name`.
  - **NEVER duplicate a `view-transition-name`** across simultaneously mounted DOM nodes — duplicate names cause browsers to silently abort the entire transition! For repeated cards/lists, use `view-transition-name: match-element` paired with `view-transition-class` (or assign a unique name strictly to the active transitioning card).
  - Always guard `transition.ready.catch(() => {})` so rejected/aborted transitions never throw unhandled promise rejections.
  - Enforced via automated duplicate `view-transition-name` check in `scripts/audit-implementation.mjs`.
- **`PixelWaveTransition`:** Columns generated dynamically by a helper from a configurable `count` (default `12`), `steps()` easing, subtle tile overlap to eliminate hairline flashes, viewport size re-checked before every run, automatic portrait/landscape orientation flip, and full DOM/timer cleanup after completion.
- **Mandatory rules reels omit:**
  1. Back-button / popstate **reverses** transition direction.
  2. Proper **scroll restoration** on back navigation (scroll to top on forward push).
  3. **Focus management** moving focus cleanly to destination heading/main landmark.
  4. Destination view renders underneath any cover immediately — animation **never gates navigation completion**.

---

## 3. Subtle Parallax (Depth Ordering & Restraint)

- **Depth ordering:** Far layers move slower, near layers move faster, nothing extraneous added to the page.
- **Mandatory Acceptance Test (`FLAT vs DEEP`):** Compare the section flat vs with parallax side-by-side — the result must feel **"gentle, never dizzy."**
- **`InnerImageParallax`:** Image counter-translates inside an `overflow: hidden` container with explicit overscan headroom (`~12–16%`); travel is **strictly capped small** (showpiece `60vh` travel is **banned as default**).
- **`ColumnWrapGallery`:** Multi-column gallery with per-column speeds + staggered offsets and seamless wrap-to-top using each column's measured height; reduces column count cleanly on mobile (`3 → 2 → 1`).
- **`FloatingOverText`:** Strict legibility budget — cap floating media dimensions, never obstruct headline/body copy for long, and tie speed variance to the reading storyline.
- **Declarative `data-speed` API (`DataSpeedLayer`):** Support `data-speed` per layer (starting depth ratio **`2 : 3 : 5`**) for both scroll and mouse variants; mouse parallax automatically disables on touch/coarse pointers.
- **Smoothing restraint:** Reject or cap heavy scroll smoothing (`smooth: 2`, `normalizeScroll`) in strict-UX tiers; keep touch scroll near-native; **`prefers-reduced-motion: reduce` disables parallax and smoothing completely**.

---

## 4. Scroll Animations (Pinned Vocabulary, Entrances, Progress Bar & Library Ladder)

- **Pinned vocabulary (`ScrollChoreography.tsx`):** `PinnedCarousel` (horizontal translate synced with side narrative text), expanding-card CTA, stepped highlight, pinned heading, stacking cards, traveling-photo section bridge, and media-scale clip parallax into an oversized stat (**real verified numbers only**).
- **Entrance variants by use case (`EntranceVariant`):** `blur-in` (focal attention), `tilt-in` (gallery cards), `mask-reveal` (portfolio imagery), `line-reveal` (editorial headlines), `CountUpStat` (**final number rendered in initial HTML**, animated cleanly on view), shrink header (`SmartHeader`), and `scroll-snap-type: y proximity` strictly for onboarding/story flows.
- **`ScrollProgressBar`:** Scrubbed linearly (`ease: "none"`, `start: "top top"`, `end: "bottom bottom"`), animating **`transform: scaleX(...)`** with **`transform-origin: left`** — **NEVER animate `width`**.
- **Library ladder rule (aligned with `s-tier-library-stack.md` §33):**
  1. **Lenis** default (only when smooth scroll genuinely helps; light damping) →
  2. **GSAP + ScrollTrigger** when scroll drives choreographed timelines →
  3. **Locomotive** only for heavy experimental art sites.
  Each rung is gated by `prefers-reduced-motion` and performance budgets.
- **Hard pin limit:** **Max ONE pinned scroll sequence per page**; mobile viewports (`< 768px`) receive a clean stacked vertical fallback.

---

## 5. Cursor Interactions (Whitelist, Blacklist & Parity)

- **Approved Whitelist (`components/cursors/CursorAddendum.tsx`):**
  - `StickySnapCursor` (morphs smoothly onto icon/button targets)
  - `CardSpotlight` (`--x` / `--y` CSS custom properties + crisp border glow)
  - `CursorDotGrid` (cursor-reactive glyph/dot field with hard cell count cap `<= 196`)
  - `CometTrailCursor` (last **34** pointer positions, shrinking stroke, SVG)
  - `ClickRippleLayer` (subtle origin click ring)
  - `MagnetField` (restrained fine-pointer pull)
  - `PressToFlattenHero` (press-and-hold flattens tilted hero cards with a full non-drag button toggle equivalent)
- **Blacklist:** Decorative particle trails, fairy dust, and rainbow/neon cursor clutter — **banned** except for explicit, deliberate brand moments.
- **Non-negotiable guardrails:** Desktop hover-capable fine pointers ONLY (`@media (hover: hover) and (pointer: fine)`); full touch & keyboard equivalents mandatory; spotlight-hidden content must be decorative-only or revealed on `:focus-within`; disabled under `prefers-reduced-motion: reduce`; **native cursor visibility is decided explicitly per project and NEVER hidden by default**.

---

## 6. Media Showcase Entrances

- **Intro selection menu (pick at most ONE per site):** image grid, counter, curtain, video-frame shrink-to-layout, name reveal, keyhole circle-mask (`KeyholeIntro`), or scroll hero. Counter, curtain, and keyhole intros are strictly duration-capped, **never gate LCP paint**, and skip automatically on repeat visits and reduced motion.
- **`SvgMaskReveal`:** Brand-shape / logo SVG mask grows to reveal full media — **scroll-scrubbed** (never a sluggish `1600ms` blocking timer).
- **`TypeAsMaskHero`:** Named hero archetype where bold display typography acts as a clean viewport mask over moving/editorial media.
- **`PixelStepReveal`:** Stepped mosaic tile entrance (**`18 → 15 → 12 → 9 → clear`**) for galleries and editorial heroes — explicitly distinct from a BlurHash loading placeholder.
- **Geometry & paint discipline:** Reserve final `aspect-ratio` / dimensions from first paint (zero CLS); animate `transform` / `clip-path` only; **max one paint-heavy hero element**; every hover reveal exposes a tap, focus, or load equivalent.

---

## 7. Micro-Interactions & Inbox Patterns (`MicroInteractionAddendum.tsx`)

- **Named micro-interactions:**
  - `CopyMorphButton`: icon morphs to check, label changes `Copy → Copied`, width transitions smoothly to fit with **zero layout jump**.
  - `FloatField`: floating label transitions `20px → 14px` (never vanishes like a placeholder), bottom underline grows outward from center.
  - `DrawFillWakeStepper`: check draws → connector fills (`~400ms` sequenced spatial tier) → next step wakes.
  - `MapPinDrop`: `200ms` drop with 2 restrained bounces + origin ripple (**map contexts ONLY**; reduced-motion renders calm fade + subtle static ring).
  - `FlyIntoBinDelete`: item arcs toward bin (`~400ms`) + FLIP gap collapse, paired with Undo when reversible.
  - `FollowReturnPhotoViewer`: `1:1` pointer drag tracking with damped spring return back to source thumbnail (plus Escape/button close).
- **Inbox patterns (`InboxActionSuite`):** folder-swallows-file with live badge count increment as confirmation, inline undo-in-row, star counter increment, pin-to-top, label morph in place, recipients `"+N"` collapse, and download state chain (`Download → Downloading → Saved`).
- **Validation & undo rules:** Positive inline validation updates live once valid; errors appear **on blur/submit directly beside the field**; error shake decays progressively in amplitude and always pairs with a clear non-motion icon + message. Prefer **Undo** over a confirmation modal strictly for truly reversible actions (keep explicit confirmation for irreversible destruction).
- **Asymmetric timing:** Exits/dismissals always run faster than entrances.
