# Changelog

All notable changes to **Frontend Craft Director** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-12-24

### Added
- Dedicated `section-transition-direction` module in [`skill.md`](./skill.md) (Section 21) and deep reference guide [`references/section-transition-direction.md`](./references/section-transition-direction.md) covering all 7 cinematic section transition techniques (Animated Edges, Fullscreen Takeover, Seamless Blend, Typography Zoom, Expanding Panel, Push-back Effect, Shared Elements), 9 motion direction rules, practical React/GSAP/Framer Motion/SVG/GLSL code patterns, technology selection matrix, bad-vs-good direction, and an 8-point implementation contract.
- Dedicated `cinematic-3d-art-direction` module in [`skill.md`](./skill.md) (Section 22) and deep reference guide [`references/cinematic-3d-art-direction.md`](./references/cinematic-3d-art-direction.md) covering all 9 production 3D concepts (Low-poly vs High-quality Geometry, Bevel + Subdivision, Procedural Modeling, PBR Materials, Glass Transmission, Emissive Lighting, Soft Shadows, Particle Systems, Depth of Field + Bloom + Color Grading), production R3F/Three.js/Drei/GLSL/postprocessing code patterns, GPU tier budgets, compression/instancing/disposal rules, and bad-vs-good visual quality gates.
- Pre-Implementation Agent Decision Protocol (Section 23) codifying the 7-step decision workflow and selective restraint discipline before implementing motion or 3D.
- Focused cinematic direction task prompt: [`prompts/cinematic-direction.md`](./prompts/cinematic-direction.md).
- Three validated end-to-end example scenarios and implementation blueprints under `examples/`:
  - [`examples/photography-portfolio-transitions.md`](./examples/photography-portfolio-transitions.md)
  - [`examples/product-shared-element-takeover.md`](./examples/product-shared-element-takeover.md)
  - [`examples/immersive-3d-cinematic-scene.md`](./examples/immersive-3d-cinematic-scene.md)

### Changed
- Extended `skill.md` (Phase B, Sections 5, 6, 10, 14, and the Master Prompt) to integrate cinematic section transitions, production 3D craft, adaptive rendering quality, GPU-aware particle limits, texture/mesh compression, instanced rendering, efficient postprocessing, and mobile/reduced-motion fallbacks while preserving Sections 1–20 completely intact for backwards compatibility.
- Updated `prompts/full-frontend-redesign.md`, `prompts/performance-audit.md`, `README.md`, `docs/design-principles.md`, `docs/usage.md`, `docs/installation.md`, `docs/customization.md`, `CONTRIBUTING.md`, and `SECURITY.md`.

## [1.0.0] - 2026-12-22

### Added
- Canonical [`skill.md`](./skill.md) covering creative direction, anti-AI-slop principles, five-phase workflow, visual direction, typography, palette, imagery, interaction design, motion system, 3D/parallax, mobile-first recomposition, accessibility, frontend architecture, performance engineering, portfolio-specific direction, QA checklists, and the complete Master Prompt.
- High-priority visual direction rules (Section 16): photography-led hero composition, material-derived 3D, OTP / verification screen reference, and composition/detail rules.
- Full library of 20 interaction patterns with an 8-part implementation contract (Section 17).
- Website-wide completion and hygiene checklist (Section 18) and final design-system consistency pass (Section 19).
- Strict 7-tier conflict resolution priority order (Section 20).
- Actionable scenario briefs under `examples/`:
  - `photography-led-hero.md`
  - `otp-verification.md`
  - `cinematic-portfolio.md`
  - `developer-tool-ui.md`
  - `interaction-patterns.md`
- Reusable agent task prompts under `prompts/`:
  - `full-frontend-redesign.md`
  - `frontend-audit.md`
  - `interaction-audit.md`
  - `mobile-optimization.md`
  - `performance-audit.md`
- Documentation under `docs/`:
  - `installation.md`
  - `usage.md`
  - `customization.md`
  - `design-principles.md`
- Open-source governance files: `LICENSE` (MIT), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, and `.gitignore`.
