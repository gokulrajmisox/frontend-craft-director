# Prompt: Interaction Audit

Use this prompt to verify every visible interactive control, section transition, component integration, and image workflow against **Sections 4, 17, 34, and 35** of [`skill.md`](../skill.md).

> **A checkbox is NOT proof.** Require concrete evidence: actual source paths, real component imports, tool provenance, and rendered browser behavior (forward + reverse scroll, desktop + `375px` mobile).

```text
Follow frontend-craft-director/skill.md (including Sections 32–35) as a binding quality standard.

Task: Audit every visible interactive control, integrated component, section transition,
and image asset preparation step across this application. Verify they are real,
accessible, responsive, and resilient—not visual imitations.
[Specify: "Audit only" OR "Audit and fix all issues found."]

Required Evidence-Based Checks:
1. Component discovery & real source integration:
   - Cite actual catalog IDs checked in components/catalog.json and exact imported source paths.
   - Flag fake usage (copied class names without component integration) or unnecessary custom rebuilds.
2. Functional buttons & navigation:
   - Trigger & input method (mouse, touch, keyboard) with real state/navigation action.
   - Immediate visual feedback (<100ms locally; hover/press ~120–220ms).
   - Complete states: idle, hover, focus-visible, active/pressed, loading, disabled, error/empty.
   - Duplicate-submit prevention on async actions; keyboard nav, Esc close, ARIA semantics.
   - Zero dead animated buttons; touch targets >=44px.
3. Section-by-section transition plan & rendered verification:
   - Table: Section | Entrance | Exit/Handoff | Scroll Reversal | Mobile | Reduced-Motion | Verified (how).
   - Test both forward and backward scroll in a real browser.
4. Image tool selection provenance (Section 35):
   - Document which tool prepared each hero/key asset (AI editor, CSS, WebGL/GLSL shader, or Python/Node script with justification).
   - Never claim AI editing if no AI image tool was available.
5. Accessibility, performance & zero leakage:
   - prefers-reduced-motion verified; zero technical leakage (.glb, filenames, "Drag to orbit", debug stats).
   - Check package.json for duplicate animation/UI engines (one engine per job per Section 33).

For any control matching the patterns in Section 17, explicitly verify that pattern's
requirements (keyboard alternatives, clipboard fallback, draft preservation, undo/retry).

Automated check (when using Gokulraj-templates):
  node scripts/audit-implementation.mjs <target-path>

Report:
- Evidence table: Area | Source Path / Import | Status | Observed Behavior | Fix/Action.
- Clearly note any backend-dependent or tool-limited check that could not be verified live.
```
