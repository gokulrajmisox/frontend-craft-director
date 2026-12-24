# Example & Validation Scenario 1: Photography-Led Portfolio with Cinematic Section Transitions

Use this brief with [`skill.md`](../skill.md) (**Sections 16.1, 21, 23**) and [`references/section-transition-direction.md`](../references/section-transition-direction.md) when building an editorial photography or art-direction portfolio where photographs lead the composition and adjacent sections flow as connected exhibition rooms.

---

## Copy-Paste Prompt

```text
Follow frontend-craft-director/skill.md as a binding quality standard,
including Section 16.1 (Photography-led hero), Section 21
(section-transition-direction), and Section 23 (7-step decision protocol).
Consult references/section-transition-direction.md for implementation patterns.

Task: Build a photography-led editorial portfolio for an architectural and
documentary photographer using the supplied project photographs in
[PATH_TO_PHOTO_ASSETS]. Do not replace them with stock photos.

Pre-implementation decisions (Section 23):
- Visual thesis: A calm, monograph-grade photographic exhibition where darkroom
  tonal shifts and optical framing connect chapters into one uninterrupted walk.
- Section relationships & selective transitions (choose ONLY what fits):
  - Hero (Portrait/Lead Plate) -> Exhibition Statement: 03 Seamless Blend
    (media-to-surface eased alpha feather mounted inside the hero plate from
    transparent to darkroom obsidian + shared subtle film-grain continuity,
    eliminating any cut line across the photograph).
  - Exhibition Statement -> Featured Monograph Chapter: 04 Typography Zoom
    (single iconic chapter word via SVG <mask> knockout locked onto a solid
    filled vertical glyph stem—never an opaque empty counter—dissolving cleanly
    before chapter copy appears over a localized contrast scrim).
  - Monograph Chapter 1 -> Chapter 2 -> Chapter 3: 06 Push-back Effect
    (PushBackStack with motion-safe:sticky viewport chapters receding gently to
    scale 0.94 desktop / 0.96 mobile with a surface-tinted opacity veil—strictly
    2 transitions max, using overflow-x: clip).
  - Selected Archive Index -> Contact / Commissions: Clean editorial spacing
    and surface shift only (no cinematic transition on utility sections).
- Explicitly OMIT: Animated Edges, Expanding Panel, Shared Elements, and WebGL
  3D (real photography + CSS/SVG/GSAP carries full authority without WebGL cost).

Motion & composition rules:
- Follow Section 16.1 for the lead hero: oversized photograph, title layered
  behind subject with foreground mask where legible, palette sampled from the
  photograph, subtle photograph-derived halftone texture, svh-aware sizing.
- Bind all transitions to scroll progress (GSAP ScrollTrigger scrub) with
  reversibility, interruptibility, document.fonts.ready -> ScrollTrigger.refresh(),
  and gsap.matchMedia() cleanup.
- Keep one clean semantic heading for Typography Zoom (aria-hidden="true" on
  visual SVG mask), ensure chapter word remains visible in mobile/reduced-motion
  views, and ensure no text is trapped or unreadable mid-scroll.
- Recompose intentionally for narrow mobile (< 768px): replace pinned zoom with
  a crisp unpinned photographic cover, reposition hero subject crop independently,
  and keep zero horizontal overflow.
- Under prefers-reduced-motion: render static, high-contrast plates with zero
  pinned or sticky scroll motion and all text immediately visible.

Verification:
- Test forward scroll, reverse scroll, fast scrubbing, keyboard Tab/anchor
  navigation (#archive, #contact), reduced motion, desktop/tablet/narrow mobile
  (375px), console cleanliness, and production build.
```

---

## Validated Agent Execution Blueprint (Section 23 Walkthrough)

This worked blueprint verifies that a coding agent following `skill.md` + `references/section-transition-direction.md` makes concrete, restrained, non-contradictory decisions:

### 1. Product, Audience & Visual Identity
- **Product & audience:** Monograph portfolio for an architectural photographer targeting museum curators, print publishers, and architectural studios.
- **Visual thesis:** Quiet darkroom monograph—deep warm obsidian (`#121110`), silver-gelatin ivory (`#efeae2`), muted stone metadata (`#9c968d`), and one burnt-ochre accent sampled from the lead architectural plate.
- **Typography:** High-contrast editorial serif display for chapter titles + crisp humanist sans for captions and commission details, tabular numerals for exhibition years and print editions.

### 2. Section Relationship Map & Selective Transition Contract

| Boundary | Relationship | Technique Selected | Why |
| --- | --- | --- | --- |
| Hero Plate → Monograph Thesis | Daylight gallery entry → quiet darkroom reading space | `03. Seamless Blend` | Cubic-eased 7-stop **media-to-surface alpha feather** (`transparent → #121110`) mounted inside the hero plate + shared fine grain dissolves the lower edge with zero hard cut line |
| Monograph Thesis → Featured Essay ("LIGHT") | Editorial headline opening into the essay's key photograph | `04. Typography Zoom` | Single 5-letter display word (`LIGHT`) zooms via SVG `<mask>` knockout (`200×100` `meet` framing) locked onto the **solid black-filled vertical stem of `I`** (`+=105%` pin); matte dissolves at `0.74`, essay caption fades in over a localized scrim after clearance |
| Essay Plate 1 → Plate 2 → Plate 3 | Curated exhibition plates stacked in temporal order | `06. Push-back Effect` | `PushBackStack` (`overflow-x: clip` shell, `motion-safe:sticky`) recedes each outgoing plate to `0.94` desktop / `0.96` mobile with a tinted opacity veil (`0 → 0.42`) as the next plate glides upward |
| Plate 3 → Archive Table → Contact | Exhibition end → scannable index & commission links (`mailto:`/`tel:`) | **None** (spacing + subtle surface step) | Utility sections prioritize instant scanning and keyboard access over spectacle |

### 3. 3D Value Gate Decision
- **Decision:** **No WebGL / Three.js.**
- **Rationale (Sections 6.1, 16.2, 23):** The photographer's real plates are the star. Adding WebGL shaders or floating geometry would add ~150KB+ JS, risk color-profile shifts against calibrated photography, and distract from the photographs. Restrained layered CSS foreground masking on the hero achieves authentic depth at near-zero cost.

### 4. Technology Stack (Minimal, Zero Overlap)
- **GSAP + ScrollTrigger** (`gsap.matchMedia()` + `invalidateOnRefresh: true` + `document.fonts.ready` refresh) for Typography Zoom and PushBackStack scrub timelines.
- **Native CSS + SVG `<mask>`** for the hero foreground mask, halftone texture, and cubic-eased alpha-feather Seamless Blend.
- **Rejected:** Framer Motion (no React state-driven FLIP needed here), Three.js/R3F (fails 3D Value Gate), Lenis (native scroll keeps mobile touch snappy and avoids fighting ScrollTrigger pins).

### 5. Performance, Mobile & Reduced-Motion Budget
- **CLS:** `0.00` (all plates carry explicit `aspect-ratio` / `width` + `height`, eager `fetchPriority="high"` on hero plate only, `loading="lazy"` below fold, AVIF/WebP responsive `srcSet`).
- **Compositor discipline:** Only `transform`, `opacity`, and SVG mask group transforms are animated; zero `width`/`height`/`border-radius`/`filter: blur()` scroll animations.
- **Mobile (`< 768px`):** Typography Zoom swaps via `(max-width: 767.98px)` to an unpinned photographic cover with the `"LIGHT"` heading and caption immediately legible (zero cropped letters at `375px`); PushBackStack uses gentle `0.96` recession; hero subject crop adjusted with dedicated `object-position` and `min-h-[100svh]`.
- **Reduced motion:** `gsap.matchMedia()` `reduced` branch clears transforms, hides the zoom matte (`opacity: 0`), displays both `"LIGHT"` and chapter captions at `opacity: 1`, and `motion-safe:sticky` automatically disables sticky stacking.

### 6. Validation Pass Criteria (QA Gate)
- [ ] Hero subject face/architecture remains completely unobstructed across `375px`, `768px`, and `1440px`, with zero hard cut line across the hero photograph.
- [ ] Ancestor shells use `overflow-x: clip` (never `overflow: hidden`), verified by `PushBackStack` sticky working cleanly across Plates 1 → 2 → 3 on Chrome, Safari, and Firefox.
- [ ] Scrolling forward and backward through `"LIGHT"` zooms cleanly through the solid `I` stem cutout into the photograph (never opaque matte) with zero flicker or stuck overlay.
- [ ] Clicking `#archive` or `#contact` in the header jumps accurately after `document.fonts.ready` + `ScrollTrigger.refresh()`, and Tabbing through the page encounters zero invisible focus targets or traps.
- [ ] Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at every tested viewport.
