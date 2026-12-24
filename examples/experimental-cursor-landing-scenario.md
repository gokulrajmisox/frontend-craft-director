# Validation Scenario: Experimental Creative Landing Page With Cursor-Effect Specimen

Validates [`skill.md`](../skill.md) (**Sections 5, 10, 24, 26**) with [`references/cursor-effects.md`](../references/cursor-effects.md), [`references/color-art-direction.md`](../references/color-art-direction.md), [`references/typography-direction.md`](../references/typography-direction.md), and [`examples/cursor-specimen/`](./cursor-specimen/).

---

## Brief
- **Product & audience:** Experimental interaction lab and design specimen page titled *"36 Ways to Move a Cursor — One Pointer. 36 Effects."* (preserving all **38** named effects).
- **Visual direction:** Bold Red palette (`#FF4B16`, `#0C0A09`, `#97DAFF`, `#F5F5F4`, `#44403B`) — crisp poster clarity, zero cluttered neon backdrops.
- **Typography pairing:** `ABC Diatype` / `Inter` for crisp poster display + `IBM Plex Mono` for effect numbers, categories, renderer labels, and live pointer telemetry (`px`, `px/s`).
- **Cursor engine architecture:**
  - **ONE** shared pointer tracking listener set + **ONE** `requestAnimationFrame` loop powering all 38 effect modules dynamically (`onReset()` clears residual particles/state immediately on switch).
  - Sample button, media plate, and selectable prose targets inside the specimen stage prove hover/snap/magnetic/view-label/text-select never block native clicks or text selection.
  - Automatic pause on `(pointer: coarse)` touch devices, `document.hidden`, and `prefers-reduced-motion: reduce`.
  - Complete cleanup (`cancelAnimationFrame`, `ResizeObserver.disconnect()`, listener removal) on unmount.
- **3D decision:** **Omitted** deliberately — Canvas 2D + crisp DOM/SVG typography delivers sharp 60 FPS interaction with minimal bundle weight.

## Validation Checklist
- [ ] All 38 named cursor effects are selectable, inspectable (number, category, renderer, summary), and powered by **one** pointer engine.
- [ ] Native clicking, text selection, scrolling, and keyboard navigation remain 100% unblocked inside the specimen stage.
- [ ] Zero console errors or leaked particles when switching rapidly across all 38 effects.
- [ ] Touch devices and `prefers-reduced-motion` pause custom pointer visuals automatically with clear inline status.
- [ ] Viewport resize recalculates backing canvas DPR (capped at `<= 2`) cleanly with zero horizontal overflow.
