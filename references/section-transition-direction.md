# Reference Module: `section-transition-direction`

**Canonical skill:** [`skill.md`](../skill.md) (Sections 5, 16, 20, 21, 23)

This reference module defines the creative direction and engineering standards for **cinematic section transitions**. Every rule here is subordinate to [`skill.md` Section 20](../skill.md#20-priority-order-when-requirements-conflict) (functionality, accessibility, content clarity, responsive reliability, and performance always outrank visual spectacle).

---

## Core Thesis: Connected Scenes, Not Stacked Blocks

Most AI-generated websites stack independent horizontal boxes separated by 1px borders or abrupt background color switches. In intentional art direction, **sections behave like connected scenes in a continuous visual experience**:

- A transition communicates a **narrative or functional relationship** between Section A and Section B.
- Continuity is built through shared focal points, color temperature, texture, scale, camera depth, or traveling subject matter.
- **Restraint rule:** Never use all seven techniques on one website. Most production sites need **1 to 3 carefully chosen transitions** across the entire page—and ordinary utility sections should transition with clean spacing and surface contrast alone.

### Section Relationship → Technique Selection Map

| Relationship Between Section A and Section B | Primary Technique(s) | Avoid When |
| --- | --- | --- |
| Tactile, playful, editorial, or material boundary shift | `01. Animated Edges` | Dense data tables, strict Swiss/technical utility UI |
| Highlighted media/story expanding into an immersive hero or chapter | `02. Fullscreen Takeover` | Low-resolution imagery or copy-heavy sections with no focal visual |
| Atmospheric shift in lighting, mood, time of day, or gallery environment | `03. Seamless Blend` | Distinct transactional steps that need clear visual separation |
| Bold thesis statement opening directly into the visual world it introduces | `04. Typography Zoom` | Long multi-word headlines or fonts with thin strokes |
| Teaser/window preview expanding into a full-screen feature or media stage | `05. Expanding Panel` | Small mobile viewports where preview content becomes unreadable |
| Sequential narrative chapters creating layered physical depth | `06. Push-back Effect` | More than 3 consecutive sections, or sections taller than viewport height without scroll-through |
| Product card, photo plate, or mockup persisting from overview into inspection | `07. Shared Elements` | Unrelated assets that force an artificial morph between incompatible aspect ratios |
| Routine content separation (FAQs, specs, legal, dense forms) | **None** (typography, spacing, subtle surface shift) | Never force cinematic choreography where clarity wins |

---

## The 7 Cinematic Section Transition Techniques

---

### 01. Animated Edges

**Concept:** Replace abrupt horizontal dividers with organic, geometric, or material-driven boundaries—such as curved liquid/bubble morphs, pixel displacement wipes, or crisp diagonal reveals—that express the section's visual identity.

#### Art Direction & Engineering Rules
- **Identity match:** Match edge geometry to the brand's material language—soft Bézier curves or bubbles for organic/playful brands, razor-sharp diagonal reveals for architectural/editorial brands, pixel-stepped or displaced wipes for technical/retro-digital brands.
- **Technique selection:**
  - *Vector & diagonal wipes:* Prefer CSS `clip-path: polygon(...)` or SVG `<clipPath clipPathUnits="objectBoundingBox">` animated via GSAP `ScrollTrigger` or CSS scroll-driven animations.
  - *Liquid / bubble morphs:* Animate an SVG `<path>` control point (quadratic/cubic Bézier bow) spanning the seam with `preserveAspectRatio="none"` and `aria-hidden="true"`. Set the wrapper background to Section A's surface color and fill the SVG path with Section B's surface color so the curved boundary reads cleanly before hydration and during scroll.
  - *Pixel displacement / fluid edges:* Use a localized WebGL fragment shader or Canvas 2D band at the boundary—**never** apply SVG `<feDisplacementMap>` filters across an entire full-height scrolling document (severe paint/compositor penalty on Safari and mobile GPUs).
- **Safe padding:** Reserve vertical safe zones (`padding-block`) inside both adjacent sections equal to at least `1.25×` the maximum curve/diagonal amplitude so headings and buttons never collide with the moving boundary.

#### Recommended Implementation Pattern (Scroll-Linked Organic SVG Edge + GSAP)

```tsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedEdgeBridgeProps {
  /** Surface color of the outgoing (upper) section */
  outgoingColor: string;
  /** Surface color of the incoming (lower) section */
  incomingColor: string;
  /** Maximum curve depth in SVG viewBox units (clamped to 0–100) */
  amplitude?: number;
}

const STATIC_CREST_PATH = "M 0 42 Q 50 12 100 42 L 100 100 L 0 100 Z";

export function AnimatedEdgeBridge({
  outgoingColor,
  incomingColor,
  amplitude = 72,
}: AnimatedEdgeBridgeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    if (!container || !path) return;

    const clampedAmplitude = Math.min(100, Math.max(0, amplitude));
    const crestY = 100 - clampedAmplitude;
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions ?? {};

        if (reduced) {
          path.setAttribute("d", STATIC_CREST_PATH);
          return;
        }

        const proxy = { progress: 0 };
        const updatePath = (p: number) => {
          // Phase 1 (0 -> 0.5): crest bows smoothly upward; Phase 2 (0.5 -> 1): edges catch up flat
          if (p <= 0.5) {
            const t = p * 2;
            const cy = 100 - clampedAmplitude * t;
            path.setAttribute(
              "d",
              `M 0 100 Q 50 ${cy.toFixed(2)} 100 100 L 100 100 L 0 100 Z`
            );
          } else {
            const t = (p - 0.5) * 2;
            const edgeY = 100 * (1 - t);
            const cy = crestY * (1 - t);
            path.setAttribute(
              "d",
              `M 0 ${edgeY.toFixed(2)} Q 50 ${cy.toFixed(2)} 100 ${edgeY.toFixed(2)} L 100 100 L 0 100 Z`
            );
          }
        };

        updatePath(0);

        gsap.to(proxy, {
          progress: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom 55%",
            scrub: true,
          },
          onUpdate: () => updatePath(proxy.progress),
        });
      }
    );

    return () => mm.revert();
  }, [amplitude]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ backgroundColor: outgoingColor }}
      className="pointer-events-none relative -mb-px h-[clamp(64px,12vw,160px)] w-full overflow-x-clip"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        {/* Initial d ensures zero SSR/hydration flash before JS runs */}
        <path ref={pathRef} d={STATIC_CREST_PATH} fill={incomingColor} />
      </svg>
    </div>
  );
}
```

#### Optional Pixel-Displacement / Liquid Shader Edge (GLSL Fragment Pattern)

When a section uses WebGL/Canvas transitions (e.g., editorial gallery or digital art experience), drive both edge threshold and localized UV displacement from a normalized `uProgress` (`0.0` to `1.0`):

```glsl
// Fragment shader: 1D column pixel-displacement or liquid edge wipe
uniform sampler2D uFromTex;
uniform sampler2D uToTex;
uniform float uProgress; // 0.0 -> 1.0 scroll-linked
uniform float uMode;     // 0.0 = liquid wave, 1.0 = quantized column pixel-displacement
varying vec2 vUv;

float hash1(float n) {
  return fract(sin(n * 127.1) * 43758.5453);
}

void main() {
  float edgeOffset;
  vec2 dispUv = vec2(0.0);
  // Localized displacement peaks at the active wipe band and vanishes at rest (0 or 1)
  float bandEnergy = sin(uProgress * 3.14159265);

  if (uMode > 0.5) {
    // 1D quantized columns avoid disconnected floating squares
    float col = floor(vUv.x * 28.0);
    float colRand = hash1(col);
    edgeOffset = (colRand - 0.5) * 0.22;
    dispUv = vec2(0.0, (colRand - 0.5) * 0.06 * bandEnergy);
  } else {
    // Smooth organic wave edge with subtle liquid UV pull
    edgeOffset = sin(vUv.x * 7.5) * 0.05 + sin(vUv.x * 16.0 + 1.4) * 0.025;
    dispUv = vec2(cos(vUv.y * 10.0) * 0.015, edgeOffset * 0.35) * bandEnergy;
  }

  float threshold = mix(-0.18, 1.18, uProgress) + edgeOffset;
  float mask = smoothstep(threshold - 0.02, threshold + 0.02, vUv.y);

  vec4 fromCol = texture2D(uFromTex, clamp(vUv + dispUv * mask, 0.0, 1.0));
  vec4 toCol = texture2D(uToTex, clamp(vUv - dispUv * (1.0 - mask), 0.0, 1.0));
  gl_FragColor = mix(toCol, fromCol, mask);

  // Required in Three.js r152+ ShaderMaterial to match renderer sRGB output
  #include <colorspace_fragment>
}
```

#### Bad vs. Good Direction
| Bad (Generic / Broken) | Good (Art-Directed / Production) |
| --- | --- |
| Identical wavy SVG divider pasted between every section regardless of brand tone | Edge geometry derived from the brand's material language, used only at key tonal shifts |
| Animating an SVG `<feDisplacementMap>` over the full viewport at 12 FPS on mobile | Lightweight vector curve or localized WebGL seam with capped DPR and static reduced-motion crest |
| Curved seam clipping the bottom of a CTA button or headline on narrow viewports | Explicit safe padding proportional to max curve amplitude (`clamp(...)`) + `-mb-px` hairline seam fix |

---

### 02. Fullscreen Takeover

**Concept:** A framed image, video, or visual canvas inside Section A expands continuously during scroll until it occupies the entire viewport (`100vw × 100svh`), seamlessly becoming the background or hero of Section B.

#### Art Direction & Engineering Rules
- **Compositor-only expansion:** Animate `clip-path: inset(top right bottom left round radius)` or GPU `transform: scale()` on a full-bleed stage rather than animating `width`, `height`, `top`, or `left` (which causes layout reflow on every frame).
- **Focal continuity:** Keep `object-fit: cover` and a stable `object-position` throughout expansion so the subject's eyes or key focal area never jump awkwardly across the frame.
- **Scrim before copy:** Ramp a localized contrast scrim (`opacity: 0 → 1`) as the media approaches fullscreen, and reveal Section B's overlaid headline and CTA only once text contrast meets WCAG AA.
- **Restrained pin distance:** Keep pinned ScrollTrigger distance concise (`+=65%` to `+=115%` of viewport height). Never trap users in 4000px of scroll just to grow one photograph.
- **Viewport height safety (Section 16.4):** Use `min-h-[100svh]` on the stage (never lock copy into an `overflow-hidden` box that clips at 200% zoom or short landscape viewports).
- **Keyboard & focus safety:** Keep Section B's overlay copy non-interactive (`pointer-events-none`) while obscured, AND attach an `onFocusCapture` handler that scrolls smoothly to `scrollTrigger.end` whenever a keyboard user Tabs into the CTA before scrolling through the pin—so keyboard focus never lands on an invisible link.

#### Recommended Implementation Pattern (Compositor-Safe `clip-path: inset` Takeover)

```tsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface FullscreenTakeoverProps {
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  heading: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
}

export function FullscreenTakeover({
  imageSrc,
  imageAlt,
  eyebrow,
  heading,
  summary,
  ctaLabel,
  ctaHref,
}: FullscreenTakeoverProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    const img = imgRef.current;
    const scrim = scrimRef.current;
    const copy = copyRef.current;
    if (!section || !media || !img || !scrim || !copy) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktopMotion: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobileMotion: "(max-width: 767.98px) and (prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktopMotion, mobileMotion, reduced } = context.conditions ?? {};

        if (reduced) {
          gsap.set(media, { clipPath: "inset(0% 0% 0% 0% round 0px)" });
          gsap.set(img, { scale: 1 });
          gsap.set(scrim, { opacity: 1 });
          gsap.set(copy, { opacity: 1, y: 0, pointerEvents: "auto" });
          triggerRef.current = null;
          return;
        }

        const startInset = desktopMotion
          ? "inset(14% 16% 14% 16% round 24px)"
          : "inset(8% 5% 12% 5% round 18px)";

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: mobileMotion ? "+=65%" : "+=95%",
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Prevent accidental pointer clicks on CTA while obscured; keyboard focus handled via onFocusCapture
              copy.style.pointerEvents = self.progress >= 0.65 ? "auto" : "none";
            },
          },
        });

        triggerRef.current = tl.scrollTrigger ?? null;

        tl.fromTo(
          media,
          { clipPath: startInset },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", duration: 0.7 }
        )
          .fromTo(
            img,
            { scale: 1.08 },
            { scale: 1.0, ease: "none", duration: 0.7 },
            0
          )
          .fromTo(
            scrim,
            { opacity: 0.15 },
            { opacity: 1, ease: "none", duration: 0.35 },
            0.45
          )
          .fromTo(
            copy,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, ease: "power2.out", duration: 0.3 },
            0.65
          );
      }
    );

    return () => {
      triggerRef.current = null;
      mm.revert();
    };
  }, []);

  const handleFocusReveal = () => {
    const st = triggerRef.current;
    if (st && st.progress < 0.85) {
      window.scrollTo({ top: st.end, behavior: "auto" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-x-clip bg-[var(--surface-base)]"
    >
      <div
        ref={mediaRef}
        className="relative flex min-h-[100svh] w-full items-end"
      >
        <img
          ref={imgRef}
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Localized bottom scrim protects headline contrast without muddying the whole photo */}
        <div
          ref={scrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(12,14,18,0.08) 0%, rgba(12,14,18,0.18) 45%, rgba(12,14,18,0.72) 100%)",
          }}
        />
        <div
          ref={copyRef}
          onFocusCapture={handleFocusReveal}
          className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 pb-[max(3rem,env(safe-area-inset-bottom))] text-white"
        >
          <p className="text-sm uppercase tracking-[0.14em] opacity-85">{eyebrow}</p>
          <h2 className="mt-2 max-w-2xl text-4xl font-semibold tracking-tight md:text-6xl">
            {heading}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
            {summary}
          </p>
          <a
            href={ctaHref}
            className="mt-6 inline-flex items-center whitespace-nowrap rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
```

#### Bad vs. Good Direction
| Bad (Generic / Broken) | Good (Art-Directed / Production) |
| --- | --- |
| Animating `width`, `height`, and `border-radius` via JS scroll listeners causing jank | Compositor-friendly `clip-path: inset(... round ...)` + subtle counter-scale `1.08 → 1.0` |
| Hard swap to a totally different image once fullscreen is reached | Exact same visual element persists as Section B's background/hero |
| Tabbing onto an `opacity: 0` CTA link inside a pinned takeover | `pointer-events` guard + `onFocusCapture` jumping cleanly to `st.end` |
| `height: 100vh overflow-hidden` clipping copy on mobile Safari or 200% zoom | `min-h-[100svh]` flex stage + `env(safe-area-inset-bottom)` safe spacing |

---

### 03. Seamless Blend

**Concept:** Dissolve the boundary between two sections using gradual atmospheric blending—eased multi-stop gradients, soft cloud/mist masks, shared surface grain, and coordinated lighting temperature shifts—eliminating abrupt cuts and gratuitous animation.

#### Art Direction & Engineering Rules
- **Eliminate gradient banding:** Standard two-stop linear gradients (`transparent 0% → color 100%`) create visible hard creases at both endpoints. Always use **eased multi-stop gradients** (cubic ease-in-out sampled across 7 stops) so the eye cannot locate where the blend begins or ends.
- **Choose the right blend topology (critical):**
  1. **Media / 3D Canvas → Solid Section (Alpha Feather):** Place a `pointer-events: none` bottom feather **inside** the photography or WebGL hero container, ramping smoothly from `transparent` (`0%`) to `var(--bg-next)` (`100%`). Never place an opaque solid-to-solid band over a photograph or 3D canvas—it creates a sharp horizontal cut!
  2. **Solid Section A → Solid Section B (Surface Bridge):** Place a dedicated non-overlapping bridge band between the sections (or pad both sections safely and keep content at `z-index: 3` above the backdrop seam) so opaque gradients never paint over text.
- **Texture & grain continuity:** Run a unified low-opacity grain/halftone overlay across the transition zone so the surface material never "snaps" off at a horizontal seam.
- **No decorative fog over text:** Restrict cloud/mist masks and radial atmospheric feathers to non-interactive seam bands (`pointer-events: none`, `aria-hidden="true"`) while preserving WCAG AA contrast (`4.5:1` body / `3:1` large).

#### Recommended Implementation Patterns (Media Alpha Feather + Solid Surface Bridge)

```css
/* Pattern A: Media / Photo / 3D Canvas -> Solid Next Section (zero hard cut)
   Mount as an aria-hidden absolute bottom overlay inside the hero media container */
.seamless-media-feather {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: clamp(120px, 22svh, 260px);
  pointer-events: none;
  z-index: 2;
  background: linear-gradient(
    180deg,
    color-mix(in oklch, var(--bg-next) 0%, transparent) 0%,
    color-mix(in oklch, var(--bg-next) 4%, transparent) 16%,
    color-mix(in oklch, var(--bg-next) 16%, transparent) 34%,
    color-mix(in oklch, var(--bg-next) 48%, transparent) 54%,
    color-mix(in oklch, var(--bg-next) 82%, transparent) 74%,
    color-mix(in oklch, var(--bg-next) 96%, transparent) 89%,
    var(--bg-next) 100%
  );
}

/* Pattern B: Solid Section A (--bg-a) -> Solid Section B (--bg-b)
   Dedicated flow bridge with zero overlap onto adjacent copy */
.seamless-surface-bridge {
  position: relative;
  height: clamp(96px, 16svh, 200px);
  pointer-events: none;
  background: linear-gradient(
    180deg,
    var(--bg-a) 0%,
    color-mix(in oklch, var(--bg-a) 96%, var(--bg-b) 4%) 15%,
    color-mix(in oklch, var(--bg-a) 84%, var(--bg-b) 16%) 32%,
    color-mix(in oklch, var(--bg-a) 50%, var(--bg-b) 50%) 50%,
    color-mix(in oklch, var(--bg-a) 16%, var(--bg-b) 84%) 68%,
    color-mix(in oklch, var(--bg-a) 4%, var(--bg-b) 96%) 85%,
    var(--bg-b) 100%
  );
}

/* Optional feathered cloud/mist mask with matching standard + WebKit prefixes */
.cloud-feather-mask {
  -webkit-mask-image:
    radial-gradient(65% 55% at 22% 52%, #000 18%, transparent 72%),
    radial-gradient(60% 58% at 76% 48%, #000 22%, transparent 74%),
    linear-gradient(180deg, transparent 0%, #000 35%, #000 65%, transparent 100%);
  mask-image:
    radial-gradient(65% 55% at 22% 52%, #000 18%, transparent 72%),
    radial-gradient(60% 58% at 76% 48%, #000 22%, transparent 74%),
    linear-gradient(180deg, transparent 0%, #000 35%, #000 65%, transparent 100%);
  -webkit-mask-composite: source-over;
  mask-composite: add;
}
```

#### Bad vs. Good Direction
| Bad (Generic / Broken) | Good (Art-Directed / Production) |
| --- | --- |
| Abrupt switch from `#FFFFFF` to `#09090B` with a jarring hard horizontal edge | Multi-stop `oklch` eased gradient + shared grain/lighting continuity bridging tonal values |
| Opaque solid-to-solid seam pasted on top of a photograph or 3D canvas creating a cut line | Eased alpha feather (`transparent → var(--bg-next)`) mounted inside the media container |
| Heavy animated smoke videos autoplaying on mobile just to separate two text blocks | Zero-JS CSS/SVG atmospheric blend (or subtle scrubbed tint) that degrades cleanly to static |

---

### 04. Typography Zoom

**Concept:** Oversized display typography scales up dynamically as the user scrolls so that an individual bold letterform becomes an optical mask/portal revealing the next section's imagery or background.

#### Art Direction & Engineering Rules
- **Optical knockout math (CRITICAL):** In an SVG `<mask>`, `<rect fill="white">` keeps the matte **opaque** and `<text fill="black">` punches a **transparent hole through the solid glyph ink**. That means the empty hole inside an `O` is **white (opaque matte)**—NOT transparent! Always lock `portalOrigin` directly onto a **thick solid filled glyph stem or junction** (such as the center stem of `I`, `H`, `T`, `L`, or the thick cross-junction of `X`/`A`) so scaling the black-filled stroke expands the transparent opening cleanly across the entire viewport!
- **Prevent GPU raster blowup:** Scaling live DOM text to `scale(60)` triggers massive VRAM rasterization and jagged edges in WebKit/Blink. Use an **SVG `<mask>` vector knockout**, sanitize `useId()` for safe `url(#id)` selectors across React 18/19, and **fade out the matte completely** once the letter stroke clears the viewport (`progress >= 0.72`).
- **Mobile & narrow-screen safety:** Never use `preserveAspectRatio="xMidYMid slice"` on a square `100×100` SVG containing a multi-letter word—it crops outer letters off `375px` portrait screens! Fit typography cleanly with responsive font sizing + `xMidYMid meet` (with an extended background rect covering the viewport) or use a crisp non-pinned editorial cover on narrow mobile (`< 768px`).
- **Accessibility & DOM honesty:** Mark the visual SVG knockout `aria-hidden="true"`, preserve **one** real semantic heading (`<h2>`) that stays visible in `prefers-reduced-motion` (never hiding the chapter word completely in reduced motion), and layer a localized contrast scrim behind Section B's title.

#### Recommended Implementation Pattern (SVG Knockout Portal + GSAP ScrollTrigger)

```tsx
import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TypographyZoomProps {
  /** Short iconic word (1–6 uppercase letters, heavy display weight) */
  word: string;
  /**
   * Coordinates (in 0–200 x 0–100 viewBox space) locked onto a SOLID FILLED glyph
   * stem or junction (e.g., vertical stem of "I" or "H"), NOT an empty counter!
   */
  portalOrigin?: { x: number; y: number };
  matteColor: string;
  revealMediaSrc: string;
  revealMediaAlt: string;
  nextSectionTitle: string;
}

export function TypographyZoom({
  word,
  portalOrigin = { x: 84, y: 50 },
  matteColor,
  revealMediaSrc,
  revealMediaAlt,
  nextSectionTitle,
}: TypographyZoomProps) {
  // Sanitize React 18 (:r0:) / React 19 («r0») IDs for safe SVG url(#...) references
  const rawId = useId();
  const maskId = `type-zoom-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const wrapperRef = useRef<HTMLElement>(null);
  const textGroupRef = useRef<SVGGElement>(null);
  const matteLayerRef = useRef<SVGSVGElement>(null);
  const nextTitleRef = useRef<HTMLDivElement>(null);
  const staticWordRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const textGroup = textGroupRef.current;
    const matteLayer = matteLayerRef.current;
    const nextTitle = nextTitleRef.current;
    const staticWord = staticWordRef.current;
    if (!wrapper || !textGroup || !matteLayer || !nextTitle || !staticWord) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktopMotion: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobileOrReduced: "(max-width: 767.98px), (prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { mobileOrReduced } = context.conditions ?? {};

        if (mobileOrReduced) {
          // On narrow mobile or reduced motion: crisp unpinned photographic cover with both titles visible
          gsap.set(matteLayer, { opacity: 0, pointerEvents: "none" });
          gsap.set(staticWord, { opacity: 1 });
          gsap.set(nextTitle, { opacity: 1, y: 0 });
          return;
        }

        gsap.set(staticWord, { opacity: 0 });
        gsap.set(matteLayer, { opacity: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: "+=105%",
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Scale the black-filled vector glyph stem so the cutout hole expands to fill the viewport
        tl.fromTo(
          textGroup,
          {
            scale: 1,
            svgOrigin: `${portalOrigin.x} ${portalOrigin.y}`,
          },
          {
            scale: 34,
            ease: "power2.in",
            duration: 0.82,
          }
        )
          .to(
            matteLayer,
            { opacity: 0, ease: "none", duration: 0.18 },
            0.74
          )
          .fromTo(
            nextTitle,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, ease: "power2.out", duration: 0.24 },
            0.78
          );
      }
    );

    // Ensure anchor jumps and pin math stay accurate after webfont load
    void document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => mm.revert();
  }, [portalOrigin.x, portalOrigin.y]);

  return (
    <section
      ref={wrapperRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-x-clip bg-black"
    >
      <img
        src={revealMediaSrc}
        alt={revealMediaAlt}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Localized contrast scrim guarantees WCAG AA legibility on the revealed photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,12,0.12) 0%, rgba(10,10,12,0.22) 55%, rgba(10,10,12,0.72) 100%)",
        }}
      />

      {/* Single semantic heading: visually hidden during desktop knockout zoom, visible on mobile/reduced-motion */}
      <div
        ref={nextTitleRef}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 py-14 pb-[max(3rem,env(safe-area-inset-bottom))] md:px-14"
      >
        <h2
          ref={staticWordRef}
          className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80"
        >
          {word}
        </h2>
        <p className="mt-2 max-w-xl text-3xl font-semibold text-white md:text-5xl">
          {nextSectionTitle}
        </p>
      </div>

      {/* Vector knockout portal matte (overflow-hidden clips cleanly at section edges while filling letterbox margins) */}
      <svg
        ref={matteLayerRef}
        aria-hidden="true"
        viewBox="0 0 200 100"
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-hidden"
      >
        <defs>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="-400"
            y="-400"
            width="1000"
            height="900"
          >
            <rect x="-400" y="-400" width="1000" height="900" fill="white" />
            <g ref={textGroupRef}>
              <text
                x="100"
                y="54"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="black"
                fontSize="44"
                fontWeight="900"
                letterSpacing="-0.03em"
              >
                {word}
              </text>
            </g>
          </mask>
        </defs>
        <rect
          x="-400"
          y="-400"
          width="1000"
          height="900"
          fill={matteColor}
          mask={`url(#${maskId})`}
        />
      </svg>
    </section>
  );
}
```

#### Bad vs. Good Direction
| Bad (Generic / Broken) | Good (Art-Directed / Production) |
| --- | --- |
| Centering SVG `<mask>` zoom on the white empty counter of `O` (zooms into solid matte!) | Locking `svgOrigin` onto a thick black-filled glyph stem (`I`, `H`, `L`, `X`) so the cutout expands cleanly |
| Scaling a DOM `<h1>` to `scale(80)` producing blurry GPU textures and cropping letters on mobile | Vector SVG `<mask>` with `200×100` `meet` framing + crisp non-pinned cover on `< 768px` mobile |
| Skipping `document.fonts.ready` refresh or contrast scrim over the revealed photo | `document.fonts.ready.then(() => ScrollTrigger.refresh())` + localized bottom contrast scrim |

---

### 05. Expanding Panel

**Concept:** Preview the upcoming section through a framed aperture/panel (e.g., an editorial inset card, split preview window, or floating theater frame) and expand that panel smoothly into the next full-screen scene—supporting images, video, shaders, or textured backgrounds.

#### Art Direction & Engineering Rules
- **Pre-sized inner stage:** Render the panel's inner image, `<video>`, or `<canvas>` at its target full-bleed geometry inside a clipped aperture (`clip-path: inset(T R B L round R)`). Expanding the clip reveals more of the living scene with zero aspect-ratio distortion, zero video reflow, and zero layout shift.
- **Calibrate preview-label visibility window:** Make sure any centered `previewLabel` stays visible while the center of the panel is actually inside the viewport (fade out around timeline `0.55 → 0.85`, not `0.15 → 0.45` while still below the fold!), and mark decorative teaser badges `aria-hidden="true"`.
- **Dual triggers:**
  - *Scroll-driven:* Scrub `clip-path` from framed preview (`inset(16% 24% 16% 24% round 20px)`) to fullscreen (`inset(0% 0% 0% 0% round 0px)`) as the user enters the chapter.
  - *Interaction-driven:* Clicking or pressing Enter/Space on an interactive preview panel expands it into the full scene (via Framer Motion `layoutId` or GSAP `Flip`), with an accessible Close/Back control (`Escape` supported) and focus restoration.
- **Media discipline:** Lazy-load video sources (`preload="metadata"`), provide a high-craft `poster` frame, govern `.play()` / `.pause()` via `IntersectionObserver`, listen dynamically to `prefers-reduced-motion` changes, and pause on cleanup.

#### Recommended Implementation Pattern (Multi-Media Scroll Aperture Expansion)

```tsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ExpandingPanelProps {
  mediaType: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  previewLabel: string;
  sceneHeading: string;
}

export function ExpandingPanel({
  mediaType,
  src,
  poster,
  alt,
  previewLabel,
  sceneHeading,
}: ExpandingPanelProps) {
  const hostRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (mediaType !== "video") return;
    const video = videoRef.current;
    if (!video) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let intersecting = false;

    const syncPlayback = () => {
      if (mq.matches || !intersecting) {
        video.pause();
      } else {
        void video.play().catch(() => {});
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        intersecting = Boolean(entry?.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.25 }
    );

    io.observe(video);
    mq.addEventListener("change", syncPlayback);
    syncPlayback();

    return () => {
      io.disconnect();
      mq.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, [mediaType, src]);

  useEffect(() => {
    const host = hostRef.current;
    const panel = panelRef.current;
    const label = labelRef.current;
    const heading = headingRef.current;
    if (!host || !panel || !label || !heading) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 767.98px) and (prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, reduced } = context.conditions ?? {};

        if (reduced) {
          gsap.set(panel, { clipPath: "inset(0% 0% 0% 0% round 0px)" });
          gsap.set(label, { opacity: 0 });
          gsap.set(heading, { opacity: 1, y: 0 });
          return;
        }

        const initialClip = desktop
          ? "inset(16% 24% 16% 24% round 20px)"
          : "inset(6% 5% 10% 5% round 16px)";

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: host,
            start: "top 80%",
            end: "top 8%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          panel,
          { clipPath: initialClip },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", duration: 1 }
        )
          // Fade preview badge after center enters viewport (~0.55 -> 0.82)
          .fromTo(label, { opacity: 1 }, { opacity: 0, duration: 0.27 }, 0.55)
          .fromTo(heading, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 0.7);
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={hostRef} className="relative min-h-[100svh] w-full overflow-x-clip">
      <div
        ref={panelRef}
        className="relative flex min-h-[100svh] w-full items-end bg-neutral-950"
      >
        {mediaType === "video" ? (
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={alt}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
        />

        <span
          ref={labelRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/55 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm"
        >
          {previewLabel}
        </span>

        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-14 pb-[max(3rem,env(safe-area-inset-bottom))] md:px-12">
          <h2 ref={headingRef} className="text-3xl font-semibold text-white md:text-5xl">
            {sceneHeading}
          </h2>
        </div>
      </div>
    </section>
  );
}
```

#### Bad vs. Good Direction
| Bad (Generic / Broken) | Good (Art-Directed / Production) |
| --- | --- |
| Stretching a `300×200` preview card with `scaleX`/`scaleY` so the video distorts | Fixed full-bleed media revealed through an expanding `clip-path: inset(...)` aperture |
| Preview badge fading out before the panel center even enters the viewport | Badge fades out smoothly between `0.55` and `0.82` once clearly seen |
| Autoplaying 3 hidden background videos simultaneously at page load | `preload="metadata"`, crisp `poster` image, live reduced-motion listener, and `IntersectionObserver` pause |

---

### 06. Push-back Effect

**Concept:** As the incoming section glides smoothly upward to occupy the viewport, the outgoing section gently scales down and darkens behind it—creating tactile layered cinema depth without disorienting perspective warping.

#### Art Direction & Engineering Rules
- **Calibrated restraint (no motion sickness):**
  - Keep scale recession between `0.92` and `0.96` (`0.96` on mobile; never shrink below `0.85`).
  - Darken with a dedicated GPU-composited tinted scrim overlay (`opacity: 0 → 0.42`) rather than animating `filter: brightness()`, `filter: blur()`, or per-frame `border-radius` repaints over giant DOM trees.
  - Do **not** apply heavy `rotateX` / `perspective` tilts that induce vestibular discomfort.
- **The `overflow-x: clip` rule (critical):** `position: sticky` breaks silently if any ancestor has `overflow: hidden`. Always use `overflow-x: clip` on page shells when using sticky push-back scenes.
- **Reduced motion & tall-section safety:**
  - Apply `motion-safe:sticky motion-safe:top-0` (or disable sticky cleanly in `prefers-reduced-motion`) so static users scroll ordinary sequential chapters with zero overlapping layers.
  - Only sticky-recede sections whose content fits inside `100svh`. If a chapter is taller than the viewport (e.g., on mobile or 200% text zoom), either omit sticky on narrow viewports or stick only after its bottom reaches the bottom of the viewport so content is never covered prematurely.
- **Depth limit:** Limit consecutive push-back transitions to **2–3 chapters** (`PushBackStack`) so the page never feels trapped in a heavy vertical stack.

#### Recommended Implementation Pattern (Multi-Chapter `PushBackStack` + Tinted Veil)

```tsx
import { type ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PushBackStackProps {
  /** 2 to 3 viewport-fitted chapters (never exceed 3 consecutive receding layers) */
  chapters: Array<{ id: string; content: ReactNode }>;
  /** Surface-tinted shadow veil color (e.g., "#0c0f14") */
  veilColor?: string;
}

export function PushBackStack({
  chapters,
  veilColor = "#0d1016",
}: PushBackStackProps) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktopMotion: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobileMotion: "(max-width: 767.98px) and (prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktopMotion, reduced } = context.conditions ?? {};
        const panels = gsap.utils.toArray<HTMLElement>("[data-pushback-panel]", stack);

        if (reduced) {
          panels.forEach((panel) => {
            const inner = panel.querySelector<HTMLElement>("[data-pushback-inner]");
            const veil = panel.querySelector<HTMLElement>("[data-pushback-veil]");
            if (inner) gsap.set(inner, { scale: 1 });
            if (veil) gsap.set(veil, { opacity: 0 });
          });
          return;
        }

        const targetScale = desktopMotion ? 0.94 : 0.96;

        // Each chapter except the final one recedes as the next chapter glides over it
        panels.slice(0, -1).forEach((panel, index) => {
          const nextPanel = panels[index + 1];
          const inner = panel.querySelector<HTMLElement>("[data-pushback-inner]");
          const veil = panel.querySelector<HTMLElement>("[data-pushback-veil]");
          if (!nextPanel || !inner || !veil) return;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: nextPanel,
              start: "top bottom",
              end: "top top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          tl.to(inner, {
            scale: targetScale,
            transformOrigin: "center top",
            ease: "none",
          }).to(
            veil,
            {
              opacity: 0.42,
              ease: "none",
            },
            0
          );
        });
      }
    );

    return () => mm.revert();
  }, [chapters.length]);

  return (
    /* Ancestors MUST use overflow-x: clip, never overflow: hidden */
    <div ref={stackRef} style={{ backgroundColor: veilColor }} className="relative">
      {chapters.map((chapter, index) => {
        const isLast = index === chapters.length - 1;
        return (
          <div
            key={chapter.id}
            data-pushback-panel
            style={{ zIndex: index + 1 }}
            className={
              isLast
                ? "relative min-h-[100svh] shadow-[0_-24px_60px_rgba(12,15,20,0.3)]"
                : "relative min-h-[100svh] motion-safe:sticky motion-safe:top-0 shadow-[0_-24px_60px_rgba(12,15,20,0.22)]"
            }
          >
            <div data-pushback-inner className="relative min-h-[100svh] overflow-x-clip">
              {chapter.content}
              {!isLast && (
                <div
                  data-pushback-veil
                  aria-hidden="true"
                  style={{ backgroundColor: veilColor }}
                  className="pointer-events-none absolute inset-0 opacity-0"
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

#### Bad vs. Good Direction
| Bad (Generic / Broken) | Good (Art-Directed / Production) |
| --- | --- |
| Scaling outgoing section to `0.7` with `rotateX(18deg)` and `blur(12px)` | Restrained `scale(0.94)` desktop / `0.96` mobile + compositor tinted opacity veil (`0 → 0.42`) |
| `overflow-x: hidden` on `<body>` silently breaking `position: sticky` | `overflow-x: clip` on wrapper so sticky positioning remains intact |
| Leaving `position: sticky` active in `prefers-reduced-motion` or animating per-frame `borderRadius` | `motion-safe:sticky` + pure `transform`/`opacity` animation across 2–3 bounded chapters |

---

### 07. Shared Elements

**Concept:** Concrete domain objects—product hardware mockups, photography plates, editorial cards, or live UI canvases—physically travel across section boundaries or between gallery overview and focused detail views using FLIP or layout animations.

#### Art Direction & Engineering Rules
- **Two clear patterns—pick the right runtime (never animate the same DOM node with both):**
  1. **Scroll-linked cross-section travel** (e.g., hero product mockup glides smoothly into a centered specification stage as the user scrolls): Use **GSAP `Flip.fit()` + `ScrollTrigger`** on a dedicated sibling stage element—**never** call `targetSlot.appendChild(reactNode)` on a React-owned child (which crashes React reconciliation on updates!). Match the aspect ratios of `originSlot` and `targetSlot` so uniform `scale` never squishes hardware geometry, and **rebuild the Flip timeline on debounced container width resize** (calling `ScrollTrigger.refresh()` alone keeps stale Flip coordinates!).
  2. **State/route-driven inspection** (e.g., clicking a product card smoothly expands that exact card/image into a full-screen product experience): Use **Framer Motion `<LayoutGroup>` + `layoutId`** (wrapped in `<MotionConfig reducedMotion="user">`).
- **Protect text & aspect ratios from distortion:** Never stretch a container holding live typography with non-uniform `scaleX`/`scaleY`. Apply shared-element `layoutId` or `Flip.fit()` strictly to the **uniform-aspect media frame** (with inline `style={{ borderRadius }}` for crisp Framer Motion corner interpolation), and animate titles via `layout="position"` or clean opacity crossfade.
- **Complete accessibility contract for interactive shared-element dialogs:**
  - Trigger via native `<button>` or `<a>`.
  - Trap `Tab` / `Shift+Tab` inside the modal (`role="dialog" aria-modal="true"`), lock background body scroll while open, support `Escape` dismiss, and restore focus to the originating trigger on close.
  - Depend focus effects on primitive `activeId` (not a reconstructed `items.find(...)` object) so parent state updates (like adding to cart) never bounce focus out of the dialog.

#### Recommended Pattern A: Resize-Safe Scroll-Linked Shared Element (GSAP `Flip.fit` + `ScrollTrigger`)

```tsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(Flip, ScrollTrigger);

interface ScrollSharedProductProps {
  imageSrc: string;
  imageAlt: string;
}

export function ScrollSharedProduct({ imageSrc, imageAlt }: ScrollSharedProductProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const originSlotRef = useRef<HTMLDivElement>(null);
  const targetSlotRef = useRef<HTMLDivElement>(null);
  const travelerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const originSlot = originSlotRef.current;
    const targetSlot = targetSlotRef.current;
    const traveler = travelerRef.current;
    if (!container || !originSlot || !targetSlot || !traveler) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktopMotion: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        fallback: "(max-width: 767.98px), (prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { fallback } = context.conditions ?? {};
        let flipTween: gsap.core.Tween | null = null;
        let lastWidth = container.clientWidth;
        let resizeTimer: number | undefined;

        const alignStaticToOrigin = () => {
          flipTween?.scrollTrigger?.kill();
          flipTween?.kill();
          flipTween = null;
          gsap.set(traveler, {
            clearProps: "transform",
            width: originSlot.offsetWidth,
            height: originSlot.offsetHeight,
          });
          // Fit traveler directly onto originSlot without reparenting React DOM
          Flip.fit(traveler, originSlot, { scale: true });
        };

        const buildFlip = () => {
          flipTween?.scrollTrigger?.kill();
          flipTween?.kill();
          gsap.set(traveler, {
            clearProps: "transform",
            width: originSlot.offsetWidth,
            height: originSlot.offsetHeight,
          });

          // Position cleanly over originSlot first, then capture exact delta to targetSlot
          Flip.fit(traveler, originSlot, { scale: true });

          const fitVars = Flip.fit(traveler, targetSlot, {
            scale: true,
            getVars: true,
          }) as gsap.TweenVars;

          // Omit invalidateOnRefresh here: ResizeObserver rebuilds Flip cleanly from scratch
          // without re-applying relative "+=" deltas on top of a mid-scroll offset
          flipTween = gsap.to(traveler, {
            ...fitVars,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          });
        };

        if (fallback) {
          alignStaticToOrigin();
        } else {
          buildFlip();
        }

        const ro = new ResizeObserver(() => {
          const currentWidth = container.clientWidth;
          if (Math.abs(currentWidth - lastWidth) < 1) return;
          lastWidth = currentWidth;
          window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => {
            if (fallback) {
              alignStaticToOrigin();
            } else {
              buildFlip();
              ScrollTrigger.refresh();
            }
          }, 120);
        });
        ro.observe(container);

        return () => {
          window.clearTimeout(resizeTimer);
          ro.disconnect();
          flipTween?.scrollTrigger?.kill();
          flipTween?.kill();
          gsap.set(traveler, { clearProps: "all" });
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative overflow-x-clip">
      {/* Dedicated absolute sibling layer occupies zero document flow and never reparents React nodes */}
      <div
        ref={travelerRef}
        className="pointer-events-none absolute left-0 top-0 z-20 overflow-hidden rounded-2xl bg-neutral-900 shadow-2xl"
      >
        <img src={imageSrc} alt={imageAlt} className="h-full w-full object-cover" />
      </div>

      {/* Section A: Overview hero with matching 4:3 origin slot (uniform scale = zero squish) */}
      <section className="grid min-h-[100svh] items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-16">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Acoustic Precision, Machined Solid
          </h1>
          <p className="mt-4 max-w-md text-base opacity-80">
            Scroll to inspect the milled aluminum chassis and dual-chamber driver layout.
          </p>
        </div>
        <div ref={originSlotRef} aria-hidden="true" className="aspect-[4/3] w-full" />
      </section>

      {/* Section B: Centered inspection stage with matching 4:3 target slot */}
      <section className="flex min-h-[100svh] flex-col justify-center px-6 py-20 md:px-16">
        <div
          ref={targetSlotRef}
          aria-hidden="true"
          className="mx-auto aspect-[4/3] w-full max-w-4xl"
        />
      </section>
    </div>
  );
}
```

#### Recommended Pattern B: Accessible Interactive Card → Fullscreen Product Experience (Framer Motion `layoutId`)

```tsx
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "framer-motion";

interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  image: string;
  specSummary: string;
}

export function SharedProductGallery({ items }: { items: ProductItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const activeItem = items.find((item) => item.id === activeId) ?? null;

  // Depend on primitive activeId (not activeItem reference) so parent updates never bounce focus
  useEffect(() => {
    if (!activeId) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveId(null);
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!dialogRef.current.contains(document.activeElement)) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
          return;
        }
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      lastTriggerRef.current?.focus();
    };
  }, [activeId]);

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget;
                setActiveId(item.id);
              }}
              className="group text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {/* Inline borderRadius lets Framer Motion counter-scale corners cleanly */}
              <motion.div
                layoutId={`product-media-${item.id}`}
                style={{ borderRadius: 16 }}
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
                className="aspect-[4/3] overflow-hidden bg-neutral-100"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <motion.h3 layout="position" className="mt-3 text-lg font-medium">
                {item.name}
              </motion.h3>
              <p className="text-sm opacity-75">{item.tagline}</p>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {activeItem && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`dialog-title-${activeItem.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 md:p-10"
              onClick={() => setActiveId(null)}
            >
              <div
                ref={dialogRef}
                onClick={(e) => e.stopPropagation()}
                className="relative grid max-h-[90svh] w-full max-w-5xl items-center overflow-y-auto rounded-3xl bg-white text-neutral-950 md:grid-cols-2"
              >
                {/* Matching 4:3 media aspect prevents distortion during spring flight */}
                <motion.div
                  layoutId={`product-media-${activeItem.id}`}
                  style={{ borderRadius: 20 }}
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  className="aspect-[4/3] w-full overflow-hidden bg-neutral-100"
                >
                  <img
                    src={activeItem.image}
                    alt={activeItem.name}
                    className="h-full w-full object-cover"
                  />
                </motion.div>

                <div className="flex flex-col justify-between p-6 md:p-10">
                  <div>
                    <h2
                      id={`dialog-title-${activeItem.id}`}
                      className="text-2xl font-semibold md:text-3xl"
                    >
                      {activeItem.name}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed opacity-80">
                      {activeItem.specSummary}
                    </p>
                  </div>
                  <div className="mt-8 flex justify-end">
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={() => setActiveId(null)}
                      className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                    >
                      Close preview
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </MotionConfig>
  );
}
```

#### Bad vs. Good Direction
| Bad (Generic / Broken) | Good (Art-Directed / Production) |
| --- | --- |
| Stretching a `4:3` hardware image into a `16:9` slot with `scale: true` (25% horizontal squish) | Uniform slot aspect ratios (`4:3 → 4:3`) + `Flip.fit()` on a dedicated sibling layer (zero DOM reparenting) |
| Calling `ScrollTrigger.refresh()` without rebuilding `Flip` on resize | Debounced width `ResizeObserver` killing and rebuilding `Flip.fit()` cleanly |
| Modal dialog with no Tab focus trap, no body scroll lock, or focus reset on parent re-render | Primitive `activeId` effect, full Tab/Shift+Tab focus trap, Escape dismiss, body scroll lock, and focus restoration |

---

## Motion Direction Rules (Mandatory Across All 7 Techniques)

1. **Communicate section relationships:** Every transition must visibly answer *why* Section B follows Section A (zoom into detail, shift atmosphere, reveal next chapter, persist product object).
2. **Prefer scroll-linked animation when driven by scrolling:** When the user drives progress by scrolling, bind visual progress directly to scroll (`ScrollTrigger` `scrub` or CSS `animation-timeline: scroll()/view()`) rather than triggering an uninterruptible 1.2s timer animation on intersection.
3. **Interruptible and reversible:** Scrolling backward must reverse the transition cleanly; clicking mid-transition must redirect immediately without snapping or getting stuck half-invisible.
4. **Calibrated easing, timing, and stagger:**
   - Scroll-scrubbed keyframes: use `ease: "none"` for direct physical coupling (or subtle `power1.inOut` / `power2.in` only for optical zoom portals where acceleration feels natural).
   - Triggered/interactive transitions: crisp exponential ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`) or damped spring (`stiffness: 280–340`, `damping: 28–34`) within `220–550 ms`.
   - Stagger: `30–70 ms` max for tightly related items; **fade grouped overlapping elements together** rather than staggering disconnected pieces.
5. **Support touch, mouse, and keyboard:** Never require hover or wheel events to reveal content. Tabbing to a focusable control inside an upcoming or pinned section must reveal a legible, usable target cleanly (and wait on `document.fonts.ready` before `ScrollTrigger.refresh()` so `#anchor` jumps land accurately).
6. **Respect `prefers-reduced-motion`:** Always implement an intentional static/crossfade path via `gsap.matchMedia()` or `<MotionConfig reducedMotion="user">`. Never leave elements stranded at `opacity: 0` or stuck `sticky` when animations are disabled.
7. **Avoid scroll hijacking:** Never override wheel deltas to force discrete full-page snapping against user intent or trap users in sluggish synthetic scrolling. If smooth scrolling (e.g., Lenis) is used, it must stay light, optional, disabled under reduced motion, and preserve native scrollbar/keyboard/anchor-link behavior.
8. **Prevent layout shifts (CLS = 0) and horizontal overflow:** Reserve explicit dimensions/aspect ratios, animate GPU-composited properties (`transform`, `opacity`, `clip-path`), use gap-free responsive breakpoints (`min-width: 768px` / `max-width: 767.98px`), and use `overflow-x: clip` (not `overflow: hidden` where sticky elements live).
9. **Smooth performance on mobile:** Simplify or shorten pinned scroll distances on touch devices, avoid full-screen SVG filters/blur animations, avoid permanent `will-change` on idle sections, and test on narrow (`360–390px`) and short-height viewports.

---

## Technology Selection Matrix

Do **not** install every tool in every project. Choose the smallest stack that executes the chosen transitions cleanly:

| Capability Needed | Primary Choice | Secondary / Alternative | Do NOT Use When |
| --- | --- | --- | --- |
| Atmospheric blends, simple inset/diagonal masks | Native CSS (`clip-path`, `mask-image`, `oklch` multi-stop gradients, CSS `animation-timeline: view()` with fallback) | Lightweight SVG `<path>` | Never install GSAP or WebGL just for a gradient fade |
| Scroll-scrubbed timelines, pinned takeovers, SVG portals, scroll-linked FLIP | **GSAP + ScrollTrigger** (+ `Flip` plugin for cross-section shared elements) | CSS scroll-driven animations for simple non-pinned scrubs | Never duplicate ScrollTrigger with manual `window.addEventListener("scroll")` loops |
| Interactive React card → modal/detail shared elements & layout states | **Framer Motion** (`layoutId`, `<LayoutGroup>`, `AnimatePresence`, `MotionConfig`) | Native View Transitions API (where browser support fits) | Do not install both Framer Motion and GSAP unless each has a clear, non-overlapping role on disjoint DOM nodes |
| Organic pixel-displacement, fluid edges, or textured media shaders | **Custom GLSL / WebGL** (Three.js / R3F or lightweight canvas plane) | SVG `<clipPath>` / CSS masks | Never spin up WebGL solely for a straight diagonal wipe |
| Multi-track camera + UI + lighting keyframes authored visually | **Theatre.js** (paired with R3F/Three.js or DOM timeline) | GSAP timeline | Overkill for simple 1–2 property scroll scrubs |

---

## Anti-Patterns & Bad-vs-Good Visual Direction

| Anti-Pattern (Reject Immediately) | Art-Directed Replacement |
| --- | --- |
| **Transition buffet:** Using Animated Edges + Typography Zoom + Push-back + Expanding Panel on consecutive sections of one landing page | Pick **1–3 signature transitions** matching the brand's narrative arc; let quiet sections breathe |
| **Scroll jail:** Pinning a section for `+=350%` so users scroll aggressively just to read two lines of text | Keep pinned takeovers concise (`+=65%` to `+=115%`) and always visibly responsive to every pixel of scroll |
| **Inverted SVG knockout zoom:** Centering `<mask>` zoom on the white open counter of `O`, zooming into opaque matte | Center `<mask>` zoom onto a solid black-filled glyph stem/junction (`I`, `H`, `L`, `X`) so the transparent cutout expands cleanly |
| **Invisible content under reduced motion:** Leaving GSAP `.from(..., { opacity: 0 })` unguarded so reduced-motion users see blank sections | Gate every motion timeline with `gsap.matchMedia()` and explicitly set final visible states in the `reduced` branch |
| **Sticky breakage:** Adding `overflow-x: hidden` to `<html>`/`<body>` to hide layout bugs, silently killing `Push-back Effect` | Fix the overflowing child element and use `overflow-x: clip` on scene containers |
| **Text-squish FLIP / DOM reparenting crash:** Non-uniform `scale` across mismatched aspect ratios or moving React nodes via `appendChild` | Uniform aspect slots + `Flip.fit()` on a dedicated sibling layer rebuilt cleanly on debounced resize |
| **Broken anchor links:** Clicking `#contact` in the navbar lands in the middle of a pinned transition or wrong offset | Wait on `document.fonts.ready` → `ScrollTrigger.refresh()` and handle keyboard `onFocusCapture` across pinned stages |

---

## Section Transition Implementation Contract

Before coding any cinematic section transition, document this 8-point contract in Phase B:

1. **Boundary:** Section A → Section B (and their narrative/functional relationship).
2. **Chosen technique:** Exact ID from `01`–`07` (and why simpler spacing is not enough).
3. **Driver:** Scroll-linked (`scrub`) or interaction-triggered (click/keyboard/route).
4. **Animated properties:** Compositor-safe list (`clip-path`, `transform`, `opacity`, SVG vector path, GLSL uniform).
5. **Reversibility & interruptibility:** Exact behavior when scrolling backward or cancelling mid-flight.
6. **Mobile recomposition:** Adjusted inset/pin distance or simplified choreography for `< 768px` and `100svh`.
7. **`prefers-reduced-motion` path:** Complete static or minimal-fade alternative with zero hidden content.
8. **Cleanup & verification:** `mm.revert()` / `ResizeObserver.disconnect()` + manual checks at desktop, narrow mobile, keyboard-only (`Tab`/`Escape`/anchor jumps), and reduced motion.
