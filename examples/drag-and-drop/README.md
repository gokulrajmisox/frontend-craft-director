# Example: Drag and Drop With Keyboard Reordering & Animated Sorting

Working React/TypeScript implementation of Patterns 10 (`Animated Sorting`) and 11 (`Drag and Drop`) from [`references/interaction-patterns.md`](../../references/interaction-patterns.md).

## Capabilities
- Pointer drag-and-drop via explicit grab handle (`touch-action: none` strictly on the handle so page scrolling remains natural on mobile!).
- Complete keyboard reordering parity: focus a handle → `Space`/`Enter` to grab → `ArrowUp`/`ArrowDown` to move → `Space`/`Enter` to drop → `Escape` to cancel back to original order.
- Smooth transform-only sibling reflow via Framer Motion `Reorder` / `layout` springs.
- Live-region screen-reader announcements (`aria-live="assertive"`).
- Animated sort buttons (`Manual`, `Title`, `Priority`) without remounting rows.
