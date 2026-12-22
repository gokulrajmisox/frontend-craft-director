# Prompt: Full Frontend Redesign

Use this prompt to run a complete, disciplined frontend build or redesign using [`skill.md`](../skill.md).

```text
Follow frontend-craft-director/skill.md as a binding quality standard.

Goal: Inspect this repository and redesign/build the frontend around the real
user journey without generic AI-generated design patterns.

Constraints:
- Preserve the existing stack, routing, authentication, and API contracts.
- Do not fabricate metrics, testimonials, awards, integrations, or backend data.
- Do not add dependencies without checking existing capabilities, bundle size,
  maintenance status, and framework compatibility.
- Do not leave dead buttons, fake links, or unimplemented controls.

Required workflow:
1. Reconnaissance (Phase A):
   - Inspect repo structure, package manifest, framework, routes, tokens,
     components, assets, and existing behavior.
   - Run the app if possible and list real bugs, dead controls, layout flaws,
     console errors, and performance risks.
2. Creative direction (Phase B):
   - Write a 1–2 sentence visual thesis.
   - Define palette (semantic tokens), typography scale, surface/material logic,
     grid rhythm, imagery direction, motion principles, 3D/parallax role (if
     any), accessibility needs, and performance budget.
   - Wait for confirmation only if a critical product decision cannot be
     inferred from the repo.
3. Foundation (Phase C):
   - Establish/extend semantic design tokens, focus styles, and motion tokens.
4. Vertical slices (Phase D):
   - Implement each primary flow with initial, loading, empty, validation,
     error, disabled, success, keyboard, and mobile states.
   - Apply Section 16 visual direction rules where applicable.
   - Apply Section 17 interaction contracts for every chosen pattern.
5. Verify and polish (Phase E):
   - Inspect the rendered UI across desktop, tablet, and narrow mobile.
   - Test keyboard navigation, focus rings, and prefers-reduced-motion.
   - Run the Section 18 website-wide hygiene checklist and Section 19
     design-system consistency pass.
   - Run available lint, typecheck, test, and production build commands.

Final report:
1. What changed and visual direction chosen.
2. Key components, flows, and motion/3D fallbacks implemented.
3. Exact commands run and their results.
4. Remaining limitations or unverified behavior.
```
