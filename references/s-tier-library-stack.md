# S-Tier Library Stack — Selection Rules

> **Golden rule:** S-tier does **not** mean forcing all 20 libraries
> into every website. Select the right combination based on the
> concept, performance budget, and visual direction. Every library
> in the build must earn its place; if removing it changes nothing
> the user can see or feel, remove it.

**Standard:** no more generic AI-generated landing pages. Aim for
Awwwards-level experiences: cinematic 3D environments with
meaningful physics, scroll-driven camera movement and scene
transitions, premium typography with strong art direction,
textured realistic materials instead of generic 3D shapes,
responsive experiences including mobile interactions, and optimized
rendering with production-ready performance.

---

## 1. The 20 libraries

| # | Library | Primary purpose | Reach for it when |
|---|---------|-----------------|-------------------|
| 1 | Three.js | 3D worlds and environments | Full custom 3D scene, materials, lighting, post-FX |
| 2 | GSAP | Advanced animations and ScrollTrigger | Scroll choreography, timelines, pinning, scrubbing |
| 3 | Spline | Interactive 3D scenes | Designer-authored 3D, fast embed, low code |
| 4 | Rive | Interactive vector animations | State-machine vector animation (icons, characters, UI) |
| 5 | Motion | React UI animations | Component/layout animation, gestures, shared layout in React |
| 6 | React Three Fiber | React-based 3D experiences | Three.js inside React with declarative scene graph |
| 7 | Lenis | Smooth scrolling | Buttery scroll feel feeding GSAP ScrollTrigger |
| 8 | Lottie | Lightweight animated assets | Designer-exported After Effects animation, small payload |
| 9 | WebGL | GPU-powered graphics | Raw GPU work when no library fits |
| 10 | Shaders | Custom visual effects | Displacement, distortion, transitions, material effects |
| 11 | OGL | Lightweight WebGL rendering | WebGL effects without Three.js weight |
| 12 | Theatre.js | Cinematic animation timelines | Keyframed cinematic sequences, camera choreography |
| 13 | React Bits | Premium interactive UI components | Ready interactive components with strong motion |
| 14 | Aceternity UI | Animated UI components | Animated marketing/landing components |
| 15 | Magic UI | Modern animated components | Modern animated marketing components/effects |
| 16 | shadcn/ui | Accessible UI foundations | Accessible primitives you own and restyle |
| 17 | PixiJS | 2D GPU rendering | 2D games, particles, sprite-heavy scenes |
| 18 | p5.js | Creative coding and generative visuals | Generative art, sketches, data-driven visuals |
| 19 | Babylon.js | Advanced 3D experiences | Game-grade 3D, physics, XR, large scenes |
| 20 | Anime.js | Animation engine | Lightweight timeline/DOM/SVG animation without GSAP |

---

## 2. Selection rules

1. **Concept first, stack second.** Define the visual concept,
   primary interaction, and performance budget before naming any
   library. The concept picks the tools, never the reverse.
2. **One engine per job.** One 3D engine (Three.js *or* R3F *or*
   Babylon.js *or* Spline), one scroll system (Lenis + GSAP
   ScrollTrigger counts as one pairing), one UI animation system
   (Motion *or* GSAP *or* Anime.js for a given surface), one
   component source per component (React Bits *or* Aceternity *or*
   Magic UI *or* shadcn/ui — restyle to one identity).
3. **Smallest tool that achieves the effect.** OGL before Three.js
   for a single shader plane; Anime.js before GSAP for a simple
   timeline; Lottie/Rive before video; CSS before JS where equal.
4. **Check the host first.** Inspect the existing `package.json`;
   reuse what's installed; install only missing dependencies the
   selected combination actually needs (see Selective Asset
   Adoption, skill §31).
5. **Budget before beauty.** Set the budget up front: JS payload,
   DPR cap (≤1.5 default, 2.0 only for hero-grade scenes on
   capable devices), 60fps target, pause off-screen, lazy-init
   heavy scenes, static poster fallback for low-end and
   `prefers-reduced-motion`.
6. **Mobile is a design, not a shrink.** Touch interactions,
   simplified paths, native-scroll fallback where hijacking hurts,
   adaptive quality tiers (HIGH / MEDIUM / LOW).

## 3. Proven combinations (starting points, not mandates)

- **Cinematic product/story site:** Three.js (or R3F in React) +
  GSAP ScrollTrigger + Lenis + custom shaders + Theatre.js for
  camera timelines. Scroll-driven camera, scene transitions,
  textured PBR materials, meaningful physics.
- **Premium marketing landing:** shadcn/ui foundation + Motion +
  one of React Bits / Aceternity UI / Magic UI (restyled to the
  brand) + Lenis. 3D only if the concept demands it (Spline for a
  single hero object).
- **Interactive product configurator:** R3F + Motion + shadcn/ui;
  GSAP only if scroll choreography is central.
- **Game / playful experience:** Babylon.js (3D + physics) or
  PixiJS (2D) + Rive for character/UI animation.
- **Generative / data-art piece:** p5.js or OGL + shaders +
  Anime.js; keep the rest of the page featherweight.
- **Designer-handoff animation:** Spline (3D), Rive (interactive
  vector), Lottie (linear vector) — pick by interactivity, not habit.

## 4. Future website-generation priorities

Every generated website prioritizes, in order:

1. **Cinematic 3D environments and meaningful physics** — depth
   with purpose; physics that communicates weight and material.
2. **Scroll-driven camera movements and scene transitions** —
   scroll is the director; scenes hand off, they don't just stack.
3. **Premium typography and strong art direction** — type is a
   visual material, not a default (see Typography Direction).
4. **Textured, realistic materials** instead of generic 3D shapes —
   name the exact effect (see UX Design Rules §1: procedural
   texture, normal/roughness maps, PBR, caustics, ACES…).
5. **Responsive experiences, including mobile interactions** —
   recomposed for touch, not shrunk from desktop.
6. **Optimized rendering and production-ready performance** —
   budgets in §2.5 are gates, not aspirations.

## 5. Anti-rules

- Never install all 20 "because S-tier". Unused libraries are bloat.
- Never stack two engines doing the same job (§2.2).
- Never ship generic 3D shapes with default materials.
- Never let scroll-jacking break native scroll, keyboard, or
  reduced-motion users.
- Never copy a component library's default look; restyle to the
  product identity or don't use it.
- Never claim Awwwards-level without verifying: real device,
  60fps, load budget, mobile recomposition, reduced-motion path.

## 6. Decision record (required in build reports)

For each build, report: concept in one line; libraries selected
and the job each does; libraries deliberately rejected and why;
performance budget and measured result; mobile/reduced-motion
fallback. If a library has no job in that list, it doesn't ship.
