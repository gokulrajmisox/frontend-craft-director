# Reference Module: `content-preservation-and-assets`

**Canonical skill:** [`../skill.md`](../skill.md) (Section 29)
**Companion ecosystem repository:** [Gokulraj-templates](https://github.com/gokulrajmisox/Gokulraj-templates)

---

## 1. Highest-Priority Rule: Content Preservation + Template Transformation

**Change the design, not the business.**

Whenever an agent redesigns an existing website, URL, or repository:

1. Extract every real piece of content first (brand name, logo, headlines, descriptions, about copy, products/services, pricing, genuine testimonials, team members, portfolio projects, contact info, navigation destinations, and original images/videos/assets).
2. Produce an explicit slot-to-content mapping before touching template code.
3. Preserve original assets and map them by purpose (`hero → hero`, `team → team`, `product → product`, `portfolio → portfolio`).
4. Never invent fake company details, testimonials, statistics, team members, or Lorem Ipsum filler.
5. Never remove essential website sections or break existing user journeys simply to fit a template.

Reuse priority order:
1. Existing Gokulraj template (`registry/templates-index.json`)
2. Existing reusable UI Arsenal component (`components/catalog.json`)
3. Verified open-source component from approved discovery sources
4. Custom implementation only when necessary

---

## 2. Interactive UI Component Arsenal & 10 Discovery Sources

Before writing new buttons, cursors, cards, or micro-interactions from scratch, inspect the existing arsenal and compare against verified sources:

| Source | Focus | License Check Required |
|---|---|---|
| [React Bits](https://reactbits.dev/) | Cursors, text animations, magnetic/card effects | **MIT + Commons Clause v1.0** (app use only; do not redistribute standalone bundles) |
| [Craftwork](https://craftwork.design/) | Animated React components & prompts | Verify per item |
| [unstill](https://unstill.dev/) | Customizable motion components | Verify per item |
| [21st.dev](https://21st.dev/) | Community buttons, nav, AI interfaces | Verify per component |
| [shadcn/ui](https://ui.shadcn.com/) | Accessible primitives, forms, dialogs | MIT |
| [Untitled UI](https://www.untitledui.com/) | React + Figma systems, pricing, profiles | Mixed (MIT starter vs Commercial Pro) |
| [ReUI](https://reui.io/) | Data grids, filters, dashboards | Verify per component |
| [Intent UI](https://intentui.com/) | React Aria forms, menus, overlays | MIT (verify upstream) |
| [Kibo UI](https://www.kibo-ui.com/) | Kanban, calendars, rich-text editors | MIT (verify upstream) |
| [Animate UI](https://animate-ui.com/) | Animated switches, tabs, dialogs | **MIT + Commons Clause** (app use only; do not redistribute standalone bundles) |

Never blindly install every library — pick the smallest useful dependency set and adapt typography, colors, textures, and motion to match the real business.

---

## 3. 3,007+ Verified GLB/GLTF 3D Asset Vault

Before creating procedural or custom 3D models, search the lightweight catalog inside `Gokulraj-templates/assets/3d/catalog/`:

```bash
node scripts/search-registry.mjs --vault --category automotive --license CC0-1.0 --limit 10
node scripts/search-registry.mjs --vault --animated --limit 10
```

- Covers **29/29 canonical categories** (architecture, buildings, furniture, interior-design, nature, trees-and-plants, animals, characters, robots, vehicles, automotive, electronics, industrial, technology, food, products, sci-fi, space, fantasy, medieval, weapons-and-props, abstract-geometry, sculptures, environments, gaming, animated-objects, educational, medical, engineering).
- Sources verified with per-model licensing: Poly Haven (CC0-1.0), KhronosGroup/glTF-Sample-Assets (per-model README `## Legal`), ToxSam Open Source 3D Assets (CC0-1.0), Mint Free 3D Models (CC0-1.0), and local Git LFS snapshots.
- **Intelligent selection:** Insert 3D ONLY where the industry and content benefit genuinely (never random floating shapes).
- **Performance rule:** Never mount multiple idle WebGL contexts. Use lazy IntersectionObserver loading (`SmartModel`) and thumbnail grids (`AssetVaultBrowser`) with at most ONE active R3F canvas.

---

## 4. Image Source Rule — HDR Web Images by Default

**Default behavior:**
- **User images given** → use the user's images first. Never replace them with stock or web images.
- **User images NOT given** → automatically source high-quality HDR-style real web photography and complete the design **without asking**. Never leave empty placeholders, grey boxes, broken image slots, or generic AI-looking visuals.

### Priority Order

1. **User's existing website images** (always preserved first).
2. **Existing repository / local asset files**.
3. **User-supplied resources** (attached files, Drive, design exports).
4. **License-safe HDR web photography** via official APIs/press sources (Unsplash, Pexels, Pixabay, Wikimedia Commons, Openverse, or official brand/press assets when permitted). **Never hotlink random Google Images results**, scrape sites, or bypass access controls.
5. **Photorealistic generated image** when no suitable HDR web photo exists for a very specific subject — matching the template's crop, lighting, and art direction instead of settling for a weak stock photo.
6. **Neutral inline SVG placeholder** strictly as a last-resort runtime load-error safety net (never as an intentional empty design slot).

### Mandatory Image Quality & Integration Requirements

- **Real photography first:** Avoid obvious AI-generated stock look. Choose sharp detail, rich dynamic range, strong light/shadow depth, and cinematic color.
- **Hero minimum resolution:** **`2400px` on the long edge** where available.
- **Preserve template layout:** Match the template's original image role, crop, `aspect-ratio`, focal point, and layout position. Changing the image must never alter the template layout.
- **Subject & headline space:** Product, food, travel, fashion, architecture, automotive, nature, and lifestyle sites must clearly depict the real subject category (no random abstract filler). Leave negative space for headlines where text sits over media.
- **Color reuse:** Extract accents, overlays, gradients, and section backgrounds directly from the selected photograph (`color-art-direction.md`).
- **Full-bleed heroes:** Use full-bleed hero imagery whenever the template supports it.
- **Delivery & accessibility:** Serve responsive sizes (`srcset`/`sizes`), WebP/AVIF where supported, `loading="lazy"` below the fold, priority loading (`loading="eager"`, `fetchpriority="high"`) for hero media, explicit `width`/`height` or `aspect-ratio` (zero CLS), and meaningful `alt` text.
- **Attribution & verification:** Record source URL, creator, license, attribution text, alt text, section, and search query in project documentation. **Verify every image URL loads** before finishing and replace broken, low-resolution, watermarked, or off-topic images. Never claim an externally sourced image belongs to Gokulraj Templates.
