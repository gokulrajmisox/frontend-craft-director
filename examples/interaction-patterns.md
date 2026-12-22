# Example: Implementing the 20 Interaction Patterns

Section 17 of [`skill.md`](../skill.md) defines a reusable library of **20 interaction patterns**. Do **not** force all 20 onto every product page—pick only the patterns that match real tasks, or use the prompt below when building a dedicated interactive pattern workbench / design-system gallery.

---

## Copy-Paste Prompt

```text
Follow frontend-craft-director/skill.md as a binding quality standard.

Task: Implement the selected interaction patterns (or a full 20-pattern
component library demo) strictly honoring Section 17's interaction contract.

Patterns to implement:
1.  Like Burst — immediate state toggle, accessible pressed state, brief
    localized burst (respects reduced motion).
2.  Toggle Switch — semantic switch role, keyboard Space/Enter support, thumb
    and track accurately reflect state.
3.  Checkbox Strike — semantic checkbox, restrained strike-through transition
    on task label, preserved readable contrast.
4.  Add to Cart — updates real cart state/quantity, prevents accidental
    duplicate additions, handles unavailable stock honestly.
5.  Pull to Refresh — preserves native scrolling, visible threshold/progress
    state, accessible refresh button alternative, announces completion.
6.  Swipe to Delete — touch swipe affordance + keyboard-accessible menu/button
    action + confirmation or undo. Never swipe-only.
7.  Loading to Success — real async idle -> loading -> success/error flow,
    duplicate-submit prevention, never shows success early.
8.  Star Rating — pointer, touch, and keyboard selection with clear accessible
    value; distinguishes interactive input from display-only rating.
9.  Bookmark Save — toggles and persists saved state (when promised), exposes
    state to assistive technology.
10. Copy Link — copies actual canonical/target URL, shows success/failure
    feedback, includes clipboard API fallback.
11. Tab Bar Slide — animated active indicator with semantic tablist/tab/tabpanel
    roles, arrow-key navigation, immediate content update.
12. Segmented Control — mutually exclusive options, clear selected indicator,
    works cleanly without animation.
13. Number Stepper — increment/decrement, min/max bounds, direct numeric entry
    when useful, disabled boundary states, accessible labels.
14. Password Reveal — toggles visibility without clearing input, maintains
    focus, exposes pressed/label state accessibly.
15. Error Shake — short localized shake paired with clear error text; never the
    sole error signal; respects reduced motion.
16. Toast Drop — concise non-blocking feedback, clear placement/stacking,
    manual dismiss, screen-reader announcement. Never hides critical errors.
17. Progress Ring — reflects real progress or clearly labeled indeterminate
    state; includes textual value/accessible name; no false precision.
18. Accordion Expand — keyboard operable, aria-expanded state, predictable
    single/multiple-open behavior.
19. Send Message — validation, sending state, success/failure, retry,
    duplicate-submit prevention, preserves unsent text on recoverable failure.
20. Long Press Menu — discoverable long-press action paired with an equivalent
    visible menu button for mouse, keyboard, and assistive technology users.

Mandatory contract for EVERY pattern:
- Define trigger and input method.
- Perform the real state change or operation (no visual-only imitations).
- Provide immediate visual feedback.
- Handle loading, success, and failure states where applicable.
- Ensure keyboard and screen-reader accessibility.
- Ensure touch usability.
- Provide reduced-motion behavior.
- Provide undo or recovery where appropriate.

Verification:
- Test every implemented pattern with mouse, keyboard, narrow mobile viewport,
  and reduced-motion enabled.
- Report which patterns were verified and any limitations.
```

---

## Key Rules Exercised

- Complete coverage of all 20 patterns from Section 17.
- Full 8-part interaction implementation contract enforced on every control.
- Zero visual-only imitations of interactive behavior.
