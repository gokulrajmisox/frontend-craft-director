# Example & Validation Scenario 2: Product Website with Shared-Element & Fullscreen Takeover Transitions

Use this brief with [`skill.md`](../skill.md) (**Sections 17, 21, 23**) and [`references/section-transition-direction.md`](../references/section-transition-direction.md) when building a flagship hardware or software product website where the product object itself anchors visual continuity across scroll chapters and interactive inspection views.

---

## Copy-Paste Prompt

```text
Follow frontend-craft-director/skill.md as a binding quality standard,
including Section 17 (Interaction patterns), Section 21
(section-transition-direction), and Section 23 (7-step decision protocol).
Consult references/section-transition-direction.md for implementation patterns.

Task: Build a flagship product website for a precision hardware audio interface
(or software product with real high-resolution product mockups) using
shared-element and fullscreen takeover transitions.

Pre-implementation decisions (Section 23):
- Visual thesis: A calm, tactile industrial-design showcase where the machined
  product hardware glides continuously from hero overview into full-screen
  craft inspection without breaking spatial context.
- Section relationships & selective transitions (choose ONLY what fits):
  - Hero Overview -> Engineering Deep-Dive: 07 Shared Elements (scroll-linked
    GSAP Flip.fit() + ScrollTrigger on a dedicated sibling layer with matching
    4:3 anchor slots—zero DOM reparenting, zero aspect squish—rebuilt cleanly
    on debounced width resize).
  - Engineering Deep-Dive -> Studio Environment Story: 02 Fullscreen Takeover
    (a framed studio photograph expands via compositor-safe clip-path: inset
    during scroll to fill 100vw x 100svh, ramping a bottom scrim before chapter
    copy appears, with onFocusCapture scroll-to-complete keyboard safety).
  - Quiet Editorial Acoustics Note -> Modular Accessories Grid -> Fullscreen
    Accessory Spec Dialog: 07 Shared Elements (interactive Framer Motion
    LayoutGroup + layoutId expanding the clicked 4:3 product card media cleanly
    into an accessible modal with Tab focus trap, body scroll lock, Escape
    dismiss, and focus return). (If replacing the static studio photo with a
    motion feature reel, swap 02 Fullscreen Takeover for 05 Expanding Panel
    rather than stacking 4 transitions back-to-back.)
  - Pricing / Technical Specs / FAQ / Footer: Clean tabular typography and
    spacing only (no cinematic transitions; apply Section 17 Accordion Expand
    and Add to Cart / Configure contracts truthfully).
- Explicitly OMIT: Animated Edges, Typography Zoom, Push-back Effect, and heavy
  WebGL 3D (high-resolution studio product renders + FLIP/clip-path transitions
  deliver sharper optics and faster mobile loads).

Motion, interaction & accessibility rules:
- Maintain strict separation of runtimes: GSAP ScrollTrigger + Flip.fit() owns
  scroll-linked transitions; Framer Motion owns interactive product card modal
  expansion only (never animate the same DOM node with both).
- Protect live typography and hardware proportions from distortion during
  FLIP/layoutId transitions (uniform 4:3 media containers; inline borderRadius;
  layout="position" or crossfade for headings).
- Every control works end-to-end (color finish selector, audio preview toggle,
  interactive modal focus trap/Escape/focus restoration, accordion specs).
- Mobile recomposition (< 768px): disable cross-column scroll FLIP flight via
  (max-width: 767.98px) in favor of direct vertical presentation; shorten
  Fullscreen Takeover pin to +=65%; verify min-h-[100svh] and zero horizontal
  overflow.
- Under prefers-reduced-motion: instant clean transitions, fully visible copy,
  and intact focus management.

Verification:
- Test scroll Flip.fit() across window resizes (1440px -> 1024px -> 1440px),
  forward/reverse Fullscreen Takeover + keyboard Tab onto its CTA, interactive
  modal Tab focus trap + Escape + parent state updates (Add to Cart inside
  modal), reduced motion, narrow mobile (375px), console errors, and
  typecheck/build.
```

---

## Validated Agent Execution Blueprint (Section 23 Walkthrough)

This worked blueprint verifies clean role boundaries between GSAP and Framer Motion, strict 3-transition restraint, genuine product continuity, and full accessibility compliance:

### 1. Product, Audience & Visual Identity
- **Product & audience:** Flagship industrial desktop audio interface (`Monolith One`) targeting mastering engineers, composers, and industrial-design-conscious studio owners.
- **Visual thesis:** Anodized studio precision—warm alabaster canvas (`#f4f2ee`), milled-slate surfaces (`#e8e5df`), obsidian ink (`#141517`), subtle shadow tint (`rgba(20, 21, 23, 0.08)`), and one calibrated signal-amber action color (`#c4551d`) reserved for primary CTAs and active LED indicators.
- **Typography:** Neo-grotesk display with tight tracking for hardware claims, crisp readable sans for body copy, and slashed-zero monospace (`font-variant-numeric: tabular-nums slashed-zero`) for sample rates, dB specs, and impedance readouts.

### 2. Section Relationship Map & Selective Transition Contract

| Boundary | Relationship | Technique Selected | Runtime & Compositor Path |
| --- | --- | --- | --- |
| Hero Split → Hardware Architecture Stage | Product introduced in context → centered for acoustic inspection | `07. Shared Elements` (scroll-linked) | GSAP `Flip.fit()` + `ScrollTrigger` (`scrub: true`, `scale: true`) on a dedicated sibling traveler moving across matching `4:3` slots (zero DOM reparenting or aspect squish), rebuilt on debounced width resize |
| Architecture Stage → Studio Atmosphere Chapter | Technical detail → real studio environment hero | `02. Fullscreen Takeover` | GSAP `ScrollTrigger` (`pin: true`, `end: "+=95%"` desktop / `"+=65%"` mobile) animating `clip-path: inset(14% 16% round 24px) → inset(0% round 0px)` + counter-scale `1.08 → 1.0` + scrim ramp + `onFocusCapture` keyboard scroll reveal *(optional swap: `05. Expanding Panel` if this chapter is a video reel)* |
| Studio Chapter → Acoustics Note → Accessories Grid | Breathing editorial interlude before product grid | **None** (quiet whitespace & typography) | Prevents transition fatigue between scroll choreography and interactive exploration |
| Accessories Grid → Fullscreen Accessory View | Browsing modular accessories → focused spec & add-to-bag experience | `07. Shared Elements` (interactive) | Framer Motion `<MotionConfig reducedMotion="user">` + `<LayoutGroup>` + `layoutId` on matching `4:3` media frame with inline `borderRadius`; `role="dialog"`, `aria-modal="true"`, Tab focus trap, body scroll lock, Escape close, primitive `activeId` effect |
| Technical Specs / FAQ / Footer | Engineering verification & purchase clarity | **None** (clean editorial grid + Section 17 patterns) | Tabular spec grid, keyboard-accessible `Accordion Expand` (Pattern 18), truthful `Add to Cart` (Pattern 4) |

### 3. 3D Value Gate Decision
- **Decision:** **No WebGL / Three.js.**
- **Rationale (Sections 6.1, 16.2, 23):** High-resolution studio photography and multi-angle product renders deliver photographic CNC metal reflectance and zero GPU warm-up delay across mobile devices. Scroll-linked FLIP and Fullscreen Takeover already provide tactile spatial continuity without paying the WebGL memory/bundle penalty.

### 4. Technology Discipline (Zero Overlap Rule)
- **GSAP (`ScrollTrigger` + `Flip`):** Exclusively owns scroll-linked geometry continuity (Hero → Architecture `Flip.fit()`, Fullscreen Takeover).
- **Framer Motion:** Exclusively owns React state-driven interactive modal card expansion (`layoutId`). **Never** applied to any DOM element touched by GSAP.
- **Rejected:** Three.js/R3F (unnecessary), Theatre.js (overkill for 2 bounded scroll scrubs), Barba.js (single-page / framework router handles navigation natively).

### 5. Performance, Mobile & Reduced-Motion Budget
- **Zero layout thrash:** Fullscreen Takeover animates `clip-path` and `transform` only—zero `width`/`height` mutations during scroll.
- **Mobile (`< 768px`):** Scroll FLIP disabled cleanly via `(max-width: 767.98px)` so the hardware visual stays crisp in a single-column vertical flow; Fullscreen Takeover pin shortened to `+=65%` with `inset(8% 5% 12% 5% round 18px)`; modal dialog scrolls cleanly within `max-h-[90svh]`.
- **Reduced motion:** GSAP `reduced` branch skips pins/clips and reveals full sections immediately; Framer Motion `<MotionConfig reducedMotion="user">` replaces spring flight with clean opacity transition; all focus/Escape behaviors remain identical.

### 6. Validation Pass Criteria (QA Gate)
- [ ] Resizing the browser window from `1440px → 1024px → 1440px` kills and rebuilds `Flip.fit()` cleanly without misaligned offsets or stretched `4:3` hardware proportions.
- [ ] Tabbing directly into the `FullscreenTakeover` CTA automatically scrolls cleanly to the revealed state (zero invisible focus targets).
- [ ] Live headlines and price labels never stretch or skew during `layoutId` card-to-fullscreen transitions, and updating parent cart state inside the modal never steals focus.
- [ ] Opening an accessory card via Enter/Space traps Tab focus inside the dialog and locks body scroll; pressing Escape closes it and returns focus to the originating `<button>`.
- [ ] Fullscreen Takeover bottom CTA stays completely clear of mobile Safari's bottom chrome (`min-h-[100svh]` + `env(safe-area-inset-bottom)`).
- [ ] All interactive controls (finish swatches, spec accordions, cart drawer) execute real state updates with zero dead buttons.
