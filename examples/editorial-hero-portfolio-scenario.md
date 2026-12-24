# Validation Scenario: Editorial Portfolio With Massive Typography & Foreground Character

Validates [`skill.md`](../skill.md) (**Sections 16.1, 21, 24**) with [`references/typography-direction.md`](../references/typography-direction.md), [`references/color-art-direction.md`](../references/color-art-direction.md), [`references/hero-composition.md`](../references/hero-composition.md), and [`examples/hero-character-overlap/`](./hero-character-overlap/).

---

## Brief
- **Product & audience:** Personal editorial portfolio for a creative director / visual artist addressing curators, film directors, and design studios.
- **Visual direction:** Warm Editorial palette (`#4C443A`, `#211A14`, `#7F7165`, `#A7A4A4`, `#E2E1D9`) mapped to semantic CSS tokens (darkening muted metadata where needed for `>= 4.5:1` contrast).
- **Typography pairing:** `PP Editorial New` (fallback `Instrument Serif`) for massive overlapping hero wordmark + `Inter` for concise editorial prose + `IBM Plex Mono` for exhibition years and archive indices (`tabular-nums slashed-zero`).
- **Hero architecture (3-layer mandatory stack):**
  - Layer 0 (`z-0`): Warm paper canvas with subtle radial tonal grain.
  - Layer 1 (`z-10`): Massive serif display word (`clamp(3.6rem, 16.8vw, 18.5rem)`) positioned **behind** the foreground portrait, never behind an opaque background image.
  - Layer 2 (`z-20`): High-res transparent WebP/PNG cutout of the main character visibly overlapping `<= 35%` of the wordmark width—face and eyes 100% clear.
  - Layer 3 (`z-30`): Quiet edition/role metadata corners only. **Zero generic CTA buttons, zero floating glass cards, zero boxed hero frame.**
- **Coordinated motion:** Single `useScroll` progress drives differential parallax (`bg: +8%`, `type: -18% / scale 1.07`, `character: -5% / scale 1.03`) plus staggered baseline-clipped entrance (`38ms` step).
- **Below hero:** `03 Seamless Blend` into selected monograph plates and clean typographic index (no card grid inflation).
- **Cursor effects:** **Omitted** on prose/index; optional subtle `Dot & Ring` only if opted in on desktop fine-pointer.

## Validation Checklist
- [ ] Zero generic buttons, cards, badges, or glass panels in the hero.
- [ ] Massive typography visibly sits **between** background (`z-0`) and character cutout (`z-20`).
- [ ] Mobile (`375px`): title lifts cleanly behind upper shoulders/head with zero hidden face and zero horizontal overflow (`overflow-x: clip`, `min-h-[100svh]`).
- [ ] Single semantic `<h1>` via `aria-label` (split character spans marked `aria-hidden="true"`).
- [ ] `prefers-reduced-motion`: renders crisp static overlap immediately with zero drift/stagger.
