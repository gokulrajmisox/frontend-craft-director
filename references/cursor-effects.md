# Reference Module: `cursor-effects`

# 36 Ways to Move a Cursor
### CURSOR EFFECT SPECIMEN — ONE POINTER. 36 EFFECTS.

*(Complete catalogue note: the requested specimen includes **38 named effects** across 5 families. All 38 effects are preserved intentionally—none are dropped.)*

**Canonical skill:** [`skill.md`](../skill.md) (Sections 4, 5, 10, 26)
**Working specimen & engine:** [`examples/cursor-specimen/`](../examples/cursor-specimen/)

---

## 1. Core Experience Rules (Non-Negotiable)

- **Optional & context-aware:** Desktop pointer effects earn their place in creative portfolios, exhibition landings, and interactive specimens—never on checkout flows, enterprise forms, or dense coding editors where native cursor precision rules.
- **Preserve the native cursor when inappropriate:** Keep `cursor: auto` / `text` / `pointer` visible over inputs, prose selection, and precision controls. Only hide the native cursor (`cursor: none`) inside an explicit opt-in showcase stage where the custom visual provides clear crisp positioning.
- **Disable on touch devices:** Gate activation strictly behind `window.matchMedia("(hover: hover) and (pointer: fine)").matches`. Zero invisible DOM/canvas loops on phones or tablets.
- **Never block interaction:** Every custom cursor overlay MUST carry `pointer-events: none` and never intercept clicks, text selection, native drag-and-drop, scrolling, or context menus.
- **Keep visuals inside viewport bounds:** Clamp edge-hugging tooltips, magnifiers, and labels cleanly within `window.innerWidth × window.innerHeight` with `12–16px` margin.
- **Respect `prefers-reduced-motion`:** Pause trails, bursts, confetti, and continuous spring oscillation cleanly; revert to native cursor or crisp minimal static reticle.
- **Contrast & readability:** Maintain legible contrast on tooltips/invert circles and never obscure focal copy or interactive buttons.
- **Graceful low-performance fallback:** Prefer Canvas 2D for multi-particle trails/physics fields and DOM transforms for crisp vector/text badges; automatically downgrade or deactivate on slow frames.
- **Zero listener sprawl:** Run **one single pointer tracking system** and **one single `requestAnimationFrame` loop**—never attach 38 independent `mousemove` listeners or run all effects simultaneously!

---

## 2. Shared Cursor Engine Architecture

```text
window pointermove / pointerdown / pointerup / scroll / visibilitychange
        │
        ▼
┌──────────────────────────────────────────────────────────┐
│  SharedCursorEngine (ONE listener set + ONE rAF loop)    │
│  • Raw (x, y), smoothed (sx, sy), prev (px, py)          │
│  • Velocity (vx, vy, speed) & heading angle (rad)        │
│  • Fixed-size ring buffer of pointer history (trail)     │
│  • Pressed state, hold duration (ms), active hover target│
│  • Reduced-motion + fine-pointer capability gate         │
│  • Dynamic mount / swap / dispose of ONE active module   │
└──────────────────────────────────────────────────────────┘
        │
        ├──► Canvas 2D Effect Module  (trails, ink, pixels, particles, fields)
        ├──► DOM Transform Module     (lag ring, text ring, label, tooltip, ripple)
        └──► Target-Coupled Module    (magnetic, snap, tilt card, spotlight)
```

Every effect implements one uniform module interface:
- `id`: kebab-case identifier (e.g., `"dot-trail"`)
- `name`: display name (e.g., `"Dot Trail"`)
- `category`: `"trail" | "focus" | "hover" | "feedback" | "spatial"`
- `renderer`: `"canvas" | "dom" | "svg"`
- `description`: when to use it and when to avoid it
- `update(ctx, state, dt)`: frame-rate-independent update (sleeping cleanly when idle!)
- `onPointerDown` / `onPointerUp` / `onReset` optional lifecycle hooks

See the full live engine and all 38 effect implementations in [`examples/cursor-specimen/`](../examples/cursor-specimen/).

---

## 3. Complete 38-Effect Specimen Catalogue

### Category A — Trail Effects (1–15)

| # | Effect Name | Renderer | Motion & Visual Signature | Best Use Case | Avoid On |
| --- | --- | --- | --- | --- | --- |
| 01 | **Dot Trail** | Canvas | Crisp tapering sequence of dots sampled from ring buffer with alpha decay | Minimal creative portfolios | Reading-heavy docs |
| 02 | **Line Trail** | Canvas | Continuous velocity-modulated ribbon stroke connecting recent history points | Editorial/sketch showcases | Precision drawing tools |
| 03 | **Ghost Copies** | Canvas | Translucent fading silhouette stamps left behind at spaced pointer intervals | Experimental type/brand sites | Utility SaaS |
| 04 | **Lag Ring** | DOM | Crisp hairline circle trailing behind pointer via frame-rate-independent exponential spring | Photography galleries, studio sites | Tiny button clusters |
| 05 | **Dot & Ring** | DOM | Instantaneous precision center dot paired with a softly trailing outer ring | Luxury / architectural portfolios | Dense spreadsheets |
| 06 | **Elastic Blob** | DOM | Soft organic circle that stretches along velocity vector (`scaleX`/`scaleY` + rotate) | Playful creative agencies | Serious fintech/legal |
| 07 | **Gooey Follow** | SVG/Canvas | Clustered metaball circles connected by soft radial falloff / blur-contrast filter | Experimental art microsites | Low-end mobile/Safari (filter cost) |
| 08 | **Comet Tail** | Canvas | High-velocity tapered luminous tail whose length scales smoothly with pointer speed | Fast interactive launches | Long-form articles |
| 09 | **Follow Chain** | Canvas | Articulated chain of 10 damped spring nodes pulling smoothly behind the cursor | Playful narrative canvases | Checkout/forms |
| 10 | **Word Trail** | DOM/Canvas | Cycling short editorial words/letters stamped subtly along slow pointer movement | Type foundry specimens | Body text reading areas |
| 11 | **Sparkles** | Canvas | Sparse 4-point star flecks spawned only on movement, fading smoothly upward | Celebration moments / hero accents | Continuous all-page spam |
| 12 | **Confetti** | Canvas | Velocity-nudged tumbling micro-rectangles spawned sparsely on movement/click | Milestone/launch demos | Everyday dashboards |
| 13 | **Ink Brush** | Canvas | Variable-width organic calligraphic wash stroke tapering inversely with speed | Illustration/cultural sites | Technical interfaces |
| 14 | **Pixel Trail** | Canvas | Quantized grid cells lighting up beneath pointer and decaying discretely | Retro-digital / hardware / shader labs | Luxury warm serifs |
| 15 | **Orbit Dots** | Canvas | Three micro-dots orbiting the trailing cursor anchor at offset phases | Spatial / scientific microsites | High-density navigation |

### Category B — Direction & Focus Effects (16–19)

| # | Effect Name | Renderer | Motion & Visual Signature | Best Use Case | Avoid On |
| --- | --- | --- | --- | --- | --- |
| 16 | **Heading Arrow** | SVG/DOM | Minimal directional arrow rotating smoothly toward pointer travel vector | Wayfinding / directional showcases | When cursor stands still on text |
| 17 | **Crosshair** | DOM/Canvas | Crisp full-stage or local X/Y hairline ticks framing exact pointer coordinates | Photography, architecture, CAD/specs | Casual consumer marketing |
| 18 | **Spotlight** | DOM/CSS | Soft radial reveal illuminating a matte surface directly beneath the pointer | Dark editorial plates, texture reveals | Bright white minimal sites |
| 19 | **Invert Circle** | DOM | `mix-blend-mode: difference` circular lens inverting ink and canvas cleanly | High-contrast monochrome/editorial sites | Low-contrast busy photography |

### Category C — Hover & Attraction Effects (20–26)

| # | Effect Name | Renderer | Motion & Visual Signature | Best Use Case | Avoid On |
| --- | --- | --- | --- | --- | --- |
| 20 | **Hover** | DOM | Subtle ring expansion & tint shift confirming interactive target readiness | Studio portfolios & galleries | Mobile/touch |
| 21 | **Snap** | DOM | Cursor frame morphs cleanly to wrap the hovered element's bounding rect | Minimal navigation bars, index rows | Large multi-line paragraphs |
| 22 | **Magnifier** | DOM/Canvas | Circular optical loupe showing scaled detail of texture/photography/specimen | Product craftsmanship, print/detail view | Low-res raster images |
| 23 | **Hover Grow** | DOM | Cursor dot smoothly expands into a calm soft disc over actionable items | Editorial image grids | Form inputs (`cursor: text`) |
| 24 | **Magnetic** | DOM | Subtle mutual pull between pointer and hovered interactive chip/CTA (clamped `±10px`) | 1 primary hero/nav target | Dense rows of buttons |
| 25 | **Snap to Button** | DOM | Ring locks precisely onto the center/edges of nearest button within small capture radius | Interactive kiosks / showcase CTAs | Tight toolbars (fights user intent) |
| 26 | **View Label** | DOM | Pill badge (`"View"`, `"Play"`, `"Inspect"`) trailing cleanly over media cards | Case-study galleries | Buttons already labeled clearly |

### Category D — Feedback & Interaction Effects (27–33)

| # | Effect Name | Renderer | Motion & Visual Signature | Best Use Case | Avoid On |
| --- | --- | --- | --- | --- | --- |
| 27 | **Alert Tooltip** | DOM | Compact edge-clamped contextual feedback pill following pointer (e.g., `"Copied"`, `"Locked"`) | Interactive labs & demos | Critical error alerts (use inline text!) |
| 28 | **Text Ring** | SVG | Circular rotating micro-typography ring (`"SCROLL • EXPLORE •"`) around pointer | Exhibition entry stages | Dense UI where it causes noise |
| 29 | **Click Ripple** | Canvas/DOM | Expanding hairline concentric ring radiating from exact click coordinates | Tactile feedback on blank canvases | Spam-heavy gaming HUDs |
| 30 | **Click Burst** | Canvas | Restrained radial burst of 8–10 crisp tapered dashes on click (never continuous!) | Rewarding discrete actions | Routine navigation links |
| 31 | **Hold to Fill** | SVG | Radial progress arc fills smoothly around cursor during press-and-hold confirmation | Destructive / dramatic confirm actions | Primary everyday links (always pair with click fallback) |
| 32 | **Drag Select** | DOM/Canvas | Crisp marquee selection rectangle drawn dynamically from pointer-down origin | Media/workspace selection canvases | Single-column reading blogs |
| 33 | **Text Select** | DOM | Vertical precision I-beam caret bar scaling gracefully over selectable prose | Editorial reading experiences | Canvas-only games |

### Category E — Spatial & Physics Effects (34–38)

| # | Effect Name | Renderer | Motion & Visual Signature | Best Use Case | Avoid On |
| --- | --- | --- | --- | --- | --- |
| 34 | **Repel Dots** | Canvas | Local lattice of dots pushed radially outward by pointer proximity, springing home | Hero backdrops & creative labs | Text-heavy sections |
| 35 | **Grid Bulge** | Canvas | Architectural hairline grid curving smoothly outward toward pointer (lens warp) | Technical/design-system showcases | Data tables |
| 36 | **Compass Field** | Canvas | Grid of micro-needles rotating in unison to point smoothly toward the cursor | Interactive posters & specimens | Busy photo backgrounds |
| 37 | **Tilt Card** | DOM | Perspective-clamped (`±8°`) 3D tilt + specular sheen coupled to cursor offset | Single featured object / collectible pass | Every card in a 20-card grid |
| 38 | **Rubber Band** | Canvas/SVG | Anchored elastic tether bending smoothly toward pointer displacement and snapping home | Playful interactive dividers / toys | Serious transactional workflows |

---

## 4. Performance & Lifecycle Checklist

- **One global listener:** Bind `pointermove`, `pointerdown`, `pointerup`, and `pointerleave` exactly once on the stage container / window.
- **Passive listeners:** Use `{ passive: true }` on pointer/scroll tracking.
- **Canvas DPR cap:** Cap backing canvas pixel ratio at `Math.min(window.devicePixelRatio || 1, 2)` and resize via `ResizeObserver`.
- **Single-effect isolation:** Switching effects clears residual particles/DOM state (`onReset`) immediately so zero memory leaks accumulate across rapid switching.
- **Idle sleep:** Stop doing work when the tab is hidden (`document.hidden`) or reduced motion is enabled.
- **Full cleanup:** Cancel `requestAnimationFrame`, disconnect `ResizeObserver`, and remove every event listener on unmount.

---

## 5. Bad vs. Good Cursor Direction

| Bad (Distracting / Broken) | Good (Intentional / Production) |
| --- | --- |
| Attaching 38 independent `mousemove` listeners and stacking 5 trails simultaneously | Single `SharedCursorEngine` activating exactly ONE effect module cleanly |
| `cursor: none` globally over `<input>`, `<textarea>`, and mobile touch screens | Native cursor preserved over inputs/prose; disabled entirely on `(pointer: coarse)` |
| Constant blinding confetti bursts obscuring buttons and headings | Restrained velocity-scaled trails or subtle context-aware badges with `pointer-events: none` |
| Ignoring `prefers-reduced-motion` or leaving rAF loops running in background tabs | Live reduced-motion listener + `visibilitychange` pause + complete unmount disposal |
