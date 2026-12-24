# Example: Animated Undo

Working React/TypeScript implementation of Pattern 13 (`Animated Undo`) from [`references/interaction-patterns.md`](../../references/interaction-patterns.md).

## Capabilities
- Full `{ past, present, future }` history stack supporting Undo (`Ctrl+Z` / `Cmd+Z`) and Redo (`Ctrl+Shift+Z` / `Cmd+Shift+Z`).
- Skips keyboard shortcuts cleanly while typing inside `<input>`, `<textarea>`, or `[contenteditable]` so native browser text undo is never hijacked.
- Interruptible toast notification with `scaleX` countdown bar, live region announcements (`aria-live="polite"`), exact prior-index restoration animation, and full `prefers-reduced-motion` support.
- Proper timeout cleanup on unmount and monotonic action token preventing stale toast timers from clearing newly deleted items.
