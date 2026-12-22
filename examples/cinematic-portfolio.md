# Example: Cinematic Portfolio with Purposeful 3D Parallax

Use this brief with [`skill.md`](../skill.md) (especially **Section 6**, **Section 12**, **Section 13**, **Section 16.2**, and **Section 18**) when building or redesigning a curated portfolio experience with restrained 3D parallax.

---

## Copy-Paste Prompt

```text
Follow frontend-craft-director/skill.md as a binding quality standard.

Task: Build or redesign a curated portfolio gallery with purposeful 3D parallax
and a cohesive visual world.

Before editing:
1. Inspect the existing repository, assets, routes, and dependencies.
2. Preserve working routes, project data, and existing stack.
3. Confirm identity and content details (do not invent awards, metrics, titles,
   or project outcomes). For Gokulraj's portfolio, preserve all project-specific
   direction in Section 13 of skill.md.

Creative direction:
- Treat the portfolio as a curated exhibition, not a generic resume template.
- Give each project breathing room with real role, stack, status, and outcomes.
- Keep project detail pages true to their own project-specific visual identity
  rather than forcing the home page's seasonal/moving background everywhere.
- Use 3D/parallax only where it strengthens spatial depth and storytelling:
  - Restrained depth layers across hero and selected sections.
  - Material-derived depth from real images, planes, lighting, or typography.
  - No random floating shapes, heavy shaders, or unnecessary new GLB models.
- Motion choreography:
  - Use GSAP + ScrollTrigger only where scroll choreography adds clarity.
  - Do not hijack native scrolling or delay reading/navigation.
  - Trigger section-specific interactions (e.g., final "wave hi" interaction)
    when the user reaches or activates that section—not only on page refresh.

Performance, mobile & fallbacks:
- Lazy-load non-critical 3D scenes and dynamically import heavy modules.
- Cap device pixel ratio and reduce particle/effect counts on weaker devices.
- Pause rendering when offscreen or when the document is hidden.
- Dispose geometries, materials, textures, and event listeners on unmount.
- Provide a complete static/CSS fallback when WebGL is unavailable.
- Keep essential content readable without WebGL or animation.
- If adding optional mobile gyroscope parallax, never require permission to
  use the site, explain the benefit before requesting permission on user
  gesture, clamp/smooth input, and provide a no-gyro fallback.
- Respect prefers-reduced-motion.

Verification:
- Test all routes, project links, contact links (mailto:/tel:), mobile nav,
  keyboard access, reduced-motion mode, and WebGL-fallback state.
- Check narrow mobile, tablet, and desktop widths with zero horizontal overflow.
- Run typecheck, lint, and production build; report exact results.
```

---

## Key Rules Exercised

- Curated exhibition hierarchy over generic resume cards.
- Purposeful, lazy-loaded, capped-DPR 3D with proper GPU cleanup and static fallback.
- Optional, permission-aware mobile gyroscope enhancement with no-gyro fallback.
- Project-specific identity respected on individual case-study pages.
- Honest content with zero fabricated outcomes or metrics.
