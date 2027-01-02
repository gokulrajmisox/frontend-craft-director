# Frontend Craft Director

[![Version](https://img.shields.io/badge/version-v1.14.0-111111?style=flat-square)](./CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111?style=flat-square)](./LICENSE)
[![Format: Markdown Skill](https://img.shields.io/badge/format-Markdown%20Skill-111111?style=flat-square)](./skill.md)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-111111?style=flat-square)](#project-structure)

**A production-grade frontend engineering and creative direction skill that teaches AI coding agents to build distinctive, cinematic, accessible, responsive, high-performance interfaces without generic AI-generated design patterns.**

**Core Rule Scope (`Section 1.0`):**
- **UI / Visual Style is flexible (Zero Hero Repetition):** Query and adopt genuinely fitting templates from all **275+ templates** in [`Gokulraj-templates`](https://github.com/gokulrajmisox/Gokulraj-templates) first (never recycle one 3-image switcher poster hero across every site); when templates are not enough for the concept, freely use other intentional visual styles.
- **Strict rules apply to UX only:** Visual hierarchy, 15 UX laws, mobile (`375px`) & desktop usability, mobile navigation & mobile-fix engineering (`Section 42`), hero archetype job fit & conversion copy clarity (`Section 43`), typography legibility & micro-typography craft (`Section 44`), accessible search & WAI-ARIA combobox contracts (`Section 45`), accessibility, reduced motion, zero CLS, content preservation, HDR real imagery default, and zero technical leakage.
- **Strictly use real components & motion craft:** Always adopt and theme real implementations from `Gokulraj-templates/components/` for desktop & mobile navigation (`navigation/`, `tab-bar/`, `mobile-nav/`), hero archetypes (`heroes/`), typography systems (`typography/`), search bars & command palettes (`search/`), footers (`footers/`), loaders (`loaders/`), buttons (`buttons/`), cards (`cards/`), page & section transitions (`page-transitions/`, `detail-layer/` + Sections 21 & 39), scroll-driven 3D, bounded 3D worlds & realistic 3D pipeline (`scroll-3d/`, `templates/3d-experiences/worlds/` + Sections 40 & 41), specimens (`specimens/`), performance & optimistic UI (`performance/`), ethical product psychology (`psychology/`), and animations/micro-interactions (`microinteractions/`, `cursors/`, `primitives/`, `showcase/`).

---

## Why this exists

Most AI coding agents default to the same recognizable frontend template:

- Repetitive card grids and rounded rectangles stacked abruptly with no scene continuity.
- Generic blue-purple gradients and heavy glassmorphism on every surface.
- Cheap-looking, blocky 3D primitives, floating shadows, and blown-out bloom with no connection to the product.
- Buttons, forms, and menus that look finished but lack real state or fail silently.
- Desktop layouts simply shrunk onto mobile viewports with horizontal overflow.
- Missing keyboard navigation, focus indicators, and reduced-motion support.
- Claims that work is "done" without verifying routes, controls, or builds.

**Frontend Craft Director** replaces vague prompting ("make it look premium") with concrete engineering and art-direction rules. It keeps a single self-contained canonical skill file ([`skill.md`](./skill.md)) paired with deep modular implementation guides in [`references/`](./references/) covering the **3-tier Rule Scope (Section 1.0)**, workflow, visual thesis, design tokens, 20 interaction contracts, 7 cinematic section transitions, 9 production 3D quality disciplines, a 7-step pre-implementation agent decision protocol, responsive behavior, website-wide hygiene, **strict component utilization & section-plan motion enforcement (Section 34)**, **AI image editing priority & tool selection (Section 35)**, **named design & motion rules (Section 36)**, **HDR web images by default (Section 37)**, **commerce UX, MorphNav, 7 footers, specimens, variant heroes, 20 anti-slop tells, 7 detail layers, performance rules, 16 loaders, 17 craft details & 20 ethical psychology patterns (Section 38)**, **Premium Detail Layer Addendum & Motion Tiers (Section 39)**, **Scroll-Driven 3D & 3D World Websites (Section 40)**, **Realistic 3D Rendering, Materials, Lighting, Geometry & Blender-to-Web Pipeline (Section 41)**, **Mobile Navigation Architecture & Mobile-Fix Checklist (Section 42)**, **Hero Pages Architecture, Archetype Taxonomy & Conversion Copy Stack (Section 43)**, **Typography System, Micro-Typography & Kinetic Type Guardrails (Section 44)**, **Search Bars, Command Palettes & WAI-ARIA Combobox Rules (Section 45)**, and a strict priority hierarchy when requirements conflict.

---

## What's included

### Creative & Art Direction
- Visual thesis definition and 7-step pre-implementation agent decision protocol before writing UI code.
- Product-specific palettes derived from brand meaning or photography (no template leakage).
- Deliberate typography hierarchy, scale, tabular/slashed-zero numerals, and optical quote alignment.
- Photography-led hero composition with foreground masking and tonal halftone texture.

### Cinematic Motion & Section Transitions (`section-transition-direction`)
- **7 section transition techniques** ([`references/section-transition-direction.md`](./references/section-transition-direction.md)): Animated Edges, Fullscreen Takeover, Seamless Blend, Typography Zoom, Expanding Panel, Push-back Effect, and Shared Elements.
- **9 binding motion direction rules:** scroll-linked preference, interruptibility/reversibility, relationship storytelling, calibrated easing/stagger, full keyboard/touch/mouse support, `prefers-reduced-motion`, zero scroll hijacking, zero CLS/overflow, and mobile smoothness.
- Practical React/TypeScript, GSAP `ScrollTrigger`/`Flip`, Framer Motion `layoutId`, SVG mask, and GLSL patterns.

### Production 3D Art Direction (`cinematic-3d-art-direction`)
- **9 production 3D technical concepts** ([`references/cinematic-3d-art-direction.md`](./references/cinematic-3d-art-direction.md)): Low-poly vs High-quality Geometry, Bevel + Subdivision, Procedural Modeling, PBR Materials + Studio IBL, Glass Transmission, Emissive Lighting, Soft/Contact Shadows, GPU Particle Systems, and Depth of Field + Selective Bloom + ACESFilmic Color Grading.
- Material-derived 3D discipline (no random floating geometry) and strict bad-vs-good visual quality gates.

### Engineering & Interaction Quality
- Five-phase execution workflow: inspect → define → foundation → vertical slices → verify.
- **20 reusable interaction patterns** with an implementation contract covering triggers, state, feedback, keyboard, touch, screen readers, reduced motion, and recovery.
- OTP / verification screen reference specification with real accessible input, paste, autofill, and state transitions.
- Semantic HTML, explicit TypeScript typing, token-based styling, and dependency restraint.

### Responsive, Accessible & Performant
- Mobile-first recomposition rather than desktop shrinkage, including `svh`-aware layouts and safe areas.
- Keyboard navigation, visible focus rings, ARIA semantics, contrast, and `prefers-reduced-motion` support.
- GPU-tiered performance budgets, lazy-loaded 3D scenes, adaptive rendering quality, KTX2/Draco compression, instanced rendering, bounded particles, tier-gated postprocessing, GPU resource disposal, and mobile/static WebGL fallbacks.

### Verification & QA
- Pre-delivery checklists for visual craft, interaction behavior, reversible section transitions, 3D quality/cleanup, responsiveness, accessibility, and engineering health.
- Website-wide hygiene audit covering broken links, metadata, favicons, custom 404s, contact links, and console/build errors.
- Final design-system consistency pass and honest completion reporting format.

---

## Installation

### Clone the repository

```bash
git clone https://github.com/gokulrajmisox/frontend-craft-director.git
```

### Use in a project (recommended)

Copy the canonical `skill.md` (and optional `references/` directory for full implementation patterns) into your repository or reference it directly from your agent's instruction file:

```bash
# Example: place under a local agent skills directory
mkdir -p .agent/skills/frontend-craft-director
cp frontend-craft-director/skill.md .agent/skills/frontend-craft-director/SKILL.md
cp -r frontend-craft-director/references .agent/skills/frontend-craft-director/references
```

Or copy `skill.md` directly to your project root as a standalone reference file:

```bash
cp frontend-craft-director/skill.md ./FRONTEND_CRAFT_DIRECTOR.md
```

See [docs/installation.md](./docs/installation.md) for agent-specific global and project-level setup instructions (Claude Code, OpenAI Codex, OpenCode, Antigravity, Kilo Code, Cursor, and other Markdown-based agents).

---

## Quick start

After installing or attaching [`skill.md`](./skill.md), give your coding agent a concrete task:

```text
Follow the frontend-craft-director skill.md as a binding quality standard.

Inspect this repository first. Do not change the stack or break existing routes.
Write a short creative direction thesis, section relationship plan, 3D value
decision, and performance budget before editing.

Then redesign the primary workflow with:
- A product-specific palette and typography scale using design tokens
- Intentional, reversible section transitions only where narrative continuity benefits
- Complete loading, empty, error, disabled, and success states for every control
- Intentional mobile recomposition with zero horizontal overflow
- Accessible keyboard navigation, visible focus rings, and reduced-motion support

Verify the rendered app, run available typecheck/lint/build commands, and report
exact results along with any remaining limitations.
```

More ready-to-use workflows are in [`prompts/`](./prompts/), deep implementation guides are in [`references/`](./references/), and concrete validated scenario briefs are in [`examples/`](./examples/).

---

## Supported agents

Frontend Craft Director is a plain Markdown skill with **zero build dependencies**. It works with coding agents that can read Markdown skill files, project instructions, or attached prompt context. Compatibility is **manual/file-based** unless your agent has its own skill discovery format—do not expect automatic global discovery without placing or referencing the file in the location your tool expects.

| Agent | Recommended setup | Notes |
| --- | --- | --- |
| **Claude Code** | Copy or symlink `skill.md` (and `references/`) into `.claude/skills/frontend-craft-director/` (project) or `~/.claude/skills/frontend-craft-director/` (global) | Supports `SKILL.md` with YAML frontmatter and `references/` |
| **OpenAI Codex** | Reference from `AGENTS.md` or attach `skill.md` in project context | Works well with the included Master Prompt |
| **OpenCode** | Place in your configured instruction/skill path or reference via project rules | Markdown instruction compatible |
| **Antigravity** | Place in your skills directory as `frontend-craft-director/SKILL.md` alongside `references/` | Supports YAML frontmatter (`name`, `description`) and progressive references |
| **Kilo Code** | Reference `skill.md` in project rules / custom instructions | Markdown instruction compatible |
| **Cursor** | Add a `.cursor/rules/` rule pointing to or containing the relevant sections | Keep a single canonical `skill.md` to avoid drift |
| **Other agents** | Attach `skill.md` or include it in the system/project prompt | Plain Markdown with no proprietary runtime |

For exact paths and update workflows, see [docs/installation.md](./docs/installation.md).

---

## Design philosophy

1. **Product before decoration:** Every screen starts with the real user, primary job, and concrete domain objects—not abstract gradients or filler metrics.
2. **Connected scenes, not stacked blocks:** Section transitions communicate narrative and functional relationships—scroll-linked, interruptible, reversible, and restrained.
3. **Photography-led composition:** Real imagery drives scale, palette, foreground masking, and subtle tonal halftone texture rather than sitting beside generic hero copy.
4. **Production-grade, material-derived 3D:** Depth grows from real products, architecture, or visual material with calibrated geometry, bevels, PBR materials, soft shadows, and filmic grading—never generic floating primitives—with mobile/static fallbacks.
5. **Real functionality:** Every visible control works end-to-end with verified state handling, keyboard support, and truthful feedback.

When requirements conflict, [`skill.md`](./skill.md) enforces a strict priority order:

1. Correct functionality and data integrity
2. Accessibility and user control
3. Content clarity and task completion
4. Responsive reliability
5. Performance and stability
6. Visual identity and art direction
7. Decorative polish

---

## Project structure

```text
frontend-craft-director/
├── skill.md                                  # Canonical, complete AI skill (single source of truth)
├── README.md                                 # Product overview and quick start
├── LICENSE                                   # MIT License
├── CHANGELOG.md                              # Release history
├── CONTRIBUTING.md                           # How to propose improvements safely
├── CODE_OF_CONDUCT.md                        # Community standards
├── SECURITY.md                               # Security reporting guidance
├── .gitignore                                # Standard ignore rules
├── references/                               # Deep-dive modular engineering & art-direction guides
│   ├── section-transition-direction.md       # 7 cinematic section transitions, code patterns & rules
│   ├── cinematic-3d-art-direction.md         # 9 production 3D concepts, PBR/GLSL patterns & GPU budgets
│   ├── keyword-to-cinematic-3d.md            # Keyword -> cove (15) & race car (12) + 15-agent architecture
│   ├── typography-direction.md               # Editorial/grotesk/mono pairings, clamp() scale & kinetic type
│   ├── color-art-direction.md                # 5 palette systems, oklch photo extraction & WCAG rules
│   ├── hero-composition.md                   # Massive typography behind main character (3-layer stack)
│   ├── motion-engineering.md                 # Spring/easing tokens, interruptibility & compositor rules
│   ├── interaction-patterns.md               # 13 motion-engineered interaction patterns + code
│   ├── cursor-effects.md                     # 36 Ways to Move a Cursor (all 38 effects + shared engine)
│   ├── content-preservation-and-assets.md    # Rule #0 content preservation, UI Arsenal, 3D Vault & image fallback
│   ├── 3d-web-experience-director.md         # Scroll storytelling, camera splines, Reddit research & quality tiers
│   ├── selective-asset-adoption.md           # Zero-bloat supermarket model, on-demand GLBs & dependency isolation
│   ├── named-design-motion-rules.md          # Section 36: named hierarchy, Hero Unslop, 21 motion rules & 10 micro-interactions
│   ├── mobile-navigation-and-fixes.md        # Section 42: mobile navigation decision rules & P0/P1/P2 mobile-fix checklist
│   ├── hero-pages-rules.md                   # Section 43: 18 hero archetypes, copy stack, objection bullets & LCP/sizing rules
│   ├── typography-system-rules.md            # Section 44: single-family default, scale ladder, contrast pairing & micro-typography
│   └── search-bars-rules.md                  # Section 45: search bar patterns, command palette anatomy & WAI-ARIA combobox rules
├── examples/                                 # Working implementations, scenario briefs & blueprints
│   ├── kinetic-typography/                   # Working kinetic typography React/TS/CSS module
│   ├── hero-character-overlap/               # Working 3-layer character-overlap hero module
│   ├── interaction-patterns/                 # Working 13-pattern interaction workbench
│   ├── cursor-specimen/                      # Working single-engine specimen (all 38 cursor effects)
│   ├── animated-undo/                        # Working undo/redo history + shortcut toast module
│   ├── drag-and-drop/                        # Working pointer + keyboard drag-and-drop board
│   ├── editorial-hero-portfolio-scenario.md  # Validated scenario: character-overlap editorial portfolio
│   ├── interactive-product-workspace-scenario.md # Validated scenario: tabs, sort, DnD & undo
│   ├── experimental-cursor-landing-scenario.md   # Validated scenario: cursor-effect specimen landing
│   ├── photography-led-hero.md
│   ├── otp-verification.md
│   ├── cinematic-portfolio.md
│   ├── developer-tool-ui.md
│   ├── interaction-patterns.md
│   ├── photography-portfolio-transitions.md  # Validated scenario: photography portfolio transitions
│   ├── product-shared-element-takeover.md    # Validated scenario: shared elements & takeover
│   └── immersive-3d-cinematic-scene.md       # Validated scenario: PBR, lighting, particles & postFX
├── prompts/                                  # Copy-paste agent task prompts
│   ├── full-frontend-redesign.md
│   ├── cinematic-direction.md                # Dedicated cinematic transitions & 3D art-direction prompt
│   ├── frontend-audit.md
│   ├── interaction-audit.md
│   ├── mobile-optimization.md
│   └── performance-audit.md
└── docs/                                     # Installation, usage, customization, principles
    ├── installation.md
    ├── usage.md
    ├── customization.md
    └── design-principles.md
```

No package manager, bundler, or runtime dependencies are required.

---

## Updating

Because [`skill.md`](./skill.md) is the single source of truth (with optional deep guides in [`references/`](./references/)), pull the latest release and re-copy or update your symlinks:

```bash
cd frontend-craft-director
git pull origin main
```

---

## Contributing

Contributions are welcome for clarity improvements, new real-world example briefs, agent installation updates, and audit prompts. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) before opening a pull request.

---

## License

Released under the [MIT License](./LICENSE).
