# Frontend Craft Director

[![Version](https://img.shields.io/badge/version-v1.0.0-111111?style=flat-square)](./CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111?style=flat-square)](./LICENSE)
[![Format: Markdown Skill](https://img.shields.io/badge/format-Markdown%20Skill-111111?style=flat-square)](./skill.md)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-111111?style=flat-square)](#project-structure)

**A production-grade frontend engineering and creative direction skill that teaches AI coding agents to build distinctive, accessible, responsive, high-performance interfaces without generic AI-generated design patterns.**

Frontend Craft Director gives coding agents an explicit standard for creative direction, product-first UI engineering, photography-led composition, purposeful 3D/parallax, motion systems, interaction completeness, responsive recomposition, accessibility, performance, and real QA.

---

## Why this exists

Most AI coding agents default to the same recognizable frontend template:

- Repetitive card grids and rounded rectangles for every section.
- Generic blue-purple gradients and heavy glassmorphism on every surface.
- Decorative 3D objects, blobs, and glows with no connection to the product.
- Buttons, forms, and menus that look finished but lack real state or fail silently.
- Desktop layouts simply shrunk onto mobile viewports with horizontal overflow.
- Missing keyboard navigation, focus indicators, and reduced-motion support.
- Claims that work is "done" without verifying routes, controls, or builds.

**Frontend Craft Director** replaces vague prompting ("make it look premium") with concrete engineering and art-direction rules. It keeps a single canonical skill file ([`skill.md`](./skill.md)) covering workflow, visual thesis, design tokens, 20 interaction contracts, responsive behavior, website-wide hygiene, and a strict priority hierarchy when requirements conflict.

---

## What's included

### Creative & Art Direction
- Visual thesis definition before writing UI code.
- Product-specific palettes derived from brand meaning or photography (no template leakage).
- Deliberate typography hierarchy, scale, tabular/slashed-zero numerals, and optical quote alignment.
- Photography-led hero composition with foreground masking and tonal halftone texture.
- Material-derived 3D and depth rules (no random floating geometry).

### Engineering & Interaction Quality
- Five-phase execution workflow: inspect → define → foundation → vertical slices → verify.
- **20 reusable interaction patterns** with an implementation contract covering triggers, state, feedback, keyboard, touch, screen readers, reduced motion, and recovery.
- OTP / verification screen reference specification with real accessible input, paste, autofill, and state transitions.
- Semantic HTML, explicit TypeScript typing, token-based styling, and dependency restraint.

### Responsive, Accessible & Performant
- Mobile-first recomposition rather than desktop shrinkage, including `svh`-aware layouts and safe areas.
- Keyboard navigation, visible focus rings, ARIA semantics, contrast, and `prefers-reduced-motion` support.
- Performance budgets, lazy-loaded scenes, capped pixel ratio, GPU resource disposal, and WebGL static fallbacks.

### Verification & QA
- Pre-delivery checklists for visual craft, interaction behavior, responsiveness, accessibility, and engineering health.
- Website-wide hygiene audit covering broken links, metadata, favicons, custom 404s, contact links, and console/build errors.
- Final design-system consistency pass and honest completion reporting format.

---

## Installation

### Clone the repository

```bash
git clone https://github.com/gokulrajmisox/frontend-craft-director.git
```

### Use in a project (recommended)

Copy the single canonical `skill.md` into your repository or reference it directly from your agent's instruction file:

```bash
# Example: place under a local agent skills directory
mkdir -p .agent/skills/frontend-craft-director
cp frontend-craft-director/skill.md .agent/skills/frontend-craft-director/SKILL.md
```

Or copy it directly to your project root as a reference file:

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
Write a short creative direction thesis and implementation plan before editing.

Then redesign the primary workflow with:
- A product-specific palette and typography scale using design tokens
- Complete loading, empty, error, disabled, and success states for every control
- Intentional mobile recomposition with zero horizontal overflow
- Accessible keyboard navigation, visible focus rings, and reduced-motion support

Verify the rendered app, run available typecheck/lint/build commands, and report
exact results along with any remaining limitations.
```

More ready-to-use workflows are in [`prompts/`](./prompts/) and concrete scenario briefs are in [`examples/`](./examples/).

---

## Supported agents

Frontend Craft Director is a plain Markdown skill with **zero build dependencies**. It works with coding agents that can read Markdown skill files, project instructions, or attached prompt context. Compatibility is **manual/file-based** unless your agent has its own skill discovery format—do not expect automatic global discovery without placing or referencing the file in the location your tool expects.

| Agent | Recommended setup | Notes |
| --- | --- | --- |
| **Claude Code** | Copy or symlink `skill.md` into `.claude/skills/frontend-craft-director/SKILL.md` (project) or `~/.claude/skills/frontend-craft-director/SKILL.md` (global) | Supports `SKILL.md` with YAML frontmatter |
| **OpenAI Codex** | Reference from `AGENTS.md` or attach `skill.md` in project context | Works well with the included Master Prompt |
| **OpenCode** | Place in your configured instruction/skill path or reference via project rules | Markdown instruction compatible |
| **Antigravity** | Place in your skills directory as `frontend-craft-director/SKILL.md` | Supports YAML frontmatter (`name`, `description`) |
| **Kilo Code** | Reference `skill.md` in project rules / custom instructions | Markdown instruction compatible |
| **Cursor** | Add a `.cursor/rules/` rule pointing to or containing the relevant sections | Keep a single canonical `skill.md` to avoid drift |
| **Other agents** | Attach `skill.md` or include it in the system/project prompt | Plain Markdown with no proprietary runtime |

For exact paths and update workflows, see [docs/installation.md](./docs/installation.md).

---

## Design philosophy

1. **Product before decoration:** Every screen starts with the real user, primary job, and concrete domain objects—not abstract gradients or filler metrics.
2. **Purposeful motion:** Motion explains state changes, hierarchy, and spatial relationships. It is interruptible, respects `prefers-reduced-motion`, and never blocks task completion.
3. **Photography-led composition:** Real imagery drives scale, palette, foreground masking, and subtle tonal halftone texture rather than sitting beside generic hero copy.
4. **Texture-derived 3D:** Depth grows from the actual photo, typography, surface, or environment—never from random floating geometry—with static fallbacks when WebGL is unavailable.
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
├── skill.md                    # Canonical, complete AI skill (single source of truth)
├── README.md                   # Product overview and quick start
├── LICENSE                     # MIT License
├── CHANGELOG.md                # Release history (starting at v1.0.0)
├── CONTRIBUTING.md             # How to propose improvements safely
├── CODE_OF_CONDUCT.md          # Community standards
├── SECURITY.md                 # Security reporting guidance
├── .gitignore                  # Standard ignore rules
├── examples/                   # Actionable scenario briefs
│   ├── photography-led-hero.md
│   ├── otp-verification.md
│   ├── cinematic-portfolio.md
│   ├── developer-tool-ui.md
│   └── interaction-patterns.md
├── prompts/                    # Copy-paste agent task prompts
│   ├── full-frontend-redesign.md
│   ├── frontend-audit.md
│   ├── interaction-audit.md
│   ├── mobile-optimization.md
│   └── performance-audit.md
└── docs/                       # Installation, usage, customization, principles
    ├── installation.md
    ├── usage.md
    ├── customization.md
    └── design-principles.md
```

No package manager, bundler, or runtime dependencies are required.

---

## Updating

Because [`skill.md`](./skill.md) is the single source of truth, pull the latest release and re-copy or update your symlink:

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
