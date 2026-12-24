# Installation

Frontend Craft Director is centered on one canonical Markdown file: [`skill.md`](../skill.md), accompanied by modular deep-dive implementation guides in [`references/`](../references/) (`section-transition-direction.md` and `cinematic-3d-art-direction.md`). No packages, compilers, or runtime plugins are required.

`skill.md` works standalone if you copy a single file, and copying/symlinking the `references/` directory alongside it gives coding agents direct access to full React/TypeScript, GSAP, Framer Motion, Three.js/R3F, and GLSL code patterns. To avoid maintaining diverging copies, keep **one** canonical checkout and either symlink it or reference it from your agent's instruction file.

---

## 1. Clone the repository

```bash
git clone https://github.com/gokulrajmisox/frontend-craft-director.git
```

For reproducible usage, you can also check out a tagged release:

```bash
cd frontend-craft-director
git checkout v1.2.0
```

---

## 2. Agent-specific setup

> **Honest compatibility note:** Agent skill directories and discovery behavior change across versions. Verify the path your installed version expects before relying on automatic loading. When in doubt, attach or reference `skill.md` explicitly in your prompt.

### Claude Code

**Project-level:**

```bash
mkdir -p .claude/skills/frontend-craft-director
cp /path/to/frontend-craft-director/skill.md .claude/skills/frontend-craft-director/SKILL.md
cp -r /path/to/frontend-craft-director/references .claude/skills/frontend-craft-director/references
```

**Global (user-level):**

```bash
mkdir -p ~/.claude/skills/frontend-craft-director
cp /path/to/frontend-craft-director/skill.md ~/.claude/skills/frontend-craft-director/SKILL.md
cp -r /path/to/frontend-craft-director/references ~/.claude/skills/frontend-craft-director/references
```

On macOS/Linux, you can symlink instead of copying so `git pull` updates it automatically:

```bash
ln -s /path/to/frontend-craft-director/skill.md ~/.claude/skills/frontend-craft-director/SKILL.md
ln -s /path/to/frontend-craft-director/references ~/.claude/skills/frontend-craft-director/references
```

### OpenAI Codex

Codex reads project instruction files such as `AGENTS.md`. Add a short pointer in your project's `AGENTS.md`:

```markdown
## Frontend Craft Standard

For any frontend design, redesign, UI implementation, motion, 3D, or audit task,
read and follow `./frontend-craft-director/skill.md` as a binding quality standard.
```

You can also place a copy in your project root (or a `docs/` folder) and reference that path explicitly in your prompt.

### OpenCode

Place `skill.md` in your project's configured instruction/skill location, or reference it directly inside your repository's instruction file:

```markdown
When working on frontend UI, styling, motion, accessibility, or QA,
read and apply `skill.md` from `frontend-craft-director`.
```

### Antigravity

Antigravity supports directory-based Markdown skills with YAML frontmatter (`name` and `description`), which [`skill.md`](../skill.md) already includes, plus progressive-disclosure `references/` files.

**Global (check your local Antigravity config root):**

```bash
mkdir -p ~/.gemini/config/skills/frontend-craft-director
cp /path/to/frontend-craft-director/skill.md ~/.gemini/config/skills/frontend-craft-director/SKILL.md
cp -r /path/to/frontend-craft-director/references ~/.gemini/config/skills/frontend-craft-director/references
```

**Windows (PowerShell):**

```powershell
New-Item -ItemType Directory -Force "$HOME\.gemini\config\skills\frontend-craft-director" | Out-Null
Copy-Item "C:\path\to\frontend-craft-director\skill.md" "$HOME\.gemini\config\skills\frontend-craft-director\SKILL.md" -Force
Copy-Item "C:\path\to\frontend-craft-director\references" "$HOME\.gemini\config\skills\frontend-craft-director\references" -Recurse -Force
```

### Kilo Code

Reference `skill.md` from your project rules or paste its path into your custom instructions for frontend tasks. Avoid pasting partial summaries—link to or load the full canonical file so the 20 interaction patterns, cinematic transition/3D modules, and checklists stay intact.

### Cursor

Create a lightweight rule file (for example `.cursor/rules/frontend-craft-director.mdc`) that instructs the agent to read the canonical file:

```markdown
---
description: Binding frontend engineering and creative direction standard
globs: ["**/*.tsx", "**/*.jsx", "**/*.css", "**/*.html", "**/*.vue", "**/*.svelte"]
---

Before building, redesigning, or auditing frontend code, read and follow
`docs/frontend-craft-director/skill.md` (or your configured path to `skill.md`).
```

### Other Markdown-based agents

Attach [`skill.md`](../skill.md) directly to the conversation or include it in your system/project instructions.

---

## 3. Manual installation (no git)

Download `skill.md` directly from the [GitHub repository](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/skill.md) and save it in your workspace or prompt library (optionally alongside `references/section-transition-direction.md` and `references/cinematic-3d-art-direction.md`).

---

## 4. Updating the skill

If you cloned the repository:

```bash
cd /path/to/frontend-craft-director
git pull origin main
```

If you copied the files instead of symlinking them, re-copy `skill.md` (and `references/` if used) to your target path and review [CHANGELOG.md](../CHANGELOG.md) for changes.

---

## 5. Verifying installation

Ask your agent:

```text
Confirm you can read frontend-craft-director/skill.md. List the 7-item priority
order from Section 20, confirm how many interaction patterns are in Section 17,
and name the two modules introduced in Sections 21 and 22.
```

Expected answer:
- 7 priority levels starting with *Correct functionality and data integrity* and ending with *Decorative polish*.
- 20 interaction patterns in Section 17.
- `section-transition-direction` (Section 21, 7 techniques) and `cinematic-3d-art-direction` (Section 22, 9 concepts).
