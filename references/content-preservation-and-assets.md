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

## 4. 5-Tier Intelligent Website Image Fallback Engine

When an existing image slot is missing or broken, apply this strict priority order:

1. Existing image from the user's website.
2. Existing image from the user's repository / assets folder.
3. Relevant image from user-supplied resources.
4. Context-aware search via official approved APIs (Openverse, Wikimedia Commons, Unsplash with hotlinking + attribution + download tracking, Pexels, Pixabay). Never scrape or bypass access controls; never search generic filler phrases like `"beautiful background"`.
5. Neutral SVG placeholder only when no suitable licensed image is available.

Always record source URL, creator, license, attribution requirements, alt text, section, and search query. Never claim an externally sourced image belongs to Gokulraj Templates.
