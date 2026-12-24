# Example: Hero With Massive Typography Behind the Main Character

Working React/TypeScript implementation of [`references/hero-composition.md`](../../references/hero-composition.md).

## Architecture (3-Layer Depth Stack)
- **Layer 0 (`z-0`)**: Palette-coherent atmospheric background (subtle paper/halftone grain).
- **Layer 1 (`z-10`)**: Massive oversized display serif typography (`clamp(3.6rem, 17vw, 18.5rem)`) driven by coordinated scroll translation, subtle scale, baseline clipping, and staggered letter reveals.
- **Layer 2 (`z-20`)**: Transparent foreground character cutout (`pointer-events-none`) visibly overlapping the lettering so the subject stays dominant and unobstructed.
- **Layer 3 (`z-30`)**: Minimal quiet index metadata only—**zero generic CTA buttons, zero cards, zero floating glass panels**.

## Usage Note
Supply a real high-resolution transparent WebP/PNG subject cutout for `characterCutoutSrc` (and an optional matching `backgroundPlateSrc` behind the lettering). Always test overlap framing on both `375px` mobile and `1440px` desktop.
