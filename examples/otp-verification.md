# Example: OTP / Verification Screen

Use this brief with [`skill.md`](../skill.md) (especially **Section 16.3**, **Section 17**, and **Section 16.4**) when building a one-time-code verification experience inspired by the OTP visual reference.

---

## Copy-Paste Prompt

```text
Follow frontend-craft-director/skill.md as a binding quality standard.

Task: Build a production-ready, accessible OTP verification screen using the
supplied background photograph at [PATH_TO_BACKGROUND_PHOTO].

Visual direction (Section 16.3):
- Layout: Place a large, calm, light-colored rounded panel centered over a
  full-bleed photographic background. Keep the photograph visible around the
  panel edges so the screen retains context and depth.
- Hierarchy: Show a concise, prominent title ("Enter the code"), followed by a
  smaller delivery destination line (e.g., masked email or phone number).
- Code cells: Render individual, evenly sized cells with clear spacing, a subtle
  border, soft shadow tinted toward the surface/accent hue, and strong readable
  numerals.
- Accents & motion: Use subtle animated color/light accents derived from the
  source photograph's palette and corner treatments. Keep them calm and
  secondary to the code entry task. Do not turn the screen into a neon demo.
- Viewport resilience: Use svh-aware sizing and respect safe areas so short
  mobile viewports never clip vertically or scroll horizontally.

Real interactive behavior (not decorative boxes):
- Implement a real, accessible one-time-code input supporting:
  - Single-character entry with automatic focus progression.
  - Backspace navigation to the previous cell.
  - Full-code paste across all cells.
  - Arrow key navigation and full keyboard operation.
  - Mobile OTP autofill (autocomplete="one-time-code", inputMode="numeric").
- Implement all states:
  - Idle / empty
  - Focused (with visible design-system focus ring)
  - Filled
  - Verifying / loading (disable duplicate submissions)
  - Invalid (brief, restrained Error Shake from Section 17 Pattern 15 paired
    with clear error text—never shake continuously or rely on motion alone)
  - Expired (clear message and real resend action/cooldown state)
  - Success (clear Loading to Success transition from Section 17 Pattern 7)
- Accessibility:
  - Associate labels, instructions, and live-region error/status announcements
    for screen readers.
  - Respect prefers-reduced-motion with a fully usable no-animation path.
  - Keep contrast high in every state.

Verification:
- Test typing, pasting, backspace, arrow keys, invalid code, expired code,
  resend behavior, successful verification, narrow mobile, short-height mobile,
  and reduced motion.
- Do not fake backend verification: wire to the existing API or clearly label
  any local stub/demo handler.
```

---

## Key Rules Exercised

- Calm, light rounded panel over visible full-bleed photographic context.
- Evenly spaced accessible OTP cells with tinted soft shadows and legible numerals.
- Full input contract: paste, auto-advance, backspace, keyboard, mobile autofill.
- Complete state machine: idle, focus, filled, verifying, invalid, expired, success.
- Restrained palette-derived corner/light accents and reduced-motion path.
