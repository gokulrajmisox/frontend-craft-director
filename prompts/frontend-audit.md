# Prompt: Full Website & Frontend Audit

Use this prompt to run a thorough audit aligned with **Section 14**, **Section 18**, and **Section 19** of [`skill.md`](../skill.md) covering broken links, mobile overflow, metadata, favicon, custom 404, content hygiene, and functional controls.

```text
Follow frontend-craft-director/skill.md as a binding quality standard.

Task: Perform a real, evidence-based website-wide frontend audit of this project.
Do NOT guess or mark items complete without checking the code and rendered app.
[Specify: "Audit only and report findings" OR "Audit and fix root causes."]

Audit scope (Section 18):

1. Navigation & links
   - Internal and external links (find and report/fix broken targets).
   - Functional mobile navigation menu (open, close, focus, keyboard escape).
   - Unused or misleading navigation items.
   - Logo click target routes to home/root.
   - Displayed phone numbers use tel: links.
   - Displayed email addresses use mailto: links.
   - Footer links and destinations.
   - Active states and keyboard navigation.
   - Custom 404 page with a clear recovery path.

2. Metadata & sharing
   - Unique, meaningful <title> on every route.
   - Useful meta description on every indexable page.
   - Open Graph / social preview metadata and valid preview image URL/dimensions.
   - Favicon exists and actually loads without 404.
   - Canonical URLs, robots directives, and sitemap where appropriate.

3. Content & trust
   - Remove placeholder text, lorem ipsum, fake labels, and unfinished copy.
   - Accurate copyright year (dynamic or current).
   - Verified contact details; no fabricated claims, awards, metrics, logos, or
     testimonials.
   - Clear loading, empty, success, and error messages with recovery guidance.

4. Responsive & viewport behavior
   - Horizontal overflow at narrow mobile, standard mobile, tablet, and desktop
     (check long words, tables, code blocks, images, canvases, fixed widths).
   - Fix root causes instead of hiding overflow globally if it clips content.
   - svh-aware full-screen sections, safe areas, browser chrome, landscape and
     short-height viewports.
   - No fixed or sticky element covering content or controls.

5. Media & performance
   - Image sizing, compression, modern formats, width/height or aspect ratios
     to prevent layout shift.
   - Lazy-loading below-the-fold media.
   - Motion/canvas/3D cost and static fallback behavior.

6. Functional controls & QA
   - Test every visible button, link, menu, modal, tab, form, and input.
   - Verify validation, loading, success, error, disabled, and empty states.
   - Verify copy/share clipboard fallback and duplicate-submit prevention.
   - Verify browser back/forward navigation.
   - Inspect browser console, network errors, and build/typecheck output.

7. Design-system consistency (Section 19)
   - Coherent hue relationships, tinted shadows, eased gradients.
   - Single-line buttons where labels reasonably fit; no clipping.
   - Visible focus rings using the design system.
   - Reduced decorative borders and alignment lines.
   - Readable text sizes and optical quote alignment / slashed-zero numerals
     where appropriate.

Output format:
- Group findings by severity: Critical, High, Medium, Low.
- For each finding include file path/route, evidence, root cause, and fix.
- Clearly separate items that were verified from items that could not be
  verified (and explain why).
```
