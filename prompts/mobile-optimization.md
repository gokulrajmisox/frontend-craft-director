# Prompt: Mobile Optimization & Recomposition

Use this prompt to fix mobile layout, overflow, touch, and viewport issues following **Section 7**, **Section 16.4**, and **Section 18** of [`skill.md`](../skill.md).

```text
Follow frontend-craft-director/skill.md as a binding quality standard.

Task: Recompose and verify this frontend for mobile and touch devices. Do not
merely shrink desktop layouts.

Check and fix across narrow mobile (~360–390px), larger mobile (~412–430px),
short-height viewports, tablet (~768px), and landscape where relevant:

1. Layout & overflow
   - Eliminate all horizontal scrolling by fixing root causes (long words,
     tables, code blocks, images, canvases, fixed widths, flex/grid min-width).
   - Do not mask bugs with overflow-x: hidden when it clips real content.
   - Reorder sections by mobile user priority instead of blind column stacking.
   - Keep buttons on one line where labels reasonably fit; prevent clipping.

2. Viewport & safe areas
   - Use svh-aware units (e.g., min-height: 100svh) for full-screen sections so
     mobile browser chrome does not clip content.
   - Account for env(safe-area-inset-*) on fixed/sticky bars and bottom sheets.
   - Ensure fixed or sticky elements never obscure primary content or controls.

3. Touch & navigation
   - Provide a functional, keyboard-accessible mobile navigation menu.
   - Replace hover-only interactions with explicit tap/focus alternatives.
   - Keep tap targets comfortable with adequate spacing between adjacent targets.
   - Verify forms, OTP/code inputs, dialogs, menus, and tables on touch.

4. Typography, media & effects
   - Maintain comfortable reading size and line length on narrow viewports.
   - Adjust hero/photo crops, title placement, and masks specifically for mobile.
   - Reduce 3D, particle, and parallax complexity for mobile performance and
     battery; provide static fallbacks where appropriate.
   - Ensure sticky and scroll-linked sections remain natural and non-blocking.

Verification:
- Inspect every route (not just the homepage) at mobile and tablet widths.
- Verify no console errors, no clipped elements, and no horizontal overflow.
- Report exact viewports checked and any unverified device behaviors.
```
