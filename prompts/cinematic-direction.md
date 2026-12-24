# Prompt: Cinematic Section Transitions & 3D Art Direction

Use this prompt to direct a coding agent through **Sections 21, 22, and 23** of [`skill.md`](../skill.md) together with [`references/section-transition-direction.md`](../references/section-transition-direction.md) and [`references/cinematic-3d-art-direction.md`](../references/cinematic-3d-art-direction.md).

```text
Follow frontend-craft-director/skill.md as a binding quality standard,
including Section 21 (section-transition-direction), Section 22
(cinematic-3d-art-direction), and Section 23 (Pre-Implementation Agent
Decision Protocol). Read references/section-transition-direction.md and
references/cinematic-3d-art-direction.md for implementation patterns.

Task: Elevate the visual continuity, section transitions, and (only if
justified) 3D craft of this frontend without introducing AI slop or
sacrificing usability, accessibility, or mobile performance.

Mandatory pre-implementation decision plan (Section 23 — complete before editing):
1. Product, audience, and visual identity:
   - State the 1–2 sentence visual thesis and primary user journey.
2. Section relationship map:
   - List each adjacent Section A -> Section B pair and state whether it earns
     a cinematic transition or clean static spacing.
3. Selective transition choices (Section 21):
   - Pick only the specific techniques (from 01 Animated Edges, 02 Fullscreen
     Takeover, 03 Seamless Blend, 04 Typography Zoom, 05 Expanding Panel,
     06 Push-back Effect, 07 Shared Elements) that fit the narrative—typically
     1–3 across the entire site. Explain what you intentionally omitted.
4. 3D value test (Sections 6.1, 16.2, 22):
   - Explicitly justify whether real 3D improves the experience over
     photography, SVG masks, or CSS depth. If no, omit WebGL deliberately.
5. Materials, lighting, geometry, and rendering plan (if 3D is selected):
   - Select only the needed concepts from Section 22 (01–09): silhouette
     quality, bevel/subdivision, procedural modeling/instancing, calibrated
     PBR + studio IBL, glass transmission, selective HDR emissives, grounded
     soft/contact shadows, GPU-budgeted particles, and calibrated DoF +
     selective bloom + ACESFilmic grading.
   - Choose the minimal library stack with zero redundant animation runtimes.
6. Performance budget & fallbacks:
   - Define Desktop High / Mid / Mobile / Low-end targets (DPR cap, triangle
     & draw-call budget, particle counts, texture/mesh compression,
     postprocessing tiering, mobile fallback, prefers-reduced-motion path).
7. Implementation & verification:
   - Implement in complete vertical slices with full cleanup (gsap.matchMedia,
     ResizeObserver.disconnect, WebGL .dispose(), offscreen pause).
   - Verify forward/reverse scroll, interruptibility, keyboard Tab/Escape
     focus flow, anchor jumps, prefers-reduced-motion, narrow mobile (100svh,
     zero horizontal overflow), WebGL fallback, console cleanliness, and
     lint/typecheck/build commands.

Strict constraints:
- Never use all 7 transitions or all 9 3D concepts indiscriminately.
- Never hijack scrolling, break sticky layout with overflow: hidden, or leave
  elements hidden under prefers-reduced-motion.
- Never ship unbeveled placeholder boxes, flat plastic materials, floating
  ungrounded shadows, square particles, or blown-out bloom.
- Enforce Section 20 priority order whenever trade-offs arise.

Final report:
- Present the completed 7-step decision summary, exact transitions/3D
  techniques implemented (and rejected), performance fallbacks, exact
  verification checks/commands run, and any remaining limitations.
```
