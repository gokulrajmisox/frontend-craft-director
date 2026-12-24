# Contributing to Frontend Craft Director

Thank you for helping improve **Frontend Craft Director**. This repository is a Markdown-based open-source AI skill with zero runtime dependencies. Contributions should keep it clear, practical, honest, and easy for coding agents to follow.

---

## Ways to contribute

- **Clarity & structure:** Tighten ambiguous wording without dropping important rules or contracts.
- **Examples:** Add realistic, actionable scenario briefs under `examples/`.
- **Prompts:** Improve copy-paste audit or redesign prompts under `prompts/`.
- **Agent setup:** Update installation instructions under `docs/installation.md` as coding agents evolve (only include verified paths and behavior).
- **Bug fixes:** Fix broken links, typos, contradictory instructions, or formatting issues.

---

## Contribution guidelines

1. **Preserve the single source of truth:** All binding rules live in [`skill.md`](./skill.md). Deep implementation guides in [`references/`](./references/) must remain aligned with `skill.md` without creating competing copies of core rules.
2. **Respect the priority order:** Never weaken accessibility, real functionality, data integrity, or reduced-motion rules for visual effects (Section 20).
3. **Avoid generic AI fluff:** Keep copy direct, concrete, and free of buzzwords, fake metrics, or unverifiable claims.
4. **No unnecessary tooling:** Do not add npm packages, bundlers, or build infrastructure unless the repository genuinely needs them.
5. **Keep PRs focused:** One logical improvement per pull request makes review faster.

---

## Pull request checklist

Before opening a PR, verify:

- [ ] Relative Markdown links resolve correctly.
- [ ] All 20 interaction patterns in `skill.md` Section 17, the 7 section transitions in Section 21, the 9 3D concepts in Section 22, the 13 motion-engineered patterns in `references/interaction-patterns.md`, all 38 cursor effects in `references/cursor-effects.md`, and the 15+12 keyword-to-3D techniques in `references/keyword-to-cinematic-3d.md` remain intact (unless explicitly adding/revising with rationale).
- [ ] No secrets, tokens, or personal credentials appear in any file.
- [ ] Agent compatibility claims are honest and accurate.
- [ ] `CHANGELOG.md` is noted if the change affects skill behavior or public docs.

---

## Reporting issues

Open a GitHub issue with:
- What file or section is affected.
- What went wrong (or what improvement you are proposing).
- If relevant, which coding agent you used and how you loaded `skill.md`.

For security-related issues, follow [SECURITY.md](./SECURITY.md) instead of opening a public issue.
