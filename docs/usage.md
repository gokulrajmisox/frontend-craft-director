# Usage Guide

Frontend Craft Director works best when you pair [`skill.md`](../skill.md) with a concrete task, real product context, and explicit verification expectations.

---

## 1. Activation prompt

Use a short header to tell your agent the skill is binding:

```text
Follow frontend-craft-director/skill.md as a binding quality standard.
Inspect the repository first, preserve existing working behavior and backend
contracts, and write a brief creative direction plan before editing code.
```

---

## 2. Recommended workflow

The skill structures frontend work into five phases (Section 2 of `skill.md`):

1. **Inspect before changing:** Read package manifests, routes, tokens, components, and existing behavior.
2. **Define the experience:** Write a compact visual thesis, palette, typography, layout rhythm, motion language, and 3D role (if any).
3. **Build the foundation:** Establish semantic tokens and layout primitives before building screens.
4. **Implement in vertical slices:** Ship each user flow with initial, loading, empty, validation, error, disabled, success, keyboard, and mobile states.
5. **Verify, refine, and polish:** Run the app, inspect actual rendered UI, test controls and viewports, run lint/typecheck/build, and report honestly.

---

## 3. Common tasks

| Task | Prompt to start from | Reference example |
| --- | --- | --- |
| Full redesign or new frontend | [`prompts/full-frontend-redesign.md`](../prompts/full-frontend-redesign.md) | [`examples/developer-tool-ui.md`](../examples/developer-tool-ui.md) |
| Full website audit | [`prompts/frontend-audit.md`](../prompts/frontend-audit.md) | — |
| Control & interaction audit | [`prompts/interaction-audit.md`](../prompts/interaction-audit.md) | [`examples/interaction-patterns.md`](../examples/interaction-patterns.md) |
| Mobile & overflow fixes | [`prompts/mobile-optimization.md`](../prompts/mobile-optimization.md) | — |
| Performance & 3D audit | [`prompts/performance-audit.md`](../prompts/performance-audit.md) | [`examples/cinematic-portfolio.md`](../examples/cinematic-portfolio.md) |
| Photography-led hero | Attach `skill.md` | [`examples/photography-led-hero.md`](../examples/photography-led-hero.md) |
| OTP / verification screen | Attach `skill.md` | [`examples/otp-verification.md`](../examples/otp-verification.md) |

---

## 4. Tips for better results

- **Give real domain context:** Name the product, audience, and primary action. The skill forbids inventing metrics, testimonials, or fake integrations.
- **Supply real assets:** For photography-led heroes or OTP backgrounds, provide the actual image so the agent samples its palette and plans intentional mobile crops.
- **Keep scope explicit:** State whether you want an audit only, a targeted fix, or a full redesign.
- **Demand verified output:** Ask for the exact commands run, viewports checked, and unverified limitations.

---

## 5. Single source of truth

Avoid copying snippets of `skill.md` into multiple rule files where they can drift out of sync. Keep one canonical copy of `skill.md` and point your prompts, `AGENTS.md`, or editor rules to it.
