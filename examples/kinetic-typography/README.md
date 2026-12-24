# Example: Kinetic Typography

Working React/TypeScript implementation aligned with [`references/typography-direction.md`](../../references/typography-direction.md) and [`references/motion-engineering.md`](../../references/motion-engineering.md).

## Files
- `typography.css` — Fluid `clamp()` editorial type tokens, optical alignment, tabular/slashed-zero utilities, and mask helpers.
- `KineticTypography.tsx` — Exports:
  - `ClippedLineReveal` (baseline mask reveal with descender-safe padding)
  - `StaggeredCharacterReveal` (`aria-label` preserved on heading; visual spans marked `aria-hidden="true"`)
  - `ScrollParallaxWord` (scroll-linked horizontal drift & subtle scale via Framer Motion `useScroll` + `useTransform`)
  - `VariableWeightHeading` (smooth variable font weight modulation on scroll)

## Key Contracts
- Uses `transform`/`opacity`/`clip-path` only (zero layout thrash).
- Respects `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">` / `useReducedMotion()`.
- Zero duplicate screen-reader speech from split characters.
