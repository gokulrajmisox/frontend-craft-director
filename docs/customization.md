# Customization

Frontend Craft Director is designed to be used intact as a baseline standard while letting you adapt project-specific direction cleanly.

---

## 1. Keep the canonical file intact

Do **not** delete core rules (accessibility, responsive reliability, anti-AI-slop principles, interaction contracts, or QA checklists) just to make a prompt shorter. Instead, layer project-specific overrides in your repository's own instruction file (`AGENTS.md`, `.cursor/rules/`, or task prompt).

Example override block:

```markdown
## Project-Specific Frontend Overrides

Base standard: `frontend-craft-director/skill.md`

- Product: Internal deployment review console
- Visual thesis: High-contrast editorial instrument panel for release engineers
- Theme: Light mode only (no dark toggle required)
- Palette source: Existing design tokens in `src/styles/tokens.css`
- Motion: Subtle state transitions only; no 3D or smooth scrolling
- Primary workflow: Inspect diff → run checks → approve or reject release
```

---

## 2. Adapting Section 13 (Portfolio direction)

Section 13 of [`skill.md`](../skill.md) preserves project-specific creative decisions for a particular portfolio (Gokulraj's winter/snow-gallery portfolio). As noted in Section 13 itself:

> "These are project-specific requirements, not universal defaults for every website."

When using the skill on a different portfolio or product:
- Explicitly state your own identity, sections, and visual direction in your task prompt.
- The agent should follow your project-specific direction while preserving all universal quality, interaction, accessibility, and QA rules.

---

## 3. Selecting interaction patterns

Section 17 defines **20 interaction patterns**. They are a reusable library, **not** a checklist to force onto every page.

In your prompt, name only the patterns that fit your product's real tasks:

```text
Implement these patterns from Section 17 using the full interaction contract:
- Pattern 7: Loading to Success (for form submission)
- Pattern 10: Copy Link (for shareable URLs, with clipboard fallback)
- Pattern 15: Error Shake (paired with clear validation text)
- Pattern 16: Toast Drop (for non-blocking confirmations only)
```

---

## 4. Selecting section transitions & 3D techniques

Section 21 (`section-transition-direction`) defines **7 cinematic section transitions**, and Section 22 (`cinematic-3d-art-direction`) defines **9 production 3D technical concepts**. Just like Section 17's interaction patterns, they are a **selective toolkit—not a checklist to force onto every site**.

In your project override or prompt, specify only the techniques that fit your visual thesis and performance budget:

```text
Apply Section 23's 7-step decision protocol before editing:
- Section transitions (Section 21): Use 02 Fullscreen Takeover (Hero -> Feature)
  and 07 Shared Elements (Catalog Grid -> Product Inspection). Omit Animated
  Edges, Typography Zoom, and Push-back.
- 3D direction (Section 22): Real 3D adds value for the hero hardware view only.
  Use 02 Bevel + Subdivision, 04 PBR Materials + Lightformer IBL, and 07 Soft
  Contact Shadows. Omit Glass Transmission, Particles, and Depth of Field.
- Mobile fallback: Replace WebGL canvas with static studio render below 768px.
```

---

## 5. Forking for a team

If your organization forks Frontend Craft Director:

1. Keep the original `skill.md` version noted in your `CHANGELOG.md`.
2. Add your organization's design-token paths, component library rules, and browser support matrix in a separate file (for example `team-overrides.md`) rather than scattering edits throughout `skill.md`.
3. Retain the Section 20 priority order unless your team explicitly approves a change.
