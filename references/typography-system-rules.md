# Reference Module: `typography-system-rules`

**Canonical skill:** [`skill.md`](../skill.md) (**Section 44**; extends and deduplicates [`references/typography-direction.md`](./typography-direction.md), `references/ux-design-rules.md §6`, `references/named-design-motion-rules.md §3`, `references/commerce-craft-and-psychology.md §38.7 & §38.11`, and `references/mobile-navigation-and-fixes.md §2.3 P2.5`)
**Companion implementations:** `Gokulraj-templates/components/typography/` & `Gokulraj-templates/previews/typography.html`

> **Deduplication note:** [`references/typography-direction.md`](./typography-direction.md) covers expressive editorial/grotesk/mono typeface catalogs, basic `clamp()` tokens, and split-text accessibility. This module adds the **single-typeface premium default, strict leading/tracking & scale ladders, multi-axis contrast pairing discipline, kinetic/marquee boundaries, 11-item doc-verified micro-typography checklist, WOFF2 variable-vs-static font performance rule, and explicit Indic/multilingual gap policy**.

---

## 1. Single-Typeface System as Premium Default

- **One strong typeface is the default premium system**, not a compromise. Build complete visual hierarchy through **size, weight, optical size (`opsz`), tracking, and 3-level text contrast** before adding a second family.
- **Requirement:** Only use a single-typeface system when the chosen family ships genuine weight and/or optical range (e.g., `Inter`, `Plus Jakarta Sans`, `DM Sans`, `GT America`, `Neue Haas Grotesk`). Never force a single-weight display face to carry body and UI chrome.
- **Oversized edge-to-edge display:** Reserve **at most 1 oversized display moment per viewport**, sized with fluid `clamp()` (`overflow-x: clip` on container) and tight leading (`1.0–1.1`) so it reads as intentional graphic architecture rather than broken wrapping.

---

## 2. Scale, Measure, Leading & Tracking Ladder

### 2.1 Scale & Per-View Cap
- **Page scale (`5–6` steps):** Anchor the full document to a disciplined modular ladder (e.g., `16px / 20px / 24px / 32px / 48px / 64px` mapped to fluid `clamp()` tokens).
- **Per-view cap (`<= 3–4` sizes):** Any single screen, hero, or app surface should expose **at most 3–4 distinct font sizes** (`§36.2`). **Random off-scale sizes** (`17px`, `22px`, `29px` invented per card) are banned.
- **Body floor & measure:** Body copy defaults to **`>= 16px` (`16–18px`)** with **`60–70ch`** comfortable measure (`max-width: 65ch`). Sub-`14px` body copy is permitted **only** as an explicitly documented editorial/print-table exception paired with a short measure (`<= 45ch`) and WCAG AA contrast.

### 2.2 Leading & Tracking Ladder
| Role | Line-Height (Leading) | Letter-Spacing (Tracking) | Rule |
|---|---|---|---|
| **Hero / Oversized Display** | `1.0 – 1.08` | `-0.025em` to `-0.03em` | Tight lockup; protect descenders if line-clipped. |
| **Section / Mid Headings** | `1.08 – 1.15` | `-0.01em` to `-0.02em` | Always tighter than body leading (`§32`). |
| **Body Paragraphs** | `1.5 – 1.6` | `0em` | **Squeezed negative tracking at body/small sizes is banned** (`§38.7`). |
| **Uppercase Labels / Eyebrows** | `1.2 – 1.35` | `+0.06em` to `+0.1em` | Short metadata only; never ALL CAPS paragraphs or mobile tab labels (`§42.1.6`). |

---

## 3. Contrast Pairing Discipline & License Verification

When adding a second family, pair across **at least two contrasting axes** — never pair two near-identical sans-serifs:
- **Valid multi-axis contrasts:** Heavy condensed display ↔ thin high-contrast serif; expressive script/italic ↔ restrained lowercase grotesk; wide geometric display ↔ tiny tracked sans caps.
- **Small text rule:** UI controls, captions, metadata, and body paragraphs **always stay clean sans-serif** (or crisp monospace for numeric/code data).
- **Single-italic tell (`§38.7`):** Italicizing one random word in a headline is an **AI-slop tell** unless it is a documented, repeated editorial rule across the site.
- **Monospace discipline:** Use monospace strictly for **labels, stats, timestamps, indices, prices/tabular readouts, and technical metadata** — never for body paragraphs and never as a reflex eyebrow above every heading.

### Doc-Verified SIL OFL-1.1 Safe Starter Pairings (Commercial Web Embedding Permitted)
Always verify the exact license of every foundry font before shipping; never assume a reel-named commercial font is free. Verified **SIL Open Font License 1.1** pairings ready for immediate use:

| Preset | Families (Verified SIL OFL-1.1) | Best Use |
|---|---|---|
| **Single-Family Modern** | `Inter` (Variable `wght` + `opsz`) | Product UI, SaaS, documentation, Swiss minimal sites |
| **Editorial Contrast** | `Anton` (Display) + `Instrument Serif` (Editorial accent) + `Inter` (Body/UI) | Fashion, cultural launches, bold campaign posters |
| **Precision Technical** | `Plus Jakarta Sans` (Display/UI) + `IBM Plex Mono` (Stats/Specs) | Developer tools, hardware, fintech, data platforms |
| **Monograph Warmth** | `Newsreader` (Variable `opsz` serif) + `Inter` (UI/Meta) | Journalism, architecture, craft portfolios, essays |

> **Known Gap — Indic & Multilingual Pairings (Do Not Invent):** Latin-to-Devanagari, Tamil, Telugu, Bengali, Arabic, and CJK pairings require matching x-height, headline stroke modulation, and vertical metrics across scripts (e.g., `Noto Sans Devanagari` / `Mukta` / `Tiro Devanagari`). Because authoritative cross-script optical pairing benchmarks are not yet audited in this skill, **do not fabricate arbitrary Indic pairings** — inspect script coverage, vertical line-height clearance for matras/ascenders, and font licenses per project until a dedicated multilingual typography reference is verified.

---

## 4. Kinetic Typography & Marquee Guardrails

- **Expressive tier only:** Reserve kinetic type moments for brand, campaign, editorial, and portfolio pages — never distract users inside checkout, forms, docs, or dense workflows.
- **Budget:** **Max 1 kinetic type moment per page.**
- **Brand-matched custom easing:** Use bespoke cubic-bezier or damped spring curves matched to the brand voice; **generic text-animator generator presets** (bouncing letters, slot-machine loops, pointless typewriter per `§38.7`) are flagged as AI tells.
- **Marquee discipline:**
  - Prefer **scroll-reactive or drag-reactive horizontal bands** over constant auto-looping tickers.
  - Any looping marquee MUST **pause on hover AND focus-within**, mark duplicate seam-filling tracks `aria-hidden="true"`, keep text **100% legible at rest**, render a static wrapped/scrollable row under `prefers-reduced-motion: reduce`, and **never carry essential navigation, legal notices, or primary copy**.

---

## 5. Doc-Verified Micro-Typography Checklist (11 Craft Rules)

Verify every item below in stylesheets before sign-off:

1. **Reserved bold width on tabs & nav links:** Prevent horizontal jitter when an item switches from `400` to `600/700` on active/hover by reserving bold width via an invisible pseudo-element (`&::after { content: attr(data-text); font-weight: 700; height: 0; visibility: hidden; overflow: hidden; user-select: none; pointer-events: none; display: block; }`).
2. **Optical cap-height trim (`text-box-trim` — MDN / Baseline 2026 verified):**
   - Supported in Chrome/Edge 133+, Safari 18.2+, Firefox 154+ (Baseline Newly Available, Aug 2026).
   - Wrap strictly inside **`@supports (text-box: trim-both cap alphabetic)`** as a progressive enhancement.
   - **Always write BOTH edge keywords (`cap alphabetic`)** — Chromium rejects a lone `cap`.
   - Apply directly to the **text-bearing element** (does not inherit through flex/grid wrappers).
   - Use **ONLY on headings, buttons, badges, and pills — NEVER on long-form body paragraphs**, and avoid pairing with tight `overflow: hidden` that can clip descenders.
3. **Underline clearance:** Set `text-underline-offset: 0.2em;` (and `text-decoration-thickness: from-font;` or `1px`) on inline text links so underlines clear descenders cleanly.
4. **Superscript baseline protection:** Apply `sup, sub { line-height: 0; }` so footnote markers and currency/unit superscripts never push uneven gaps between lines of body text.
5. **Fluid `clamp()` scaling:** Drive display and section headings with `clamp(minRem, preferredVw + rem, maxRem)` so font sizes scale continuously without breakpoint cliffs and still respect user browser zoom (`rem` component included, never raw `vw` alone per `§42.2 P1.6`).
6. **True small-caps for short acronyms (MDN verified):** Use **`font-variant-caps: all-small-caps;`** (preferred over low-level `font-feature-settings: "c2sc", "smcp"`) on short 2–5 letter acronyms inside prose (`NASA`, `API`, `HTML`). Never apply small-caps to long sentences or paragraphs (hurts dyslexia readability).
7. **Typographic punctuation:** Use real curly quotation marks (`“ ”`), apostrophes (`’`), en-dashes (`–` for ranges), and em-dashes (`—`) in customer-facing copy, paired with optical hanging punctuation (`§38.11`).
8. **Middle truncation for identifiers/filenames:** When truncating long filenames, hashes, or wallet/order strings (`quarterly-report-2027-final.pdf` → `quarterly-…final.pdf`), preserve both the prefix and trailing suffix/extension instead of blindly clipping the end.
9. **Controlled hyphenation:** When enabling `hyphens: auto;` in narrow columns, ALWAYS declare the document `lang` attribute (e.g., `<html lang="en">`) and bound breaks with `hyphenate-limit-chars: 6 3 2;` (where supported) so narrow mobile cards avoid awkward 2-letter stubs.
10. **Bounded card titles:** Cap multi-line card headings with `display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;` (with full text accessible on detail view or title tooltip) so sibling cards preserve row rhythm.
11. **Hierarchy via proximity + 3-level contrast before borders:** Establish grouping first with whitespace proximity and **3 semantic text contrast tiers** (`--text-primary`, `--text-secondary`, `--text-tertiary`, all WCAG AA checked) instead of wrapping every text group in hairline boxes.

---

## 6. Doc-Verified Font Loading & Performance

- **Variable vs. Static WOFF2 rule:**
  - Ship **1 variable WOFF2** when the design uses **`>= 3` weights or optical/width axes** (typically `~40–55 KB` single request vs `3–5 × 25 KB` static requests).
  - Ship **subsetted static WOFF2** when a family only needs **1–2 weights** (e.g., `Anton` single weight, `Instrument Serif` regular + italic).
- **Script subsetting:** Subset to the languages actually rendered (`unicode-range` latin / latin-ext / target script) and avoid loading unused weights or italics.
- **Zero-CLS font display (`§42.2 P2.5`):** Pair `font-display: swap` with metric-matched fallback overrides (`size-adjust`, `ascent-override`, `descent-override`, `line-gap-override`) or use `font-display: optional` for UI body fonts so webfont arrival never triggers layout shift (`CLS <= 0.1`).
