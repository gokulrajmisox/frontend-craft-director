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
2. Creative direction (Phase B — Section 23 7-step decision protocol):
   - Write a 1–2 sentence visual thesis.
   - Define palette (semantic tokens), typography scale, surface/material logic,
     grid rhythm, imagery direction, and interaction language.
   - Map section relationships and choose only the specific transitions from
     Section 21 (section-transition-direction) that improve continuity (never
     force all 7).
   - Decide whether 3D actually adds value; if yes, select only the needed
     concepts from Section 22 (cinematic-3d-art-direction), specify materials,
     lighting, geometry, and rendering stack.
   - Establish an explicit performance budget and mobile/reduced-motion
     fallbacks before writing code.
   - Wait for confirmation only if a critical product decision cannot be
     inferred from the repo.
3. Foundation (Phase C):
   - Establish/extend semantic design tokens, focus styles, and motion tokens.
4. Vertical slices (Phase D):
   - Implement each primary flow with initial, loading, empty, validation,
     error, disabled, success, keyboard, and mobile states.
   - Apply Section 16 visual direction rules where applicable.
   - Apply Section 17 interaction contracts for every chosen pattern.
   - Apply Section 21 motion direction rules and Section 22 3D quality gates
     (consulting references/section-transition-direction.md and
     references/cinematic-3d-art-direction.md when implementing transitions or
     3D).
5. Verify and polish (Phase E):
   - Inspect the rendered UI across desktop, tablet, and narrow mobile.
   - Test forward/reverse scroll transitions, keyboard navigation, focus rings,
     prefers-reduced-motion, and WebGL/mobile fallbacks.
   - Run the Section 18 website-wide hygiene checklist and Section 19
     design-system consistency pass.
   - Run available lint, typecheck, test, and production build commands.

Final report:
1. What changed and visual direction chosen.
2. Section transition and 3D choices (including what was omitted and why).
3. Key components, flows, performance budgets, and fallbacks implemented.
4. Exact commands run and their results.
5. Remaining limitations or unverified behavior.
```
