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

3. Rendering, React state & section transitions (Section 21)
   - Unnecessary rerenders, expensive synchronous main-thread work, and layout
     thrashing during scroll or transitions.
   - Animations limited to transform, opacity, and GPU-composited clip-path
     where possible (no width/height scroll animation or full-page SVG blur/
     displacement filters).
   - No scroll hijacking, no broken sticky positioning from overflow: hidden
     (verify overflow-x: clip), and no pinned scroll dead zones.
   - Proper cleanup of event listeners, timers, observers, GSAP contexts,
     ScrollTriggers, and animation frames.

4. 3D, canvas & shaders (Sections 6 & 22, if present)
   - Lazy-load non-critical 3D scenes with intersection-aware dynamic imports.
   - Adaptive rendering quality (capped DPR <= 2 desktop / <= 1.25 mobile,
     runtime PerformanceMonitor / AdaptiveDpr tier stepping).
   - GPU-aware particle limits (tiered counts, GPU shader drift, no CPU loop).
   - Texture compression (KTX2/Basis Universal or appropriately sized WebP) and
     mesh compression (Draco/Meshopt) for external .glb models.
   - Instanced rendering (InstancedMesh) for repeated geometry to bound draw
     calls and triangle budgets.
   - Efficient, tier-gated postprocessing (single merged composer, selective
     HDR bloom with luminanceThreshold >= 1.0, DoF/composer bypassed on mobile
     and low-tier GPUs).
   - Pause rendering when offscreen or when the document is hidden.
   - Dispose geometries, materials, textures, render targets, and listeners on
     unmount.
   - Verify static/CSS fallback when WebGL is unavailable and reduced-motion
     alternative under prefers-reduced-motion.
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
