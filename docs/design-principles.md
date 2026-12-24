# Design Principles

This document summarizes the core design philosophy behind [`skill.md`](../skill.md). For full binding rules and checklists, always refer to the canonical `skill.md`.

---

## 1. Product before decoration

A frontend exists to help a real person complete a real task. Every design decision starts by identifying:
- What the product is and who uses it.
- The user's primary job and single most important action.
- The real domain objects, states, and evidence required to act confidently.

Decorative blobs, abstract charts, and generic SaaS card grids are symptoms of skipping this step.

---

## 2. Anti-AI-slop discipline

Generic AI outputs share recognizable habits: blue-purple gradients, universal dark mode, glassmorphism on every surface, vague headlines, fake metrics, dead buttons, and desktop-shrunk mobile views.

Frontend Craft Director applies a simple test:

> If a design choice could be pasted unchanged into ten unrelated products, reconsider it.

---

## 3. Restraint and visual hierarchy

- Use fewer visible alignment lines, borders, and dividers—let spacing, grouping, and typography carry the structure.
- Keep shades within a coherent hue family and tint shadows toward the surface or accent hue instead of neutral black.
- Keep buttons on one line when the label reasonably fits; never clip button text.
- Preserve visible focus rings styled to belong to the design system.
- Use `svh`-aware sizing for full-viewport sections while accounting for mobile browser chrome and safe areas.

---

## 4. Photography-led composition & production-grade 3D craft

- When imagery leads a hero, make it large enough to carry the composition. Layer display typography behind the subject only when the subject remains dominant and readable.
- Sample palette hues directly from the photograph and use subtle tonal halftone textures derived from the image itself.
- Derive 3D depth from real visual material (image planes, depth maps, layered masks, typography, procedural components, surface lighting)—never random floating shapes.
- When real 3D earns its place (`cinematic-3d-art-direction`, Section 22), reject cheap unbeveled boxes, flat plastic materials, floating ungrounded shadows, square particles, and blown-out bloom. Calibrate geometry silhouettes, bevels, PBR maps, studio IBL, soft contact shadows, GPU-budgeted particles, selective HDR bloom, and filmic color grading—always paired with adaptive quality, static fallbacks, and `prefers-reduced-motion` support.

---

## 5. Purposeful, interruptible motion & connected scenes

Motion is an informational channel, not entertainment. Sections should feel like **connected scenes in a continuous visual experience** (`section-transition-direction`, Section 21), not independent horizontal blocks stacked vertically. Motion communicates:
- What changed, where something came from, and how adjacent sections relate.
- What is connected and what has priority.
- Whether the system is loading, waiting, succeeding, or failing.

Prefer scroll-linked animations for scroll-driven transitions, animate GPU-composited `transform`, `opacity`, and `clip-path`, avoid scroll hijacking and overlapping animation libraries, select only the transitions the narrative actually needs (typically 1–3 per page), respect `prefers-reduced-motion`, and never delay navigation or task completion.

---

## 6. Real functionality and honest QA

A button is not complete because it has an `onClick` handler. A control is complete when users can understand it, activate it, see progress, receive feedback, recover from errors, and operate it with a keyboard and touch device.

When reporting work, separate what was actually verified from what remains unverified.

---

## 7. Conflict resolution order

When two requirements pull in opposite directions, resolve them strictly in this order:

1. Correct functionality and data integrity
2. Accessibility and user control
3. Content clarity and task completion
4. Responsive reliability
5. Performance and stability
6. Visual identity and art direction
7. Decorative polish
