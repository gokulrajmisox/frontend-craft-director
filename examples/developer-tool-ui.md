# Example: Premium Developer-Tool UI

Use this brief with [`skill.md`](../skill.md) (especially **Section 1.1**, **Section 1.2**, **Section 3**, **Section 12**, and **Section 16.4**) when building or refining a developer tool, CLI companion, IDE panel, or agent workspace.

---

## Copy-Paste Prompt

```text
Follow frontend-craft-director/skill.md as a binding quality standard.

Task: Build or redesign the developer-tool interface in this repository.

Product-first reconnaissance:
- Inspect the repo, API contracts, existing workflows, and state management.
- Identify real domain objects: files, sessions, runs, diffs, logs, approvals,
  errors, and configuration. Do not invent fake metrics or decorative charts.
- Write a compact visual thesis (for example: "A calm, high-contrast editorial
  instrument panel for engineers reviewing automated runs").

Information architecture & layout:
- Prioritize workspace clarity, predictability, and task speed.
- Keep navigation, search, session context, and primary actions consistent.
- Put code, diffs, and detailed artifacts in dedicated workspace panes rather
  than flooding conversational or summary views.
- Use progressive disclosure so users do not see every setting, metric, or
  panel simultaneously.
- Use fewer visible borders and alignment lines—let spacing, surface shifts,
  and typography define hierarchy.
- Keep buttons on one line where labels reasonably fit; never clip text.

Typography & color:
- Choose a restrained palette with semantic tokens (background, surface,
  elevated surface, text, muted text, border, primary action, success, warning,
  danger, focus). Do not default to blue-purple gradients or glass cards.
- Use a legible technical monospace face for code, IDs, hashes, and timestamps.
  Enable slashed-zero numerals where supported and useful (not in prose).
- Use tabular numerals for aligned metrics and durations.
- Preserve visible, design-system focus rings on every interactive control.

Interaction & keyboard support:
- Support keyboard navigation and discoverable shortcuts for frequent actions.
- Make execution progress, file changes, approvals, and failures explicit.
- Provide real loading, empty, error, disabled, and success states.
- Preserve user input during recoverable failures.
- Use clear, action-specific labels ("Review changes", "Approve run",
  "Copy command", "Export JSON").

Verification:
- Verify every visible control works and never simulates fake success.
- Test keyboard-only workflow, narrow viewport usability, reduced motion,
  console errors, typecheck, lint, and production build.
```

---

## Key Rules Exercised

- Real domain objects (sessions, diffs, runs, approvals) instead of fake dashboards.
- Clear pane separation and progressive disclosure.
- Slashed-zero and tabular numerals where technically helpful.
- Keyboard-first UX, visible focus rings, and restrained palette.
- Truthful async states with no simulated success.
