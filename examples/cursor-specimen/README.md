# Example: Cursor Effect Specimen (All 38 Effects, One Shared Engine)

Working React/TypeScript implementation of [`references/cursor-effects.md`](../../references/cursor-effects.md):

> **36 Ways to Move a Cursor — CURSOR EFFECT SPECIMEN — ONE POINTER. 36 EFFECTS.** *(Preserves all 38 named effects.)*

## Architecture
- `cursorTypes.ts` — Shared pointer telemetry state, ring buffer types, and uniform `CursorEffectSpec` contract.
- `effects.ts` — Complete catalogue of **all 38 independent effect modules** across Trail (1–15), Direction & Focus (16–19), Hover & Attraction (20–26), Feedback & Interaction (27–33), and Spatial & Physics (34–38).
- `CursorSpecimen.tsx` — Single-listener, single-`rAF` shared cursor engine with dynamic effect switching, live pointer velocity/heading readout, target-hover simulation chip/card, automatic touch disable (`(hover: hover) and (pointer: fine)`), `prefers-reduced-motion` safety, `visibilitychange` pause, and full resource cleanup.
