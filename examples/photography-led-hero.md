# Example: Photography-Led Hero

Use this brief with [`skill.md`](../skill.md) (especially **Section 3**, **Section 16.1**, **Section 16.2**, and **Section 16.4**) when building a hero led by real photography or portrait imagery.

---

## Copy-Paste Prompt

```text
Follow frontend-craft-director/skill.md as a binding quality standard.

Task: Build a photography-led hero section using the supplied project image at
[PATH_TO_SUPPLIED_IMAGE]. Do not replace it with stock photos or invented assets.

Creative direction:
- Scale: Make the photograph substantially larger than a typical template hero.
  It should carry the composition rather than sit as a small side thumbnail.
- Typography & title masking: Use heavy, high-contrast serif display typography
  for the main title. Layer the title behind the photograph's subject using an
  intentional foreground mask so the title interacts with the image while
  keeping the subject's face and key details completely unobstructed.
- Palette derivation: Sample hues directly from the supplied photograph and
  build a restrained, coherent hue-family palette for background, text, surface,
  muted metadata, border, shadow tint, and single primary action color.
- Halftone texture: Add a subtle halftone texture derived from the photograph's
  tonal structure as a restrained material layer—never overpowering the image
  or reducing text contrast.
- Depth / 3D: Derive subtle depth strictly from the photo (layered image plane,
  foreground mask, restrained pointer/scroll parallax). Do not add random
  floating spheres, cubes, blobs, or unrelated geometry.
- Contrast & layout: Add a localized scrim or adjust text placement if needed so
  contrast stays reliable. Keep buttons on one line where labels reasonably fit,
  use fewer visible alignment lines, and size the hero with svh-aware units
  (e.g., min-height: 100svh) so browser chrome and safe areas never clip content.
- Coordinated fades: If overlapping hero elements form one visual unit, fade
  them as a coordinated group rather than using disconnected stagger delays.
- Responsive recomposition: Reposition the subject, title, mask, and CTA
  independently for narrow mobile viewports rather than shrinking desktop.
- Reduced motion & fallback: Disable/reduce parallax under prefers-reduced-motion
  and ensure the static composition reads cleanly without WebGL or animation.

Verification:
- Inspect desktop, tablet, and narrow mobile widths.
- Verify no horizontal overflow, no clipped button labels, legible contrast, and
  proper subject framing at every breakpoint.
- Report exact commands run and any unverified behavior.
```

---

## Key Rules Exercised

- Real supplied imagery only (no generic stock replacements).
- Subject stays dominant and unobstructed.
- Coherent hue family sampled from the photograph + tinted shadows.
- Subtle photograph-derived halftone texture.
- Material-derived depth with static fallback and reduced-motion support.
- `svh`-aware full-viewport layout and intentional mobile crop.
