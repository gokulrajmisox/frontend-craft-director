# Reference Module: `hero-composition`

**Canonical skill:** [`skill.md`](../skill.md) (Sections 3.4, 16.1, 16.2, 21, 24)

The hero is the single highest-leverage visual moment on an editorial, portfolio, cultural, or flagship product website.

> **Template-First & Archetype Priority (`§1.0` & `§43`):** Always reuse a complete matching Gokulraj Template first (~85–95% preserved design language) and choose the hero archetype by page job via [`references/hero-pages-rules.md`](./hero-pages-rules.md) (18 archetypes, conversion copy stack, proof placement, and LCP/sizing rules). Use this custom **Editorial Halftone Hero: Photo-Into-Paper** composition **as a fallback** when no suitable existing hero reference fits — halftone is not mandatory on every website.

This module enforces **composition-led fallback hero architecture**—specifically placing **massive, expressive typography behind an oversized corner/edge-anchored subject** paired with an organic **halftone photo-into-paper dissolve**.

---

## 1. Core Rule: Typography Is Part of the Scene

> **The typography is part of the scene, not a heading placed above an image. The main character is the foreground focal point, and the massive typography moves behind it as a deliberate visual layer.**

### Mandatory 3-Layer Depth Stack (Back → Front)

```text
┌──────────────────────────────────────────────────────────┐
│  Layer 3 (z-30): Minimal editorial metadata / nav        │  ← Subtle index label, role, or single real functional control (optional)
├──────────────────────────────────────────────────────────┤
│  Layer 2 (z-20): MAIN CHARACTER / FOREGROUND SUBJECT     │  ← Crisp transparent PNG/WebP cutout OR SVG/CSS foreground mask
│                  (Visibly OVERLAPS the massive type)     │    Face & eyes ALWAYS 100% unobstructed
├──────────────────────────────────────────────────────────┤
│  Layer 1 (z-10): MASSIVE DISPLAY TYPOGRAPHY              │  ← Oversized bold serif / expressive display wordmark
│                  (e.g., clamp(4.25rem, 17vw, 18.5rem))   │    Scroll-linked translation, parallax, scale, clip & staggered reveal
├──────────────────────────────────────────────────────────┤
│  Layer 0 (z-0):  ATMOSPHERIC BACKGROUND                  │  ← Palette-coherent canvas, studio cyclorama, or background plate
│                  (Subtle photo-derived halftone/grain)   │    NEVER put the main typography behind this layer!
└──────────────────────────────────────────────────────────┘
```

**Critical mistake to avoid:** Putting `z-index: -1` on the headline behind an **opaque** full-bleed background photograph hides it completely behind the background! The typography MUST sit **between** the atmospheric background (`z-0`) and the transparent foreground character cutout (`z-20`)—OR use a carefully aligned dual-layer plate where Layer 0 is the uncut background photo and Layer 2 is the foreground subject cutout stacked *above* the text.

---

## 2. Hard Rules Against Generic Hero Layouts

- **No generic CTA buttons or card-based hero layouts.** Do not add "Get Started", "Learn More", three feature badges, stat pills, or floating glass cards unless the actual product functionality strictly requires a control in the hero.
- **No boxed hero content.** Let the massive type and foreground subject breathe edge-to-edge across `min-h-[100svh]` rather than imprisoning copy inside a rounded bordered container.
- **No tiny timid headings.** Display typography should command substantial horizontal span (typically `82–98%` of desktop viewport width) so the overlap with the subject silhouette reads unmistakably at a glance.
- **Real visual material only.** Use real supplied portraits, characters, sculptures, or flagship product photography—never replace the subject with generic stock photos or decorative floating 3D blobs.

---

## 3. Coordinated Choreography (One Scene, Not Two Unrelated Animations)

The massive typography and foreground character must move as a **single physically coupled camera shot**:

| Scroll / Entrance Phase | Layer 0 (Background) | Layer 1 (Massive Typography) | Layer 2 (Foreground Character) |
| --- | --- | --- | --- |
| **Entrance (0 → 900ms)** | Gentle opacity/scale settle (`1.03 → 1.0`) | Clipped line / staggered letter reveal rising from baseline (`y: 105% → 0%`, `35ms` stagger) | Subtle coordinated vertical settle (`y: 18px → 0`, `scale: 1.02 → 1.0`) overlapping the entering letters |
| **Scroll Parallax (0 → 100%)** | Slight slow push (`y: 0% → 8%`) | Counter-drift horizontal/vertical translation + subtle scale expansion (`y: 0% → -18%`, `scale: 1.0 → 1.06`) | Anchored closer to camera (`y: 0% → -6%`, `scale: 1.0 → 1.025`) so parallax separation widens smoothly |
| **Micro Pointer Depth (optional desktop)** | Fixed or `±4px` | Subtle opposite horizontal shift (`±10px`) | Slightly closer shift (`±18px`) clamped and damped |
| **Reduced Motion** | Static `scale(1)` | Static full legible lockup (`opacity: 1`, zero transform) | Static crisp portrait overlap |

**Physics rule:** Opposite or differential scroll speeds create real optical parallax because Layer 2 sits physically closer to the lens than Layer 1. Keep offsets restrained so the character's head never completely obscures the entire word or clips out of frame.

---

## 4. Cutout & Masking Strategies (Tool Selection Priority — see `skill.md` Section 35)

Check which image-editing tools are **actually available** before building a pipeline, and never claim an image was edited by an unavailable tool:

1. **AI Image Editing First (Best Quality — Preferred When Available):**
   - Use an available AI image-editing model (e.g., Nano Banana or equivalent) for background cleanup, subject isolation, object removal, and image extension — preserving the original subject's identity, proportions, textures, and photographic quality instead of recreating from scratch or writing ad-hoc `PIL`/`OpenCV`/`rembg` scripts.
   - Stack cleanly as a dual-plate hero: Layer 0 uncut photo (or seamless palette-matched studio backdrop) → Layer 1 massive serif/display typography (`z-10`) → Layer 2 transparent WebP/PNG cutout (`z-20`, identical `object-fit` + `object-position` + bounding box, `pointer-events: none`).
2. **CSS Masks & Blending (Layout & Framing Only — NOT Halftone):**
   - Use CSS (`clip-path`, `mask-image`, `mix-blend-mode`) for layout framing, crisp geometric silhouettes, and typography overlap masks. **Never** use CSS `radial-gradient` dot backgrounds as a substitute for halftone rendering.
3. **WebGL / GLSL Shaders & Canvas 2D (Actual Halftone & Dynamic Effects):**
   - Render authentic halftone (`AM`, `FM`, `CMYK`, `Duotone`, `Monochrome`, `Gradient`, `Threshold`) directly on actual image pixels with luminance-to-dot conversion, ink grain, bleed, and registration character (see `skill.md` Section 35.5 and `Gokulraj-templates/components/halftone/`). Provide a Canvas 2D pixel-processing fallback when WebGL is unavailable.
4. **Programmatic Scripts (Python / Node — Last Resort / Automation Only):**
   - Reserve `PIL`/`OpenCV`/`rembg`/Node scripts for batch resizing, format conversion, deterministic pixel operations, or when AI image editing is genuinely unavailable or unsuitable.
5. **Fallback When No Clean Cutout Exists:**
   - Do **not** fake a sloppy jagged box crop around a person's head! Instead, position the subject lower/off-center with clean atmospheric backdrop above and bleed massive display type into the clean negative space, or use a carefully feathered silhouette gradient.

---

## 5. Responsive Mobile Recomposition (`< 768px`)

Never just shrink a `1440px` desktop overlap onto a `375px` phone:

- **Re-stack vertical relationship intentionally:** On narrow portrait screens, lift the massive typography slightly higher behind the subject's upper shoulders/crown (or split cleanly into two bold stacked lines framing the head) so the word remains recognizable *and* the face stays 100% clear.
- **Fluid sizing with overflow protection:** Use `clamp(3.25rem, 19vw, 18.5rem)` paired with `overflow-x: clip` (never `overflow: hidden` if sticky elements live inside or below).
- **Tighten mobile parallax:** Reduce scroll travel deltas by `~40%` and disable pointer tracking on touch (`pointer: coarse`).
- **Safe areas & `svh`:** Always size the hero with `min-h-[100svh]` and pad bottom metadata with `env(safe-area-inset-bottom)` so mobile browser chrome never clips subject feet or metadata.

---

## 6. Accessibility & Contrast Guarantees

- **Single semantic `<h1>`:** Even when using staggered character spans (`aria-hidden="true"`), keep the full title exposed cleanly as one semantic `<h1>` (`aria-label={title}` or `.sr-only` copy) so screen readers announce the exact name/title once.
- **Readability of overlapped letters:** Keep `<= 30–40%` of the wordmark width covered by the character silhouette at rest so viewers immediately parse the full word from its visible flanking strokes and recognizable terminals.
- **Metadata contrast:** Any quiet caption, year, or role label on Layer 3 must meet WCAG AA (`4.5:1`). Add a whisper-soft localized backdrop scrim when overlapping varied image tones.
- **Zero scroll-blocking entrances:** Hero content must be readable immediately or within `~600–850ms` with instant full visibility in `prefers-reduced-motion`.

See [`examples/hero-character-overlap/`](../examples/hero-character-overlap/) for the complete working React/TypeScript implementation.

---

## 7. Anti-Patterns (Reject Immediately)

- Giant vague SaaS headline + 3 pill badges + 2 rounded CTA buttons + floating dashboard card.
- Text placed behind an **opaque background image** (`z-index: -1` bug) where nothing shows through.
- Boxed centered card frame cutting off the character and starving typography scale.
- Foreground character and background typography animated with mismatched easings/timings so they feel detached.
- Unreadable overlap covering 85% of a word's characters so viewers cannot decode the title.
- Fixed `height: 100vh` clipping content on mobile Safari or causing horizontal scrollbars from oversized `vw` text.
