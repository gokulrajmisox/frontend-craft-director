# Reference Module: `motion-engineering`

**Canonical skill:** [`skill.md`](../skill.md) (Sections 4.4, 5, 10, 21, 24)

Motion engineering bridges creative direction and browser rendering physics. Every animation in Frontend Craft Director must feel **immediate, physical, interruptible, GPU-friendly, and calm under reduced motion**—never locking up user input or dropping frames on mid-range hardware.

---

## 1. Spring & Easing Library

Share a single named token family across CSS, Framer Motion / Motion, and GSAP instead of inventing random cubic-beziers in every component:

```ts
export const MOTION_EASE = {
  /** Primary UI & editorial settle — fast departure, calm cushioned arrival */
  outExpo: [0.16, 1, 0.3, 1] as const,
  /** Balanced state change / drawer / modal */
  outQuint: [0.22, 1, 0.36, 1] as const,
  /** Symmetrical morphs & toggles */
  inOutCubic: [0.65, 0, 0.35, 1] as const,
  /** Crisp micro-feedback press release */
  press: [0.2, 0, 0, 1] as const,
};

export const MOTION_SPRING = {
  /** Tactile buttons, tabs, segmented indicators (zero sloppy wobble) */
  snappy: { type: "spring" as const, stiffness: 460, damping: 34, mass: 0.8 },
  /** Expanding cards, shared layout, drag-and-drop settle */
  smooth: { type: "spring" as const, stiffness: 320, damping: 30, mass: 0.9 },
  /** Hero character/type depth, magnetic pull, cursor lag */
  fluid: { type: "spring" as const, stiffness: 210, damping: 26, mass: 1.0 },
  /** Restrained rubber-band / playful detent (never use on serious data UI) */
  tactile: { type: "spring" as const, stiffness: 380, damping: 22, mass: 0.9 },
};

export const MOTION_DURATION = {
  instant: 0.08,   // Active press / focus acknowledgement
  micro: 0.16,     // Hover, icon swap, toggle detent
  ui: 0.26,        // Tabs, drawers, list reorder, undo toast
  scene: 0.55,     // Editorial line reveals, shared layout expansion
  staggerStep: 0.035, // Max 30–60ms per tightly coupled item
} as const;
```

**CSS custom property equivalents:**
```css
:root {
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out-cubic: cubic-bezier(0.65, 0, 0.35, 1);
  --dur-micro: 160ms;
  --dur-ui: 260ms;
  --dur-scene: 550ms;
}
```

---

## 2. Interruptibility & Velocity Preservation

The mark of amateur animation is **lockup**: clicking a tab twice freezes the UI or snaps back to zero.

1. **Always interrupt from current visual state:**
   - Framer Motion / spring physics naturally preserve position *and* velocity when the target changes mid-flight.
   - CSS `transition` automatically retargets from current interpolated value (unlike `@keyframes` which restart abruptly from `0%`).
   - Web Animations API / GSAP: pass `overwrite: "auto"` (or track and `.kill()` the active tween) before launching a competing tween on the same element.
2. **Never gate state updates behind `onAnimationComplete`:**
   - Update application state **immediately** on click/keydown/drop. Let visual motion catch up asynchronously. If the user clicks *Delete* → *Undo* → *Sort* in 300ms, the data state must always remain 100% consistent.
3. **Never disable buttons mid-transition** purely for visual choreography (only disable async network actions to prevent duplicate submissions).
4. **Abort/token pattern for timed exit/undo flows:** Track a monotonically increasing `actionIdRef` or `AbortController` so rapid re-triggers cancel obsolete timeouts and cleanup callbacks without erasing newly active state.

---

## 3. Compositor Performance & GPU Budget

| Layer Cost | CSS Properties | Guidance |
| --- | --- | --- |
| **Free / Compositor-only** | `transform`, `opacity`, `clip-path` (simple inset/polygon) | Default for 95% of UI and editorial motion |
| **Acceptable sparingly** | `filter: blur()` (small radii, short bursts), SVG path morphs | Restrict to localized elements; avoid full-viewport scrolling filters |
| **Expensive / Avoid animating** | `width`, `height`, `top`, `left`, `margin`, `padding`, `border-radius` (large), `box-shadow` spread | Use `transform: scale()` / `translate()`, FLIP / `layoutId`, or pre-sized `clip-path` instead |

**Additional rules:**
- **Release `will-change`:** Apply `will-change: transform` dynamically only during active drag/scroll interaction or sparingly on single hero layers—never plaster it across 50 cards (causes VRAM bloat on mobile Safari).
- **Single `requestAnimationFrame` loop:** Shared pointer/physics systems (like [`cursor-effects.md`](./cursor-effects.md)) run inside **one** rAF loop that automatically sleeps when velocity settles below epsilon (`0.05px`) or the tab is hidden (`document.hidden`).
- **Frame-rate-independent damping:** Never write `x += (target - x) * 0.1` inside `rAF` (runs twice as fast on 120Hz ProMotion displays!). Always use exponential decay:
  ```ts
  const factor = 1 - Math.exp(-lambda * Math.min(deltaSeconds, 0.05));
  x += (target - x) * factor;
  ```

---

## 4. Accessibility, Touch & `prefers-reduced-motion`

- **Honor `prefers-reduced-motion` globally AND per-component:**
  - Wrap React trees in `<MotionConfig reducedMotion="user">` (or gate GSAP via `gsap.matchMedia()`).
  - Under reduced motion, **preserve clarity and feedback**: replace spatial travel/parallax/springs/bounces with instant swaps or gentle `120–160ms` opacity fades. Never remove focus rings, loading spinners (use gentle pulse or clear text), or state changes!
- **Pointer capability checks:** Gate hover-only spotlights, magnetic buttons, and custom cursors behind `@media (hover: hover) and (pointer: fine)` / `window.matchMedia("(hover: hover) and (pointer: fine)")`.
- **Keyboard parity:** Every interactive transition (tabs, expanding cards, sorting, drag-and-drop, undo) must execute cleanly via `Enter`, `Space`, Arrow keys, `Escape`, or `Ctrl/Cmd+Z` with clear visible focus management.

---

## 5. Browser Compatibility & Cleanup Checklist

- **Viewport units:** Use `svh` (`min-h-[100svh]`) instead of `100vh` to prevent mobile address-bar jumps.
- **Sticky safety:** Use `overflow-x: clip` (supported across modern Chromium, Safari 16+, Firefox) instead of `overflow-x: hidden` on ancestors containing `position: sticky` elements.
- **Clean lifecycle:** On unmount of every animated component, disconnect `ResizeObserver` / `IntersectionObserver`, cancel `requestAnimationFrame`, remove `window`/`document`/`MediaQueryList` listeners, revert `gsap.matchMedia()`, and clear pending `setTimeout` timers.
- **Bundle restraint:** Prefer native CSS transitions / WAAPI for simple hover, press, and reveal effects. Bring in Framer Motion (`motion/react` or `framer-motion`) or GSAP only where springs, shared `layoutId`, scroll scrubbing, or FLIP actually earn their bundle cost—and never animate the same DOM node with both libraries.
