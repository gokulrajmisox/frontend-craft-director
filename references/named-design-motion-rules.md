# Named Design & Motion System

> **Core Principle:** Never prompt or specify only *"make it modern"*, *"make it premium"*, or *"make it Awwwards-level."* Always name the exact hierarchy, layout, typography, media, motion, and micro-interaction decisions. Generic prompts produce generic AI design.

Original engineering and art-direction specification for **Frontend Craft Director** (Section 36). Companion working implementations live in [`Gokulraj-templates/components/microinteractions/`](https://github.com/gokulrajmisox/Gokulraj-templates/tree/main/components/microinteractions) plus the **Unslop Hero** and **App Hierarchy Dashboard** reference templates.

## Deduplication & Cross-Reference Map

This rulebook sharpens and operationalizes rules already introduced elsewhere in `frontend-craft-director` — it does **not** duplicate them:

| Topic | Existing Authoritative Reference | What This Rulebook Adds |
|---|---|---|
| General UX laws, unslop & hygiene | Section 32 ([`ux-design-rules.md`](./ux-design-rules.md)) | Concrete numeric motion specs, the 11-step Hero Unslop Sequence, and the 15-item pass/fail audit |
| Library selection (one engine per job) | Section 33 ([`s-tier-library-stack.md`](./s-tier-library-stack.md)) | Enforces naming the interaction before picking a library |
| Mandatory component adoption & section transition plans | Section 34 (`skill.md`) | Names the 10 stateful micro-interactions so agents build/adopt them explicitly |
| AI image editing & halftone fallback | Section 35 (`skill.md`), [`hero-composition.md`](./hero-composition.md) | Hero Unslop Sequence & optional hero media switch without forcing halftone |
| Base spring/easing tokens & 13 base patterns | [`motion-engineering.md`](./motion-engineering.md), [`interaction-patterns.md`](./interaction-patterns.md) | Reconciles easing choices for compact UI vs large overlays and adds 10 named micro-interactions |

### Explicit Easing Reconciliation (`ux-design-rules.md §3.3` vs Micro-UI)

- **Compact UI enter / exit (popovers, tooltips, menus, icon swaps, inline disclosures, `<300ms`):** Use custom **`ease-out`** curves (e.g. `cubic-bezier(0.22, 1, 0.36, 1)`) for both enter and exit so small controls stay snappy, calm, and legible without rushing out harshly.
- **Large overlay dismissal (full-screen drawers, modal sheets, slide-over panels):** Per [`ux-design-rules.md §3.3`](./ux-design-rules.md), a faster **`ease-in`** exit (`~60–75%` of enter duration, e.g. `180ms` close vs `320ms` open) remains appropriate when a heavy surface needs to get out of the user's way immediately.
- **On-screen movement / morphing (gliding pills, navbar shrink, FLIP layout glides):** Use **`ease-in-out`** (`cubic-bezier(0.45, 0, 0.2, 1)` or `cubic-bezier(0.65, 0, 0.35, 1)`).
- **Progress bars & continuous spinners only:** `linear`.

---

## 1. Visual Hierarchy

- **One dominant element wins first:** On every viewport, exactly one headline, key metric, hero photograph, or primary action commands first attention.
- **Visible secondary step-down:** Supporting labels, metadata, and secondary actions must visibly step down in **size, weight, contrast, or spatial position** — never compete with the focal element.
- **No flat equal importance:** Do not style every card, badge, label, and button with identical weight, border, shadow, and surface emphasis.
- **One-second primary action test:** A first-time visitor must be able to identify the primary action within one second without reading surrounding paragraphs.

## 2. Layout and Spacing

- **8-point spacing grid:** Use multiples of `8px` (`8`, `16`, `24`, `32`, `40`, `48`, `64`, `80`, `96`, `128`) for layout rhythm, padding, and vertical cadence (`4px` permitted solely for optical micro-adjustments between icon and label or tight hairline metadata).
- **Spread the hero composition:** Distribute hero title, supporting copy, primary media, and primary CTA across the canvas (asymmetric editorial anchoring, corner tension, diagonal balance) instead of stacking everything in one centered column.
- **No decorative eyebrows:** Remove eyebrow labels unless they carry real, non-redundant information (date, issue number, category filter, live status).
- **Earn every word in the hero:** Cut hero copy that does not explain the product, create emotion, or drive the next action.
- **Simple header:** Logo, essential navigation links, and one clear primary action — no cluttered mega-bars or competing pills.
- **Recompose for mobile:** Re-architect layout, reading order, visual crop, and action reachability for `375px` viewports instead of shrinking the desktop layout proportionally.

## 3. Typography

- **Distinctive brand-matched typeface:** Choose a typeface with unmistakable character aligned to the domain rather than default system/AI fallbacks (`Inter`, `Roboto`, `Arial` alone for display headings).
- **Maximum 3–4 font sizes per surface:** Constrain each page or app view to a tight, intentional type scale (e.g., Display, Section/H2, Body, Micro/Label).
- **Define the scale before building:** Establish exact sizes, weights, tracking, and line-heights as CSS custom properties before writing section markup.
- **Art-directed mechanics:** Apply tight negative tracking on large display type, slightly looser tracking on small uppercase metadata, tighter line-height on headlines than body copy, and `tabular-nums` for aligned/rolling numbers. Typography is structure, not decoration added later.

## 4. Media and Depth

- **Full-bleed when media earns it:** Let strong photography or video span the viewport or dominant panel rather than shrinking it inside a padded rounded box.
- **Subject inside the scene:** Place imagery directly into the environment/canvas instead of trapping every asset inside a generic small rounded card.
- **Selective layered glass:** Use translucent glass layers (`backdrop-filter`) only where they measurably improve foreground hierarchy and text legibility over live media — never scatter glass cards over flat backgrounds.
- **Directional ambient light & shadow:** Give depth a coherent light source — combine subtle directional contact shadows, soft ambient elevation, and tasteful blur layers rather than flat uniform drop shadows.
- **Single decisive hero media by default (no mandatory multi-image switcher):** Most strong heroes work best with **one** commanding photograph, video, typographic stage, or 3D scene matching the selected template. Add a multi-image hero scene switcher (`2–3` cycling images) **only** when the selected template or user explicitly wants scene switching — never bolt a 3-photo switcher + dot rail onto every website.
- **Performance & mobile discipline:** Serve responsive sizes, explicit `aspect-ratio` (zero CLS), compressed assets, lazy-loading below the fold, and crisp mobile focal crops (`object-position`).

## 5. Hero Unslop Sequence (Diverse Templates First → Zero Hero Repetition · Strict UX & Real Components)

**STEP 0 — Pick a genuinely fitting template from the 275-template library (STOP repeating one hero style):**
1. **Hard Anti-Repetition Rule (No Cookie-Cutter 3-Image Poster Default):** NEVER stamp the same hero layout onto every website. Specifically, do **NOT** default to a full-bleed 2–3 image rotating scene-switcher + bottom wordmark + side dot rail (`templates/landing-pages/unslop-hero/` / `rejouice-agency` pattern) across unrelated projects. `UnslopHero` is **only 1 of 275 reference templates** — not the default hero formula.
2. **Query and inspect actual template hero source files first:** Search `Gokulraj-templates/registry/templates-index.json` via `node scripts/search-registry.mjs` across all 7 collections (`01-awwwards-clones/`, `02-apple-product/`, `03-fashion-agency/`, `04-gaming/`, `05-hidden-gems/`, `06-saas-modern/`, `07-new-batch/`, `templates/`), shortlist **2–3 distinct templates** that match the brand's actual category (fashion lookbook, editorial magazine, portfolio, agency, SaaS/dev tool, 3D product, gaming, architecture, etc.), **open the chosen template's real hero source file**, and adopt **its actual hero architecture, composition, and image count**.
3. **Other UI styles allowed when templates are not enough:** UI style is **flexible** — if no existing template matches the concept, freely craft another intentional visual style (editorial, luxury minimal, Swiss/brutalist, halftone photo-into-paper, kinetic typography, interactive 3D/WebGL, dashboard/SaaS, experimental art direction, etc.). What stays **strictly prohibited** is low-effort generic AI slop (e.g., lazy 2-column SaaS split-screen hero with left-stacked boilerplate text + right rounded-rectangle photo box on editorial/artist/fashion/brand sites).

Then enforce these 11 strict UX & craft checks on every adapted or custom-styled hero:

1. **Remove the eyebrow** (unless it carries concrete metadata).
2. **Cut clutter** — strip extra badges, floating pills, stats strips, and filler paragraphs.
3. **Change the typeface** — replace generic display fonts with a brand-matched typeface.
4. **Fix the type scale** — lock to 3–4 distinct sizes with clear contrast and line-height.
5. **Give media commanding presence** — match the selected template's real hero framing (single decisive photo, editorial spread, kinetic type stage, 3D/WebGL canvas, or full-bleed poster — never trapped in a generic rounded card box).
6. **Spread the layout without subject collision (Strict UX)** — anchor wordmark/title, copy, media, and CTA with intentional spatial grammar so paragraphs, stacked pills, and buttons **NEVER collide across the subject's face, torso, or focal silhouette**.
7. **Strictly adopt real desktop + mobile navigation patterns** — wire real navigation from `Gokulraj-templates/components/navigation/` for desktop (`FullScreenNav`, `ExpandingNotchNav`, `MorphingNav`, `TopDrawerNav`, `PageSwitcherNav`, `ExpandingBarNav`, `BottomFloatingNav`, or `SmartHeader`) and `components/tab-bar/` for mobile (`ShrinkingTabBar`, `FloatingPillTabBar`, `GrowingMenuTabBar`, `SwipeTabs`, `BottomSearchBar`, `PushDrawer`, etc.), keeping top chrome clear and uncluttered.
8. **Add a short preloader only if it improves perceived quality** — fast (`<=900ms`), never blocks content unnecessarily, skipped under `prefers-reduced-motion`.
9. **Reveal text with refined easing after loading** — clean mask/translate rise with custom `ease-out` and subtle stagger (`~0.07s`).
10. **Keep hero controls minimal (NO default 3-image switcher)** — do **NOT** add a 2–3 image scene switcher or side dot rail by default; only include a media switch when the chosen template or user explicitly requires scene switching, and dock it cleanly without cluttering the subject.
11. **Verify mobile composition separately (Strict UX)** — inspect and adjust `375×812` crop, stacking order (unobstructed focal image + clean typography), thumb-reachable navigation, `>=44px` tap targets, and zero horizontal overflow independently from desktop.

## 6. Practical UI Animation Rules

Apply these exact mechanics whenever building interactive controls and transitions:

1. **Tactile press:** Buttons scale to `0.97` on `:active` (unless disabled).
2. **Never enter from `scale(0)`:** Start entrances at `scale(0.95)` + `opacity: 0` (soft, grounded arrival — never pop from a point).
3. **Instant warm tooltips:** After the first tooltip in a group opens, subsequent tooltips open immediately with **no delay and no repeated entrance animation** until the warm window expires.
4. **Trigger-anchored origin:** Popovers, menus, and dropdowns compute and apply `transform-origin` from the **exact trigger element** that opened them.
5. **Fast everyday UI:** Keep normal UI animations **under `300ms`** (except intentional continuous gestures like hold-to-delete, drag, or elastic pull).
6. **No keyboard-driven motion:** Do not animate rapid keyboard-driven movement (arrow-key list focus jumps, shortcut toggling, tabbing through inputs).
7. **Protect high-frequency UI:** Do not add hover animation to high-frequency controls people click dozens of times an hour (spreadsheet cells, dense toolbar icons, command rows).
8. **Move the child, not the parent:** On hover, transform an inner child element instead of the hovered outer wrapper whenever boundary shift could cause jitter/flicker.
9. **44px minimum tap target:** Every interactive control exposes at least `44px × 44px` hit area (use an expanded `::before` / `::after` hit area with negative inset around compact visual icons).
10. **Easing polarity:** Compact UI **enter/exit uses `ease-out`** (large overlay dismissal may use faster `ease-in` per Reconciliation above); **on-screen movement uses `ease-in-out`**.
11. **Fine-pointer hover guard:** Wrap hover animations inside `@media (hover: hover) and (pointer: fine)` so touch devices never get stuck hover states.
12. **Custom easing curves:** Prefer intentional `cubic-bezier(...)` tokens (e.g. `--ndm-ease-enter: cubic-bezier(0.22, 1, 0.36, 1)`) over generic built-in `ease`.
13. **Icon crossfade blur:** Apply approximately `2px` blur (`filter: blur(2px)`) during icon crossfades so two overlapping strokes never visually collide mid-swap.
14. **Grouped stagger:** Stagger grouped entrances by approximately **`0.07s` (`70ms`)** per item rather than moving the whole block as one slab.
15. **In-place layout swaps:** Use `popLayout`-style behavior (position exiting item out of flow or reserve fixed geometry) so siblings never jump when content swaps in place.
16. **Arc travel paths:** When an element travels across the viewport (e.g. add-to-bag thumbnail, flying badge), move it along a **curved arc**, not a straight line.
17. **Peak elevation on arc:** At the apex of a travelling arc, **scale up slightly and grow its shadow** so it feels physically lifted off the surface.
18. **Odometer rolling numbers:** Animate changing counts/metrics by rolling digits vertically like an odometer (with `tabular-nums`) instead of flashing instantaneously.
19. **Compositor properties first:** Animate `transform` and `opacity` (plus `clip-path` when masked); avoid animating `width`/`height`/`top`/`left`/`margin`.
20. **Scoped `will-change`:** Apply `will-change: transform` only where it fixes real measured jitter during an active interaction, and clear/remove it once settled.
21. **Universal reduced motion:** Every animation system must respect `@media (prefers-reduced-motion: reduce)` with instant, calm, fully functional state changes.

## 7. Named Micro-Interactions (10 Required Specs)

AI agents will **not** produce these unless explicitly requested by name. Use these exact names in plans, prompts, and PRs. Reference implementations live in `Gokulraj-templates/components/microinteractions/`.

| Name | Component | Interaction Contract | Reduced-Motion Fallback |
|---|---|---|---|
| **Toggle squash** | `ToggleSquash` | Knob stretches horizontally while sliding across the track, then settles back to a clean circle on landing | Instant slide, no stretch |
| **Hold-to-delete** | `HoldToDelete` | Progress fills smoothly while pointer/Space/Enter is held; releasing before completion smoothly reverses progress and cancels | Instant label/bar progress update, full keyboard hold + confirm |
| **Gliding tab** | `GlidingTabs` | Active indicator pill stretches during travel: **leading edge departs first**, **trailing edge catches up** | Instant pill jump to active tab |
| **Menu-from-button** | `MenuFromButton` | Menu expands directly from `transform-origin` anchored to the exact clicked trigger button; Esc closes and restores focus | Instant open/close at trigger position |
| **Skeleton handoff** | `SkeletonHandoff` | Shimmer placeholder cross-morphs into loaded content inside identical reserved geometry (**zero layout jump**) | Static subtle placeholder → instant content swap |
| **Button-to-progress** | `ButtonToProgress` | Action button morphs into its own inline progress bar, then transitions cleanly into a completion action/state | Instant state label/width update |
| **Search unroll** | `SearchUnroll` | Compact `44px` search icon button smoothly expands into the full input field; Esc clears or collapses and returns focus | Instant expand/collapse |
| **Drag tilt** | `DragTiltCard` | Card rotates/tilts proportionally to live drag velocity and settles back naturally with damped recovery on release | Static drag/focus feedback, no tilt rotation |
| **Elastic pull** | `ElasticPull` | Overscroll/pull beyond boundary applies progressive resistance stretch, then snaps back with controlled elasticity | Clamped scroll/indicator feedback, no stretch |
| **Liquid heart** | `LiquidHeart` | Animated SVG liquid wave crest rises past both top heart lobes (`translateY(-8px)` — zero unfilled white crescent) & sloshes inside the heart clip with tactile pop bounce (`1 → 1.24 → 0.94 → 1`), expanding micro-ring, and 6 radial splash droplets, then settles calmly (`aria-pressed`); pill enforces `width: max-content; flex-shrink: 0; white-space: nowrap;` so numeric counts never spill outside narrow grid tracks — never a bare flat `scaleY` rectangle | Instant filled/unfilled state swap |

## 8. Restraint and Accessibility

- **Purpose over spectacle:** Motion must explain **state, origin, hierarchy, or feedback** — never decorate routine tasks.
- **Keep frequent workflows quiet:** Remove gratuitous transitions from repetitive navigation, data-entry, and keyboard-heavy actions.
- **Unmistakable keyboard focus:** Maintain crisp `:focus-visible` indicators on every interactive element, never obscured by sticky chrome or overflow clipping.
- **Full non-hover parity:** Touch, keyboard, and reduced-motion users must retain **100%** of functionality with zero hover-only controls or gestures.
- **Never hide essential content behind animation:** Critical headlines, prices, forms, and actions must stay accessible if JS animation is slow, interrupted, or disabled.

## 9. Named Design & Motion Audit Checklist (15 Pass/Fail Checks)

Run before declaring any page, app shell, or interactive module complete. Record real evidence (file paths, selectors, measured behavior, screenshots) — a checked box alone is not proof.

| # | Check | Pass Criterion |
|---|---|---|
| 1 | Explicit named specs | Plan/PR names hierarchy, type scale, hero layout, and specific micro-interactions (no vague "make it premium") |
| 2 | One dominant element | Single headline, metric, image, or action wins visual hierarchy on each viewport |
| 3 | One-second primary action | Primary CTA is identifiable within 1 second with clear secondary step-down |
| 4 | 8-point spacing grid | Layout padding, gaps, and section rhythm use 8pt multiples (`4px` optical only) |
| 5 | Type scale discipline | Distinctive brand-matched typeface; max 3–4 font sizes per surface defined as tokens |
| 6 | Hero diversity & Unslop Sequence | Hero matches a domain-appropriate template from the 275-template library (NOT a recycled 3-image switcher poster by habit); unnecessary eyebrow removed, clutter cut, commanding media, spread layout, simple header |
| 7 | Separate mobile recomposition | Verified at `375×812` independently — recomposed layout, zero horizontal overflow |
| 8 | Media & directional depth | Strong imagery placed in scene (no small-card jail); layered glass only for readability; coherent light source |
| 9 | `:active` & entrance physics | Buttons press to `scale(0.97)`; entrances start at `scale(0.95) + opacity: 0` (never `scale(0)`) |
| 10 | Origin-aware menus & warm tooltips | Menus scale from trigger `transform-origin`; subsequent tooltips skip delay/re-animation |
| 11 | Duration & hover discipline | Normal UI transitions `<300ms`; hover wrapped in `@media (hover: hover) and (pointer: fine)`; high-freq UI kept quiet |
| 12 | Tap targets & focus | Every control has `>=44px` hit area (or expanded hit area), visible `:focus-visible`, and full keyboard support |
| 13 | Icon crossfade & stagger | Icon swaps use `~2px` blur crossfade; grouped entrances stagger `~0.07s`; swaps avoid layout jump |
| 14 | Named micro-interactions | Requested interactions (Toggle squash, Hold-to-delete, Gliding tab, Skeleton handoff, etc.) implemented accurately |
| 15 | Reduced motion & no leakage | `@media (prefers-reduced-motion: reduce)` verified calm & functional; zero dead controls or technical UI leakage |
