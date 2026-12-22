# Prompt: Interaction Audit

Use this prompt to verify every visible interactive control against **Section 4** and **Section 17** of [`skill.md`](../skill.md).

```text
Follow frontend-craft-director/skill.md as a binding quality standard.

Task: Audit every visible interactive control across this application and verify
that it is real, accessible, responsive, and resilient—not a visual imitation.
[Specify: "Audit only" OR "Audit and fix all issues found."]

Checklist per control:
- Trigger and input method (mouse, touch, keyboard).
- Real state change or API/navigation action (no dead buttons or fake success).
- Immediate visual feedback (target under 100 ms locally; hover/press ~120–220 ms).
- Complete states where applicable: idle, hover, focus, active/pressed, loading,
  success, empty, validation error, network error, disabled (with reason when
  unclear).
- Duplicate-submit prevention on async actions.
- Keyboard navigation (Tab order, Enter/Space, Arrow keys where expected,
  Escape to close popovers/dialogs, focus return on close, no keyboard traps).
- Screen-reader semantics (native <button>/<a>, labels, aria-expanded,
  aria-pressed, live-region status/error announcements).
- Touch usability (no hover-only actions, comfortable tap targets).
- Reduced-motion behavior (prefers-reduced-motion respected without breaking
  state feedback).
- Undo, cancel, or recovery path for destructive or failed actions.

For any control matching one of the 20 patterns in Section 17, explicitly check
it against that pattern's requirements (e.g., swipe-to-delete has a keyboard
alternative; copy-link has clipboard fallback; send-message preserves unsent
text on recoverable failure; long-press menu has a visible menu button).

Report:
- Table of audited controls: Route | Control | Status | Issues | Fix/Action.
- Clearly note any backend-dependent flow that could not be verified live.
```
