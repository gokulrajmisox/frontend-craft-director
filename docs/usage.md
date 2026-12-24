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

The skill structures frontend work into five phases (Section 2 of `skill.md`), guided by the 7-step Pre-Implementation Agent Decision Protocol (Section 23) whenever cinematic section transitions or 3D are considered:

1. **Inspect before changing:** Read package manifests, routes, tokens, components, and existing behavior.
2. **Define the experience:** Write a compact visual thesis, palette, typography, layout rhythm, section relationship map, selective transition choices (`section-transition-direction`), 3D value test and rendering plan (`cinematic-3d-art-direction`), and GPU/performance budget.
3. **Build the foundation:** Establish semantic tokens and layout primitives before building screens.
4. **Implement in vertical slices:** Ship each user flow with initial, loading, empty, validation, error, disabled, success, keyboard, and mobile states—plus reversible transitions and clean GPU/listener disposal.
5. **Verify, refine, and polish:** Run the app, inspect actual rendered UI, test controls, forward/reverse scroll, reduced motion, WebGL fallbacks, and viewports, run lint/typecheck/build, and report honestly.

---

## 3. Common tasks

| Task | Prompt to start from | Reference example / module |
| --- | --- | --- |
| Full redesign or new frontend | [`prompts/full-frontend-redesign.md`](../prompts/full-frontend-redesign.md) | [`examples/developer-tool-ui.md`](../examples/developer-tool-ui.md) |
| Typography & colour system | `skill.md` Section 24 | [`references/typography-direction.md`](../references/typography-direction.md), [`references/color-art-direction.md`](../references/color-art-direction.md), [`examples/kinetic-typography/`](../examples/kinetic-typography/) |
| Massive-type behind character hero | `skill.md` Section 24.1 | [`references/hero-composition.md`](../references/hero-composition.md), [`examples/hero-character-overlap/`](../examples/hero-character-overlap/), [`examples/editorial-hero-portfolio-scenario.md`](../examples/editorial-hero-portfolio-scenario.md) |
| 13 motion-engineered interaction patterns | `skill.md` Section 25 | [`references/interaction-patterns.md`](../references/interaction-patterns.md), [`examples/interaction-patterns/`](../examples/interaction-patterns/), [`examples/drag-and-drop/`](../examples/drag-and-drop/), [`examples/animated-undo/`](../examples/animated-undo/), [`examples/interactive-product-workspace-scenario.md`](../examples/interactive-product-workspace-scenario.md) |
| 38-effect cursor specimen | `skill.md` Section 26 | [`references/cursor-effects.md`](../references/cursor-effects.md), [`examples/cursor-specimen/`](../examples/cursor-specimen/), [`examples/experimental-cursor-landing-scenario.md`](../examples/experimental-cursor-landing-scenario.md) |
| Keyword-to-cinematic 3D scenes | `skill.md` Section 27 | [`references/keyword-to-cinematic-3d.md`](../references/keyword-to-cinematic-3d.md), [`references/cinematic-3d-art-direction.md`](../references/cinematic-3d-art-direction.md) |
| Cinematic section transitions & 3D | [`prompts/cinematic-direction.md`](../prompts/cinematic-direction.md) | [`references/section-transition-direction.md`](../references/section-transition-direction.md), [`references/cinematic-3d-art-direction.md`](../references/cinematic-3d-art-direction.md) |
| Photography portfolio with transitions | [`prompts/cinematic-direction.md`](../prompts/cinematic-direction.md) | [`examples/photography-portfolio-transitions.md`](../examples/photography-portfolio-transitions.md) |
| Product site with shared elements & takeover | [`prompts/cinematic-direction.md`](../prompts/cinematic-direction.md) | [`examples/product-shared-element-takeover.md`](../examples/product-shared-element-takeover.md) |
| Immersive 3D PBR + particles + postFX site | [`prompts/cinematic-direction.md`](../prompts/cinematic-direction.md) | [`examples/immersive-3d-cinematic-scene.md`](../examples/immersive-3d-cinematic-scene.md) |
| Full website audit | [`prompts/frontend-audit.md`](../prompts/frontend-audit.md) | — |
| Control & interaction audit | [`prompts/interaction-audit.md`](../prompts/interaction-audit.md) | [`examples/interaction-patterns.md`](../examples/interaction-patterns.md) |
| Mobile & overflow fixes | [`prompts/mobile-optimization.md`](../prompts/mobile-optimization.md) | — |
| Performance & 3D audit | [`prompts/performance-audit.md`](../prompts/performance-audit.md) | [`examples/cinematic-portfolio.md`](../examples/cinematic-portfolio.md) |
| Photography-led hero | Attach `skill.md` | [`examples/photography-led-hero.md`](../examples/photography-led-hero.md) |
| OTP / verification screen | Attach `skill.md` | [`examples/otp-verification.md`](../examples/otp-verification.md) |

---

## 4. Tips for better results

- **Give real domain context:** Name the product, audience, and primary action. The skill forbids inventing metrics, testimonials, or fake integrations.
- **Supply real assets:** For photography-led heroes, fullscreen takeovers, or OTP backgrounds, provide the actual image so the agent samples its palette and plans intentional mobile crops.
- **Let the agent exercise restraint:** Ask the agent to state which transitions (from 01–07) and 3D concepts (from 01–09) it intentionally *omits* so it never forces every effect onto one site.
- **Keep scope explicit:** State whether you want an audit only, a targeted fix, or a full redesign.
- **Demand verified output:** Ask for the exact commands run, viewports checked, and unverified limitations.

---

## 5. Single source of truth & modular references

Avoid copying snippets of `skill.md` into multiple rule files where they can drift out of sync. Keep one canonical copy of `skill.md`—which stays completely self-contained—and keep the optional deep-dive code/calibration guides in [`references/`](../references/) alongside it so agents can load detailed implementation patterns progressively when working on cinematic section transitions or production 3D scenes.
