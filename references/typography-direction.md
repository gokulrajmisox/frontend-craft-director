# Reference Module: `typography-direction`

**Canonical skill:** [`skill.md`](../skill.md) (Sections 3.3, 16.1, 16.4, 24, **44**)
**Companion rules:** [`references/typography-system-rules.md`](./typography-system-rules.md) (single-typeface default, leading/tracking & scale ladders, multi-axis contrast pairing, kinetic/marquee limits, 11 doc-verified micro-typography rules, and variable-vs-static WOFF2 performance)
**Research reference:** [MaxiBestOf Typefaces](https://maxibestof.one/typefaces) & [Font Pairings](https://maxibestof.one/font-pairings) (used purely for pairing logic, scale contrast, and design research—never copy proprietary assets or layouts).

Typography is not a wrapper for copy—it is the **structural and emotional architecture** of the interface. This module replaces default starter-template font stacks with deliberate pairing rules, fluid `clamp()` scales, optical alignment, and kinetic text engineering.

---

## 1. Curated Typeface Families & Roles

Never force one font combination onto every project. Select families based on **brand personality, photography tone, subject matter, and reading density**—and always verify commercial licensing before shipping paid foundry fonts (providing open-source fallbacks when unavailable).

### Editorial Display (Expressive Serifs & Contrast Voices)
| Typeface | Foundry | Character & Visual Voice | Open-Source / Licensed Substitute | Best Suited For |
| --- | --- | --- | --- | --- |
| **Canela** | Commercial Type | Sculptural, flared low-contrast display serif bridging serif warmth and sans clarity | `Cormorant Garamond`, `Fraunces` (optical soft axis) | Luxury editorial, cultural institutions, photography monographs |
| **PP Editorial New** | Pangram Pangram | Narrow, crisp 1990s editorial serif with razor italics and expressive stroke modulation | `Instrument Serif`, `Newsreader` | Fashion, creative direction, oversized hero compositions behind characters |
| **Tiempos** | Klim Type Foundry | Contemporary newspaper-grade serif; sturdy curves and commanding headlines | `Source Serif 4`, `Lora` | Editorial journalism, research essays, architectural studios |
| **GT Alpina** | Grilli Type | High-contrast Swiss-meets-editorial serif with playful diagonal terminals and distinct italics | `Playfair Display` (display only), `Newsreader` | Experimental portfolios, design labs, expressive storytelling |

### Modern Grotesk (Workhorse UI, Headings & Long-Form Body)
| Typeface | Foundry | Character & Visual Voice | Open-Source / Licensed Substitute | Best Suited For |
| --- | --- | --- | --- | --- |
| **Inter** | Rasmus Andersson | Open-source variable grotesk engineered for screen legibility; tall x-height, tabular/slashed-zero OpenType support | Native open-source (Google Fonts / self-hosted variable) | Product UI, developer tools, pairing with editorial serifs or mono |
| **PP Neue Montreal** | Pangram Pangram | Tight, architectural neo-grotesk with subtle ink-trap tension and contemporary warmth | `DM Sans`, `Plus Jakarta Sans` | Creative studios, portfolios, editorial interfaces |
| **Neue Haas Grotesk** | Linotype | Classic Swiss precision with crisp optical size variants (Display vs. Text) | `Inter`, `Nimbus Sans` | Museums, typography-led monographs, Swiss grid systems |
| **ABC Diatype** | ABC Dinamo | Clean, authoritative European neo-grotesk with balanced geometric undertones | `Inter`, `Work Sans` | Technical brands, spatial/3D showcases, design systems |
| **GT America** | Grilli Type | Bridge between American gothic warmth and Swiss neo-grotesk rigor; huge width/weight range | `Libre Franklin`, `Inter` | Product marketing, bold industrial hardware, multi-density apps |

### Technical Typography (Metadata, Indices, Specs & Code)
| Typeface | Foundry | Character & Visual Voice | License | Best Suited For |
| --- | --- | --- | --- | --- |
| **IBM Plex Mono** | IBM | Crisp, slightly humanist monospace with unmistakable `0`, `1`, `l`, `I` differentiation | Open-source (OFL) | Developer tools, spec sheets, timestamps, editorial index coordinates |
| **Geist Mono** | Vercel | Clean geometric developer monospace engineered for dense code and aligned UI labels | Open-source (OFL) | Modern developer tools, telemetry readouts, keyboard hints |
| **Roboto Mono** | Google | Neutral, highly legible monospace with strong tabular metrics | Open-source (OFL) | Data tables, technical labels, subtle specimen indices |

---

## 2. Font Pairing Rules

Real-world pairings studied across curated editorial and product websites follow **four reliable contrast structures**—never pair two lookalike sans-serifs or two competing display serifs:

| Pairing Strategy | Example Combination | Contrast Lever | Typical Use |
| --- | --- | --- | --- |
| **Editorial Serif + Modern Grotesk (+ Mono)** | `PP Editorial New` + `PP Neue Montreal` + `IBM Plex Mono` | Serif warmth vs. neo-grotesk restraint + technical precision | Portfolios, fashion/film, character-overlap heroes |
| **Sculptural Display + Neutral UI Sans** | `Canela` + `Inter` (or `GT Alpina` + `ABC Diatype`) | Expressive silhouette vs. invisible body utility | Cultural platforms, photography monographs, flagship products |
| **Single Grotesk + Companion Mono** | `ABC Diatype` + `IBM Plex Mono` or `Inter` + `Geist Mono` | Proportional rhythm vs. fixed-width technical register | Developer tools, industrial hardware, SaaS workspaces |
| **Swiss Neo-Grotesk Monofamily** | `Neue Haas Grotesk` Display + Text (or `GT America` widths) | Optical size, weight, and tracking hierarchy inside one family | Museums, modernist brands, restrained typographic sites |

**Pairing discipline rules:**
- Cap active families at **2 primary + 1 optional monospace** (never 4+ webfonts).
- Load only the **weights and glyph subsets actually used** (or a single WOFF2 variable font file).
- Match x-heights or scale body sizes slightly (`1.03–1.06×`) when mixing serif captions beside grotesk labels so adjacent inline baselines feel optically equal.

---

## 3. Fluid Type Scale & Design Tokens (`clamp()`)

Define all typography via semantic CSS custom properties with fluid `clamp(min, preferred, max)` scaling so display type stays bold on desktop and fits gracefully on `360–390px` mobile with **zero horizontal overflow**:

```css
:root {
  /* Font families (set licensed self-hosted @font-face before fallbacks) */
  --font-display: "PP Editorial New", "Instrument Serif", Georgia, serif;
  --font-sans: "Inter", "Neue Haas Grotesk Text", system-ui, -apple-system, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  /* Fluid type scale */
  --text-hero-massive: clamp(4.25rem, 17vw, 18.5rem); /* Composition-led overlap layer */
  --text-display-xl: clamp(2.75rem, 7vw, 6.25rem);     /* Chapter openers */
  --text-h1: clamp(2.15rem, 4.4vw, 3.75rem);
  --text-h2: clamp(1.65rem, 2.9vw, 2.5rem);
  --text-h3: clamp(1.25rem, 1.8vw, 1.6rem);
  --text-body-lg: clamp(1.0625rem, 1.2vw, 1.25rem);
  --text-body: clamp(0.9375rem, 0.98vw, 1.03125rem);
  --text-caption: clamp(0.75rem, 0.8vw, 0.8125rem);
  --text-mono: clamp(0.75rem, 0.78vw, 0.8125rem);

  /* Line heights paired strictly to scale */
  --lh-massive: 0.84;
  --lh-display: 0.96;
  --lh-heading: 1.08;
  --lh-body: 1.58;
  --lh-meta: 1.35;

  /* Tracking tuned inversely to font size */
  --track-massive: -0.045em;
  --track-display: -0.03em;
  --track-heading: -0.02em;
  --track-body: 0em;
  --track-caps: 0.1em;
}
```

### Weight & Variable Font Usage
- **Variable fonts (`font-weight: 100 900`, `opsz`):** Enable `font-optical-sizing: auto` so display cuts sharpen stroke contrast automatically at large sizes while small body cuts open counters for legibility.
- **Hierarchy by scale before weight:** Pair ultra-large `300–500` editorial serif display headings against crisp `400–500` body copy—avoid setting every heading to `700`/`800` black bold when size contrast already commands attention.
- **Weight floor on light/dark extremes:** Never drop body text below weight `400` on dark backgrounds or below `14px` for essential copy.

---

## 4. Optical Alignment, Numerals & Measure

- **Letter spacing:** Tighten large display type (`-0.025em` to `-0.045em`) so oversized wordmarks lock together as cohesive silhouettes. Slightly open small uppercase metadata (`+0.08em` to `+0.12em`), and avoid uppercase on long multi-line headings or prose.
- **Reading measure:** Constrain body paragraphs to **`58ch–68ch`** (`max-w-[65ch]`). Never let prose stretch edge-to-edge across a `1440px` monitor.
- **Optical quote alignment:** Pull opening quotation marks into the left margin (`text-indent: -0.45em` or `hanging-punctuation: first allow-end`) so the first letter aligns flush with the reading column.
- **OpenType numerals:**
  - `font-variant-numeric: tabular-nums;` for aligned counters, dates, prices, timers, and table columns (prevents jitter during animated number counters!).
  - `font-variant-numeric: tabular-nums slashed-zero;` for code, hashes, coordinates, and technical IDs where `0` vs. `O` matters—never in ordinary prose.
- **Balance & wrap control:** Use `text-wrap: balance` on short display headlines and `text-wrap: pretty` on body copy to prevent orphaned single words.

---

## 5. Intentional Line Breaks, Composition & Oversized Headings

- Treat oversized display type as **graphic shape**: choose deliberate `<br className="hidden md:inline" />` line breaks on desktop while allowing natural reflow on narrow viewports so mobile never renders awkward one-word vertical stacks.
- **Zero clipping on descenders:** When masking/clipping lines (`overflow: hidden` mask window), include vertical padding (`padding-block: 0.08em` and matched negative margin) so `g`, `j`, `p`, `q`, `y`, and italic swashes never slice off at the bottom edge.
- **Edge-to-edge display safety:** Check glyph sidebearings on wide capitals (`W`, `M`, `V`) at `360–390px`—pair `clamp()` with `overflow-x: clip` on the hero wrapper rather than cutting off half a letter inside a narrow viewport.

---

## 6. Kinetic Typography, Masking & Staggered Reveals

Use kinetic typography selectively to express **weight, tempo, and hierarchy**—never turn every paragraph into a slot machine:

| Technique | Use When | Compositor Mechanism | Reduced-Motion Path |
| --- | --- | --- | --- |
| **Clipped Line Reveal** | Hero title or chapter opener settling into place on load/scroll | Outer `overflow: hidden` mask + inner `transform: translateY(105% → 0%)` | Instant `translateY(0)`, `opacity: 1` |
| **Staggered Character Reveal** | Short hero wordmark (`<= 18` chars) layered behind a foreground character | Split characters (`aria-hidden="true"` visual spans + single `aria-label` on heading) with `25–45ms` stagger | Static full word immediately visible |
| **Scroll-Linked Parallax / Scale** | Massive background display word moving in coordination with a foreground subject | `useScroll` + `useTransform` (or GSAP `ScrollTrigger scrub`) driving `y`, `x`, and `scale` | Static aligned baseline lockup |
| **Variable-Axis Modulation** | Expressive display word reacting subtly to scroll progress or pointer distance | Interpolated `font-variation-settings: "wght" ...` on short single-line display type (never multi-paragraph body!) | Fixed resting weight token |

**Accessibility rule for split text:** Never leave 20 raw `<span>` letters exposed to VoiceOver/NVDA (it reads `"H - E - L - L - O"` letter-by-letter!). Put `aria-label={text}` on the semantic heading or keep a single `.sr-only` text copy and mark every visual split glyph `aria-hidden="true"`.

See [`examples/kinetic-typography/`](../examples/kinetic-typography/) for ready-to-use TypeScript implementations.

---

## 7. Anti-Patterns (Reject Immediately)

| Bad (Generic Template Type) | Good (Intentional Typography Direction) |
| --- | --- |
| Unmodified `Inter` 16px/24px/36px starter scale with zero editorial contrast | Deliberate role pairing (e.g., `PP Editorial New` + `Inter` + `IBM Plex Mono`) with dramatic fluid `clamp()` hierarchy |
| Oversized headline at default `line-height: 1.2` and `letter-spacing: 0` looking airy and loose | Tight display leading (`0.84–0.98`) and negative tracking (`-0.025em` to `-0.045em`) locked into a graphic silhouette |
| Animating `left`/`top`/`font-size` on scroll or splitting text without `aria-hidden` | `transform`/`clip-path` animation only, single accessible heading label, full `prefers-reduced-motion` static state |
| Forcing one signature pairing (e.g., `PP Editorial New`) onto a developer CLI or data dashboard | Selecting typefaces directly from product voice, density, and reading task |
