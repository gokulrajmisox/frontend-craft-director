# Prompt: Performance & 3D Audit

Use this prompt to diagnose and fix frontend performance, bundle, media, animation, and WebGL bottlenecks following **Section 6**, **Section 10**, and **Section 18** of [`skill.md`](../skill.md).

```text
Follow frontend-craft-director/skill.md as a binding quality standard.

Task: Profile and improve frontend performance without blindly stripping visual
identity. Target actual bottlenecks first.

Inspect:
1. Critical rendering path & bundle
   - Route-level code splitting and lazy loading for heavy/below-the-fold views.
   - Unused or overlapping dependencies (e.g., multiple animation libraries
     solving the same problem).
   - Unnecessary client-side JavaScript and oversized font weights/subsets.

2. Media & layout stability
   - Image dimensions, compression, responsive variants, and modern formats.
   - Explicit width/height or aspect-ratio to prevent layout shift (CLS).
   - Lazy-load non-critical below-the-fold media and videos.

3. Rendering, React state & motion
   - Unnecessary rerenders, expensive synchronous main-thread work, and layout
     thrashing during scroll or transitions.
   - Animations limited to transform and opacity where possible.
   - Proper cleanup of event listeners, timers, observers, and animation frames.

4. 3D, canvas & shaders (if present)
   - Lazy-load non-critical 3D scenes with dynamic imports.
   - Cap device pixel ratio and scale down particle/shader complexity on weaker
     or mobile devices.
   - Pause rendering when offscreen or when the document is hidden.
   - Dispose geometries, materials, textures, and listeners on unmount.
   - Verify static/CSS fallback when WebGL is unavailable.
   - Confirm essential content renders cleanly before 3D assets load.

5. Targets & honesty
   - Check animation smoothness (24 FPS floor on target devices; aim for 60 FPS
     for ordinary interface motion where feasible).
   - Do not claim Lighthouse scores, FPS figures, or Core Web Vitals numbers
     unless you actually measured them.

Final report:
- Bottlenecks found (with file paths and evidence).
- Changes made and why they preserve visual craft.
- Measurements and build/bundle commands actually run.
- Remaining risks or hardware tests not performed.
```
