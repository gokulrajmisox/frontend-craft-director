# Installation

Frontend Craft Director is distributed as a single canonical Markdown file: [`skill.md`](../skill.md). No packages, compilers, or runtime plugins are required.

To avoid maintaining diverging copies, keep **one** canonical checkout or copy of `skill.md` and either symlink it or reference it from your agent's instruction file.

---

## 1. Clone the repository

```bash
git clone https://github.com/gokulrajmisox/frontend-craft-director.git
```

For reproducible usage, you can also check out a tagged release:

```bash
cd frontend-craft-director
git checkout v1.0.0
```

---

## 2. Agent-specific setup

> **Honest compatibility note:** Agent skill directories and discovery behavior change across versions. Verify the path your installed version expects before relying on automatic loading. When in doubt, attach or reference `skill.md` explicitly in your prompt.

### Claude Code

**Project-level:**

```bash
mkdir -p .claude/skills/frontend-craft-director
cp /path/to/frontend-craft-director/skill.md .claude/skills/frontend-craft-director/SKILL.md
```

**Global (user-level):**

```bash
mkdir -p ~/.claude/skills/frontend-craft-director
cp /path/to/frontend-craft-director/skill.md ~/.claude/skills/frontend-craft-director/SKILL.md
```

On macOS/Linux, you can symlink instead of copying so `git pull` updates it automatically:

```bash
ln -s /path/to/frontend-craft-director/skill.md ~/.claude/skills/frontend-craft-director/SKILL.md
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

Antigravity supports directory-based Markdown skills with YAML frontmatter (`name` and `description`), which [`skill.md`](../skill.md) already includes.

**Global (check your local Antigravity config root):**

```bash
mkdir -p ~/.gemini/config/skills/frontend-craft-director
cp /path/to/frontend-craft-director/skill.md ~/.gemini/config/skills/frontend-craft-director/SKILL.md
```

**Windows (PowerShell):**

```powershell
New-Item -ItemType Directory -Force "$HOME\.gemini\config\skills\frontend-craft-director" | Out-Null
Copy-Item "C:\path\to\frontend-craft-director\skill.md" "$HOME\.gemini\config\skills\frontend-craft-director\SKILL.md" -Force
```

### Kilo Code

Reference `skill.md` from your project rules or paste its path into your custom instructions for frontend tasks. Avoid pasting partial summaries—link to or load the full canonical file so the 20 interaction patterns and checklists stay intact.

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

Download `skill.md` directly from the [GitHub repository](https://github.com/gokulrajmisox/frontend-craft-director/blob/main/skill.md) and save it in your workspace or prompt library.

---

## 4. Updating the skill

If you cloned the repository:

```bash
cd /path/to/frontend-craft-director
git pull origin main
```

If you copied the file instead of symlinking it, re-copy `skill.md` to your target path and review [CHANGELOG.md](../CHANGELOG.md) for changes.

---

## 5. Verifying installation

Ask your agent:

```text
Confirm you can read frontend-craft-director/skill.md. List the 7-item priority
order from Section 20 and confirm how many interaction patterns are in Section 17.
```

Expected answer:
- 7 priority levels starting with *Correct functionality and data integrity* and ending with *Decorative polish*.
- 20 interaction patterns in Section 17.
