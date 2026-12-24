# Validation Scenario: Interactive Product Interface (Sorting, Drag-and-Drop, Tabs & Undo)

Validates [`skill.md`](../skill.md) (**Sections 4, 17, 24, 25**) with [`references/interaction-patterns.md`](../references/interaction-patterns.md), [`references/motion-engineering.md`](../references/motion-engineering.md), [`examples/interaction-patterns/`](./interaction-patterns/), [`examples/drag-and-drop/`](./drag-and-drop/), and [`examples/animated-undo/`](./animated-undo/).

---

## Brief
- **Product & audience:** Release planning workspace for product engineers and design leads managing prioritized launch tasks.
- **Visual direction:** Minimal Red & Monochrome (`#FF350C`, `#0C0C0C`, `#FAFAFA`, `#909090` darkened to `#5E5E5E` for small body text on light surfaces) — calm precision, zero blue-purple gradients or glass cards.
- **Typography pairing:** `Inter` variable grotesk for UI labels/lists + `IBM Plex Mono` / `Geist Mono` with `tabular-nums slashed-zero` for IDs, priorities, and timestamps.
- **Selected interaction patterns (only what serves the workflow):**
  - `02. Tab Indicator`: Sliding `layoutId` pill across `Active Queue`, `Completed`, and `Archive` (`role="tablist"`, arrow-key focus).
  - `03. Number Counter`: Live open-task count using `tabular-nums` (never restarts from zero on `+1`/`-1`).
  - `04. Expanding Cards`: Used strictly on row detail inspection for notes/acceptance criteria.
  - `10. Animated Sorting`: `Manual`, `Title`, and `Priority` sort toggling with stable `id` keys.
  - `11. Drag and Drop`: Pointer handle drag (`touch-action: none` on handle only) + full keyboard reorder (`Space`, `ArrowUp`/`ArrowDown`, `Escape` cancel) + `aria-live="assertive"`.
  - `12. Interruptible Animations`: Rapid tab switching, toggling, and deleting never lock UI controls.
  - `13. Animated Undo`: `{ past, present, future }` stack, `Ctrl/Cmd+Z` (skipped inside text inputs), toast countdown bar via `scaleX`, exact index recovery highlight.
- **Cursor effects:** **Omitted** deliberately—native OS pointer precision wins inside dense productivity workflows.

## Validation Checklist
- [ ] Every visible button executes real state change; zero decorative controls.
- [ ] Clicking tabs, sorting, and dragging rapidly never locks up or drops state.
- [ ] Keyboard-only user can switch tabs, grab/reorder/cancel rows, open/close row details, and trigger Undo/Redo.
- [ ] Typing in a search/note `<input>` preserves native browser `Ctrl+Z` text undo.
- [ ] Mobile touch scrolling works smoothly outside the small drag handle.
- [ ] `prefers-reduced-motion`: instant clean swaps, intact live-region announcements and focus rings.
