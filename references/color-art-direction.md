# Reference Module: `color-art-direction`

**Canonical skill:** [`skill.md`](../skill.md) (Sections 3.2, 16.1, 16.4, 24)
**Research reference:** [MaxiBestOf Color Palettes](https://maxibestof.one/colors/palettes) (used to study real-world color *relationships* and proportional restraint—never default blindly to trendy hex codes).

Color communicates material, temperature, authority, and action priority. Rather than picking random neon accents or copying purple-indigo SaaS gradients, derive **coherent hue-family palettes** with strict contrast guarantees and semantic token discipline.

---

## 1. The 5 Reference Inspiration Palettes (Relationships, Not Global Defaults)

Study how each palette controls **surface proportion (60–75% canvas), structural ink (20–30%), and singular accent voltage (2–8%)**. These are inspiration systems—never force one palette across unrelated products.

### 1. Warm Editorial
`#4C443A` · `#211A14` · `#7F7165` · `#A7A4A4` · `#E2E1D9`
- **Relationship:** Warm bone paper canvas (`#E2E1D9`), deep espresso-charcoal ink (`#211A14`), umber mid-tone structure (`#4C443A`), taupe secondary metadata (`#7F7165`), cool-warm ash divider (`#A7A4A4`).
- **Character:** Quiet, tactile, museum-monograph, timeless print warmth. Zero loud saturation—hierarchy comes entirely from tonal value and typography scale.
- **Best for:** Architectural studios, cultural portfolios, print publishers, literary/coffee/ceramics brands.

### 2. Bold Red
`#FF4B16` · `#0C0A09` · `#97DAFF` · `#F5F5F4` · `#44403B`
- **Relationship:** Crisp stone-white (`#F5F5F4`) and warm-black obsidian (`#0C0A09`) anchor a high-contrast industrial polarity, energized by vermilion-orange signal red (`#FF4B16`), grounded by warm graphite (`#44403B`), and balanced with a rare cool-sky counterpoint (`#97DAFF`).
- **Character:** Assertive, kinetic, contemporary poster energy. Note: keep `#97DAFF` as a **tiny secondary highlight or dark-surface readout**, never body text on `#F5F5F4`.
- **Best for:** Creative agencies, motorsport/hardware launches, experimental exhibitions, editorial campaigns.

### 3. Magenta & Neutral
`#FF36BC` · `#222620` · `#EFEFEF` · `#BFBFBF`
- **Relationship:** Gallery light gray (`#EFEFEF`) and muted silver (`#BFBFBF`) create an austere architectural backdrop, anchored by olive-tinted charcoal ink (`#222620`) and punctuated sparingly by electric magenta (`#FF36BC`).
- **Character:** Sharp, gallery-avant-garde, fashion-forward without drifting into generic neon cyberpunk.
- **Best for:** Fashion, music/audio culture, experimental studios, interactive design specimens.

### 4. Minimal Red & Monochrome
`#FF350C` · `#0C0C0C` · `#FAFAFA` · `#909090`
- **Relationship:** Pure Swiss poster restraint—near-white (`#FAFAFA`), carbon ink (`#0C0C0C`), balanced neutral mid-gray (`#909090`—darken to `#5E5E5E` for small body text on `#FAFAFA` to clear WCAG AA `4.5:1`), and one surgical signal red (`#FF350C`).
- **Character:** Uncompromising clarity, Braun/Vignelli precision, zero tonal ambiguity.
- **Best for:** Industrial hardware, typography foundries, minimalist portfolios, flagship creative tools.

### 5. Refined Neutral
`#666666` · `#333333` · `#F9F8F2`
- **Relationship:** Soft archival alabaster (`#F9F8F2`), warm-neutral charcoal body ink (`#333333`), and calm graphite metadata (`#666666`).
- **Character:** Serene, effortless, zero visual noise—photographs and typography carry 100% of emotional color.
- **Best for:** Photography monographs, galleries, writers, serene SaaS interfaces, luxury hospitality.

---

## 2. Role Hierarchy & Semantic Token System

Never scatter raw hex literals across components. Map every chosen palette onto **explicit semantic CSS custom properties** supporting optional light/dark themes:

```css
/* Example: Configurable theme token architecture (default: Warm Editorial) */
:root,
[data-theme="warm-editorial"] {
  --color-bg: #e2e1d9;
  --color-surface: #dad8cf;
  --color-surface-elevated: #ecebe4;
  --color-text: #211a14;
  --color-text-muted: #5a4f46;      /* Darkened from #7F7165 where needed for >= 4.5:1 on #E2E1D9 */
  --color-border: rgba(33, 26, 20, 0.16);
  --color-accent: #4c443a;
  --color-accent-contrast: #e2e1d9;
  --color-shadow: rgba(33, 26, 20, 0.10); /* Surface-tinted shadow, never raw black */
  --color-focus: #211a14;

  /* Semantic status hues (harmonized to palette warmth, not jarring default neon) */
  --color-success: #2f5e3e;
  --color-warning: #8a5614;
  --color-danger: #9e2d21;
  --color-info: #2d5570;
}

/* Alternate theme example: Minimal Red & Monochrome (dark canvas) */
[data-theme="minimal-red-dark"] {
  --color-bg: #0c0c0c;
  --color-surface: #151515;
  --color-surface-elevated: #1e1e1e;
  --color-text: #fafafa;
  --color-text-muted: #a3a3a3;
  --color-border: rgba(250, 250, 250, 0.14);
  --color-accent: #ff350c;
  --color-accent-contrast: #0c0c0c;
  --color-shadow: rgba(0, 0, 0, 0.42);
  --color-focus: #ff350c;
}
```

### Mandatory Contrast Rules (WCAG 2.2 AA Baseline)
- **Normal body text (`< 24px` or `< 18.66px` bold):** minimum **`4.5:1`** contrast ratio against its immediate surface.
- **Large display text (`>= 24px` or `>= 18.66px` bold) & UI borders/icons:** minimum **`3.0:1`**.
- **Accent button/badge text check:** Vivid accents like `#FF4B16` and `#FF36BC` often fail `4.5:1` with pure `#FFFFFF` text on small labels—verify! Often `#0C0A09` / `#222620` dark ink gives dramatically stronger contrast on bright vermilion, magenta, or sky blue.
- **Never communicate status through color alone:** Always pair semantic colors with an icon, text label, or structural state change.

---

## 3. Photo-Derived Color Extraction Workflow

When a page leads with a real photograph or portrait (Section 16.1), **extract the palette from the photograph** instead of importing an unrelated theme:

1. **Sample 5 tonal anchors from the actual image:**
   - *Shadow anchor* (darkest non-clipped 5–10% region) → basis for `--color-text` (light theme) or `--color-bg` (dark theme).
   - *Highlight anchor* (brightest atmospheric sky/backdrop region, desaturated 10–20%) → basis for `--color-bg` (light theme) or `--color-text` (dark theme).
   - *Mid-tone ambient hue* → basis for `--color-surface` and `--color-border`.
   - *Dominant chromatic accent* (garment, light source, signage, natural flora) → restrained `--color-accent`.
   - *Shadow tint* → subtle hue-tinted `box-shadow` instead of dirty neutral black.
2. **Harmonize in `oklch()`:** Convert anchors to `oklch(L C H)` so lightness steps and saturation stay perceptually uniform across surfaces, hover states, and borders (`color-mix(in oklch, var(--color-bg) 92%, var(--color-text))`).
3. **Verify contrast numerically** after extraction—never eyeball bright photography overlays. Add localized scrims whenever foreground typography overlaps busy luminance changes.

---

## 4. Dark & Light Theme Discipline

- **Do not force dark mode everywhere.** Cultural portfolios, architectural monographs, calm reading tools, and daylight product showcases often shine on warm alabaster/paper light canvases (`#F9F8F2`, `#E2E1D9`, `#F5F5F4`).
- **True theme adaptation (not CSS `filter: invert()`):** In dark themes, shift shadows darker and surfaces *slightly lighter* (`#0C0C0C → #151515 → #1E1E1E`) for elevation, soften pure `#FFFFFF` to `#F5F5F4` / `#FAFAFA` to reduce halation, and keep accent saturation controlled so edges don't vibrate.
- **Avoid double-competing themes:** Support light *and* dark toggle only when the product benefits from both—and verify every single route, dialog, focus ring, and chart in both modes.

---

## 5. Forbidden Defaults (Anti-AI-Slop Palette Gate)

Never default to:
- Generic blue-to-purple / indigo-to-violet gradient backgrounds or CTA buttons.
- Universal dark `#09090B` dashboards with glowing cyan/purple borders on every card.
- Heavy frosted glassmorphism (`backdrop-blur`) plastered onto every surface regardless of lighting context.
- Raw neutral `#000000` shadows floating under warm ivory or tinted paper cards.
- Two-stop abrupt gradients with visible banding instead of eased multi-stop `oklch` transitions.
- Unreadable low-contrast `#A7A4A4` or `#909090` body copy on light backgrounds.
