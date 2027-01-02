# Reference Module: `hero-pages-rules`

**Canonical skill:** [`skill.md`](../skill.md) (**Section 43**; deduplicated with §1.0 Hero Diversity & Template-First, §36 `named-design-motion-rules.md §5` Hero Unslop, §37 HDR Web Images, §38.6 Product-Variant Heroes, §38.7 Anti-Slop Tells, §39.0 HTML-First LCP, §42.2 `100svh`, and [`references/hero-composition.md`](./hero-composition.md))
**Companion implementations:** `Gokulraj-templates/components/heroes/` & `Gokulraj-templates/previews/heroes.html`

> **Template-First Priority (`§1.0`):** Always inspect and directly reuse matching templates from `Gokulraj-templates` (`01-awwwards-clones/` through `07-new-batch/`, `templates/`) first. This reference defines the **job-driven archetype taxonomy, conversion copy stack, proof placement, layout intent split, and performance/sizing rules** that govern every hero whether adapted from a template or composed fresh. It preserves `§1.0`'s strict ban on defaulting to a 2–3 image rotating switcher (`UnslopHero`) across unrelated websites.

---

## 1. Archetype Taxonomy — Choose by Page Job, Never Habit

Pick the hero archetype from the **business job the page must accomplish**, never from an unexamined split-screen default or recycled poster formula:

| # | Archetype | Best Page Job | Non-Negotiable Rule |
|---|---|---|---|
| 1 | **Centered Minimal** | Focused SaaS, single sharp proposition, waitlist/launch | One clear headline, qualifying sub, single primary CTA; no filler badge cloud. |
| 2 | **Classic Split** | Explainable product needing copy + direct visual proof side-by-side | **Never an unexamined default** — justify why two columns beat full-bleed or centered. |
| 3 | **Split-Interleaved** | Hardware, craft, or flagship product anchored inside a deliberate headline gap | Product silhouette/cutout bridges typographic lines without breaking reading order. |
| 4 | **Full-Bleed Magazine Cover** | Hardware, editorial, hospitality, flagship brand storytelling | Single commanding HDR photograph (`>= 2400px`, `§37`), clean negative space for copy, zero pasted card box. |
| 5 | **Cinematic Product** | Luxury, consumer hardware, fragrance, automotive | Lighting-led product stage (2D HDR photo or budgeted 3D per `§40–41`); product carries the frame. |
| 6 | **Gallery Row / Gallery Wall** | Creative studios, architects, photographers, portfolios | Immediate visual proof of real work; defer secondary thumbnails beyond the single LCP asset. |
| 7 | **Orbit Hero** | Agencies, clinics, multi-disciplinary teams, ecosystems | Curated orbiting proof items around a centered promise; static structured grid under `prefers-reduced-motion` and on `375px` mobile. |
| 8 | **Bento Hero** | Multi-feature platforms or multi-SKU overviews | **Every single tile must earn its place** with real product evidence — no padded decorative tiles. |
| 9 | **Grid Commerce** | Catalogue-entry storefronts with multiple immediate collections | Lead editorial message + direct category/collection entry tiles; preserve one clear primary action. |
| 10 | **Interface Product** | B2B SaaS, developer tools, productivity software | **Real product UI screenshot/demo** showing actual workflows — never abstract blobs or invented fake charts. |
| 11 | **Masthead / Wordmark** | Editorial magazines, fashion houses, cultural events | Known brands may lead with the wordmark alone; **unknown brands MUST pair the wordmark with a crisp descriptive subhead** explaining what the business is. |
| 12 | **Typography-Led** | Monograph portfolios, design agencies, manifesto launches | Type scale, proportion, and spacing carry the composition without tacked-on stock decoration. |
| 13 | **Type + 3D** | Hardware/spatial launches where depth adds genuine value | Obey `§40.0` (HTML paints LCP first, 4 fallback tiers, cheap-device FPS gate, static poster fallback). |
| 14 | **Cursor / Interactive** | Creative showcases and interactive studios | **Static touch equivalent is mandatory** (`pointer: coarse` and keyboard users get full experience without hover/cursor trails). |
| 15 | **Scroll Cinematic Zoom** | Story-driven product or architecture reveals | **Headline and core message must be legible BEFORE the user scrolls or zooms** — never hide initial value behind scroll progress. |
| 16 | **Inline-Media Headline** | Editorial agencies, studios, lifestyle brands | Inline thumbnail/video pills set cleanly inside headline lines; **reading flow and line-height legibility strictly preserved** (collapse or simplify on `375px`). |
| 17 | **Form-Led Lead Hero** | B2B consultations, demos, waitlists, service bookings | Direct form visible above the fold paired with **exactly 3 objection-handling bullets** (see §2.5). |
| 18 | **Commerce Product Hero** | Single-product or flagship SKU landing pages | Price, variant/size cue, and **Add to Cart** live directly in the hero **only when immediate purchase is the primary job** (distinct from `§38.6` variant-cycler heroes, which mutate real specs/pricing across variants). |

---

## 2. Copy Stack, Conversion Rules & Proof Placement

### 2.1 Above-the-Fold 3-Question Acceptance Test
Before writing CSS or animations, verify that the first painted desktop (`1440×900`) and mobile (`375×812`) frame answers all three questions without scrolling:
1. **What do you do?**
2. **Who is it for?**
3. **Why should I care?**

### 2.2 Headline & Subhead Discipline
- **Headline:** Stop attention with **one clear promise**. Lead with the concrete **outcome** for cold traffic, or name the exact **pain** when the audience immediately self-identifies with it. Avoid generic two-word slogan padding (`§38.7`).
- **Subhead:** Clarify the headline and **qualify the audience or mechanism**. **Never repeat the headline in smaller type.**
- **Eyebrows:** Omit decorative eyebrows (`§36`, `§38.7`); keep an eyebrow only when it carries factual context (e.g., edition, date, category).

### 2.3 Specific CTAs (Anti-Tell Enforcement)
- Primary CTA copy must state the concrete next step and expectation (e.g., *"Book a 15-minute demo"*, *"Start free 14-day audit"*, *"Add to bag — ₹2,499"*).
- **Generic CTAs (*"Learn more"*, *"Get started"*, *"Submit"*, *"Explore"*) are flagged as AI-slop tells** and banned as defaults.
- Pair high-commitment CTAs with one quiet reassurance microcopy line (`§38.1`, e.g., *"No credit card required · Cancel in 1 click"*).

### 2.4 Hero Media as Proof, Never Decoration
- Hero imagery, screenshots, or product visuals must **prove the claim made in the headline** (real UI, real garments, real hardware, real studio work).
- When the user supplies no images, automatically source HDR-grade real photography (`§37`, `>= 2400px` hero long edge) matching the archetype's crop and focal point.

### 2.5 Form-Led & Conversion Hero Rules
- **Exactly 3 objection bullets** beneath the CTA or form, ordered **most-common objection first** (e.g., setup time, contract lock-in, migration effort). Fewer than 3 misses key friction; more than 3 degrades scan speed.
- **Form field count aligns to lead-quality goal:** 1–2 fields (email/work email) for high-volume top-of-funnel capture; 3–5 fields only when sales qualification explicitly requires filtering. Wrap in `<form onSubmit>` with `>= 16px` inputs (`§42.2`), blur validation, and disabled submitting state (`§32`).
- **Conversion subtraction:** On conversion-focused heroes (SaaS, lead-gen, commerce), cut every decorative badge, floating card, secondary link, or animation that does not directly serve the single primary action.

### 2.6 Social Proof Placement (Honesty Gate)
- Place at most **one restrained proof line** near the CTA (e.g., client logo strip or single verified metric/rating) when real data exists.
- Place full testimonials, case studies, and detailed metrics **immediately underneath the hero (below the fold)** rather than crowding the hero frame.
- **Zero invented stats, fake star ratings, or fabricated customer counts** (`§38.7`, `§38.12`, Rule #0). If no real proof is supplied, omit the proof slot completely.

---

## 3. Layout Intent Split: Brand/Portfolio vs. SaaS/Lead/Commerce

Do not force one spatial grammar onto opposing business jobs:

| Intent Tier | Spatial Composition | Primary Reading Path |
|---|---|---|
| **Brand / Editorial / Portfolio** | May **spread** elements across the canvas (corner-anchored wordmark, edge-bleeding photography, character overlap per `references/hero-composition.md`, bottom metadata rail) to establish atmosphere and proportion. | Visual impact → brand recognition → quiet entry into work. |
| **SaaS / Lead-Gen / Commerce** | **Cluster** the conversion stack tightly (`headline → subhead → primary CTA / form → 3 objection bullets / proof line`) with clear visual anchoring beside or over clean negative space of the proof asset. | 3-question clarity → confidence → 1-second primary action. |

---

## 4. Performance, Motion, Sizing & Mobile Recomposition

### 4.1 LCP & Media Budgeting
- **Exactly one LCP hero asset** carries `loading="eager"` and `fetchpriority="high"` with explicit `width`, `height`, and `aspect-ratio` (zero CLS).
- Multi-asset archetypes (**Gallery Row**, **Orbit Hero**, **Bento Hero**, **Grid Commerce**) must **compress and defer (`loading="lazy"`, `decoding="async"`)** all secondary tiles/orbit nodes so they never compete with the LCP asset.

### 4.2 First-Frame Legibility & Reduced Motion (`§39.0`)
- Headline, subhead, primary CTA, and LCP hero media **must be legible in the first painted HTML frame** — animation enhances from a visible state and **never gates LCP paint or reading**.
- Every kinetic, zoom, orbit, or cursor-interactive hero must ship a clean, static `prefers-reduced-motion: reduce` presentation with zero layout loss.

### 4.3 Height & Sizing Derivation (Verified Platform Rule)
- **Important sourcing note:** Short-form reference reels do **not** provide production sizing specifications; never copy arbitrary pixel heights from visual references.
- Derive hero height and typography sizing strictly from this repo's verified tokens:
  - **Viewport height:** Use `min-height: 100svh` (default stability against mobile address-bar jitter per `references/mobile-navigation-and-fixes.md §2.1 P0.2`), reserving `100dvh` strictly for live-tracking app shells/modals; avoid fixed `height: 100vh` that clips CTAs on short viewports.
  - **Type scale:** Derive hero display sizes from [`references/typography-direction.md §3`](./typography-direction.md) fluid `clamp()` tokens so headlines command desktop space while fitting cleanly at `375px` with zero horizontal overflow (`overflow-x: clip`).
- **Mobile (`375px`) recomposition:** Stack split/interleaved columns cleanly, keep the headline + primary action visible above the fold where practical, collapse orbit/gallery grids cleanly, keep all interactive controls `>= 44×44px` (`>= 48px` on `pointer: coarse`), and preserve `>= 16px` form inputs.

---

## 5. Deduplication Cross-References

- **Zero Hero Repetition & Template-First:** `skill.md §1.0` & `§36.3` (ban default 3-image switcher; inspect real templates first).
- **Character-Overlap & Halftone Fallback Hero:** [`references/hero-composition.md`](./hero-composition.md) & `skill.md §35.5`.
- **11-Step Hero Unslop Sequence:** [`references/named-design-motion-rules.md §5`](./named-design-motion-rules.md).
- **Product-Variant Heroes (real SKU mutation):** [`references/commerce-craft-and-psychology.md §38.6`](./commerce-craft-and-psychology.md).
- **HDR Web Photography Default:** `skill.md §37` & [`references/content-preservation-and-assets.md §4`](./content-preservation-and-assets.md).
- **LCP & Motion Tiers:** [`references/premium-detail-layer-addendum.md §0`](./premium-detail-layer-addendum.md).
