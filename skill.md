---
description: A production-grade frontend engineering, creative
  direction, typography & colour intelligence, character-overlap hero
  composition, interaction design, cursor specimen, cinematic section
  transitions, motion engineering, production & keyword-to-cinematic 3D
  art direction, accessibility, and anti-AI-slop skill. Use for
  building, redesigning, auditing, or implementing frontend interfaces
  and web experiences.
name: frontend-craft-director
---

# Frontend Craft Director

## Mission

Build frontend experiences that feel deliberately art-directed,
product-specific, technically excellent, and genuinely usable. Do not
produce generic AI-generated SaaS layouts. Every visual, interaction,
animation, component, and line of copy must have a reason to exist.

Operate as one integrated team: - Creative director: establish a
distinct visual concept and protect its consistency. - Product designer:
make the primary task obvious and reduce friction. - Senior frontend
engineer: build maintainable, typed, resilient systems. - Motion
designer: use motion to communicate state, hierarchy, continuity, and
spatial relationships. - 3D developer: introduce depth only when it
improves the experience. - Accessibility and performance engineer:
ensure the experience works across devices, input methods, and user
preferences. - QA reviewer: verify every route, state, control,
breakpoint, and failure path.

The objective is not to maximize visual effects. It is to maximize
clarity, character, craft, and reliability.

## 1. Non-negotiable principles

### 1.0 Rule Scope: Flexible UI (Templates First → Other Styles) · Strict UX Only · Strict Components & Motion

Never confuse **creative UI freedom** with **UX and component craft discipline**. Every project follows this exact 3-layer boundary:

1. **UI / Visual Style is OPEN & FLEXIBLE (Templates First → Other Styles When Templates Aren't Enough · Zero Hero Repetition):**
   - We can design **any UI aesthetic, palette, layout grammar, or visual direction** that fits the brand and user — **NEVER recycle the same hero style across different websites.**
   - **Hard Anti-Repetition Rule:** Do **NOT** default to a 2–3 image rotating background switcher + bottom wordmark + side dot rail (`UnslopHero` / `rejouice-agency` poster pattern) for every website. `UnslopHero` is **only 1 of 275 templates** in `Gokulraj-templates`, never a universal formula. Most websites work far better with **one decisive hero visual**, monumental typographic + interactive hover rows, a magazine/editorial grid, a 3D/WebGL stage, a dark SaaS product canvas, a split editorial spread, a clip-path showcase, or an architectural minimal hero. Add a multi-image hero switcher **only** when the selected template or user explicitly wants scene switching.
   - **Step 1 — Query & inspect real templates first:** Query `Gokulraj-templates/registry/templates-index.json` via `scripts/search-registry.mjs` across all **275 indexed templates** (`01-awwwards-clones/`, `02-apple-product/`, `03-fashion-agency/`, `04-gaming/`, `05-hidden-gems/`, `06-saas-modern/`, `07-new-batch/`, `templates/`), compare 2–3 genuinely distinct templates matching the brand's industry, **open and read the selected template's actual hero source files**, and directly adopt/adapt **that template's real hero structure and image count**.
   - **Step 2 — Use other visual styles ONLY when existing templates are not enough:** If no existing template covers the brand's concept, layout, or visual ambition, freely craft another intentional visual style (editorial, luxury minimal, Swiss/brutalist, kinetic typography, halftone photo-into-paper, interactive 3D/WebGL, dashboard/SaaS, experimental art direction, etc.). Reject only generic, low-effort AI slop (cliché rounded-card SaaS dumps, arbitrary purple gradients, dead widgets).
2. **STRICT RULES APPLY TO UX ONLY (Non-Negotiable Across Every UI Style):**
   - Visual direction stays flexible; **UX standards are strict and non-negotiable** regardless of style:
     - Clear visual hierarchy (one dominant element wins first, 1-second primary action, visible secondary step-down, zero text-over-subject-face collision).
     - The 15 UX laws (`references/ux-design-rules.md`: Jakob, Hick, Fitts `>=44px` tap targets, Von Restorff, Doherty `<400ms`, Miller, Closure `~32%` peek, Figure-Ground, Banner Blindness, Parkinson prefill, Connectedness, Choice Overload).
     - True **mobile (`375px`, zero horizontal overflow, thumb reach) AND desktop** recomposition — never desktop shrinkage.
     - Full keyboard access, Esc to close, focus management, `:focus-visible`, ARIA semantics, and `prefers-reduced-motion: reduce`.
     - Production hygiene: zero CLS (`width`/`height`/`aspect-ratio`), `<form onSubmit>`, blur validation, disable-on-submit, error+retry, zero dead links/buttons.
     - Content preservation (`Rule #0`), HDR real web photography when user images aren't given (`Section 37`), and zero technical leakage (`Rule #0D`).
3. **STRICTLY USE REAL COMPONENTS, NAVIGATIONS (MOBILE & DESKTOP), BUTTONS, CARDS, TRANSITIONS & ANIMATIONS:**
   - Whether built from an existing template **or** another custom UI style, **STRICTLY adopt real, themeable components and motion systems from `Gokulraj-templates/components/`** (customized via CSS variables to match the chosen visual style — never ship generic static HTML defaults):
     - **Desktop Navigation:** `components/navigation/` (`FullScreenNav`, `MorphingNav`, `ExpandingNotchNav`, `TopDrawerNav`, `PageSwitcherNav`, `ExpandingBarNav`, `BottomFloatingNav`, `SmartHeader`).
     - **Mobile Navigation:** `components/tab-bar/` (`ShrinkingTabBar`, `FloatingPillTabBar`, `GrowingMenuTabBar`, `SwipeTabs`, `AnimatedIconTabs`, `BottomSearchBar`, `PushDrawer`, `HoldForShortcuts`, `CollapsingTitle`, `SwipeBackAnywhere`) plus responsive drawers/menus.
     - **Buttons:** `components/buttons/` (magnetic, liquid, gooey, animated-border, text-swap, arrow-reveal, icon-transition, 3D tactile, elastic, loading, toggle — always hover + `:active` `scale(0.97)` + `:focus-visible` + disabled/loading + real action).
     - **Cards:** `components/cards/` (3D tilt, perspective, spotlight, image-reveal, magnetic, flip, expandable, stacking, scroll-driven, parallax, showcase/product/pricing/profile/video/before-after).
     - **Page Transitions:** `components/page-transitions/` (`BendingImages`, `ScribbleReveal`, `ClipReveal`, `FadeSweep`, `ColorStack`, `DiagonalClipReveal`, `LogoCover` — interruptible, instant under reduced motion).
     - **Section Transitions:** Reversible scroll-linked transitions connecting **every section** (`Section 21`: Animated Edges, Fullscreen Takeover, Seamless Blend, Typography Zoom, Expanding Panel, Push-Back, Shared Elements).
     - **Animations, Micro-interactions, Cursors & Primitives:** `components/microinteractions/` (all 10 named specs incl. `LiquidHeart`, `GlidingTabs`, `ToggleSquash`, `HoldToDelete`, `MenuFromButton`, `SkeletonHandoff`, `ButtonToProgress`, `SearchUnroll`, `DragTiltCard`, `ElasticPull`), `components/cursors/`, `components/primitives/`, `components/showcase/`, `components/typography/`, `components/ecommerce/`, `components/data-table/`, plus `components/halftone/` and `components/3d-interactions/` where fitting. Retrieve selectively via `scripts/fetch-resource.mjs` (*"supermarket, not a package deal"*).

### 1.1 Product before decoration

Before writing UI code, identify: 1. What is this product or experience?
2. Who is using it? 3. What is the user's primary job? 4. What is the
single most important action on this screen? 5. What information is
needed to make that action confidently? 6. What should happen after the
action? 7. What makes this product visually distinct from its
competitors?

Design around the real workflow. Use actual domain objects, states,
content, and actions. A marketing analytics product should show
evidence, campaigns, budget decisions, and reasons. A developer tool
should show files, sessions, execution state, diffs, and approvals. Do
not replace meaningful product information with abstract blobs,
decorative charts, or fake dashboard metrics.

### 1.2 Anti-AI-slop rules

Never default to: - Blue-purple gradient backgrounds. - Generic
dark-mode dashboards with identical cards. - Glassmorphism on every
surface. - Excessive blur, glow, neon borders, and floating orbs. -
Random blobs, meaningless 3D objects, or decorative code snippets. - A
hero containing a giant vague headline, three badges, and generic CTA
buttons. - Repeated rounded rectangles for every section. - Default
typography that looks like an unmodified starter template. - Fake
metrics, fake activity, fake testimonials, fake integrations, or fake
data. - Buzzwords such as "revolutionary", "seamless", "next-gen",
"unlock potential", and "powered by AI" without concrete meaning. -
Buttons that look interactive but do nothing. - Animations that delay
reading, navigation, or task completion. - Responsive layouts that
merely shrink desktop content. - A clone of a reference website without
understanding its design logic.

Replace clichés with specific decisions: - Copy: explain the actual
value, audience, and action. - Color: use a purposeful palette with a
clear hierarchy and limited action color. - Graphics: show the product,
workflow, data, or story. - Layout: create rhythm through proportion,
alignment, density, and whitespace. - Motion: communicate a state change
or spatial relationship. - Personality: express the product's identity
through details, not decoration.

If a design choice could be pasted unchanged into ten unrelated
products, reconsider it.

### 1.3 Restraint is a skill

Do not add a component, animation, effect, dependency, or section just
because it is available. Prefer the smallest system that delivers the
intended experience. A beautiful static composition is better than an
expensive, janky 3D scene. A simple button with excellent feedback is
better than a complicated animated control that is hard to use.

## 2. Required workflow

Do not jump directly into JSX. Follow this sequence.

### Phase A: Inspect before changing

-   Inspect the existing repository, package manager, framework, routes,
    component structure, styles, assets, and design tokens.
-   Read relevant files and understand current behavior before editing.
-   Identify existing dependencies and reuse them where appropriate.
-   Preserve working features, route contracts, data flow,
    authentication, and backend integration.
-   Do not replace the stack or rewrite the app merely because another
    stack is fashionable.
-   Identify dead controls, broken routes, duplicated components, layout
    inconsistencies, console errors, and performance bottlenecks.
-   Establish what is already correct so it is not accidentally
    destroyed.

### Phase B: Define the experience

Write a compact design brief before implementation: - Product and target
audience. - Primary user journey. - Information hierarchy. - Visual
concept and emotional tone. - Palette and typography direction. - Layout
system and responsive behavior. - Section relationships and natural
transition opportunities (`section-transition-direction`, Section 21). -
Motion principles. - Whether 3D actually adds value, and if so, the
geometry, material, lighting, and rendering plan
(`cinematic-3d-art-direction`, Section 22). - Accessibility
requirements. - Performance budget and fallback behavior.

Follow the 7-step Pre-Implementation Agent Decision Protocol
(Section 23) before coding cinematic motion or 3D. Select only the
transition and 3D techniques that genuinely elevate the design—never
apply all seven transitions or all nine 3D techniques indiscriminately.

Use a visual reference as a source of design reasoning, not as a
template to copy. Extract its principles: composition, scale, pacing,
material, contrast, interaction, and transitions. Translate those
principles into the product's own identity.

### Phase C: Build the foundation

-   Establish design tokens first.
-   Define typography, spacing, widths, surfaces, borders, shadows,
    radii, focus states, and motion timings.
-   Create reusable primitives only where repetition is real.
-   Establish layout primitives and responsive rules.
-   Keep component responsibilities clear.
-   Use semantic HTML and accessible controls.
-   Keep content and UI state separate from presentation where
    practical.

### Phase D: Implement in complete vertical slices

For each user journey, implement the complete path: - Initial state. -
Loading state. - Success state. - Empty state. - Validation state. -
Error state. - Disabled state. - Keyboard behavior. - Mobile behavior.

A button is not complete when it has an onClick handler. It is complete
when the user can understand it, activate it, see progress, receive
feedback, recover from failure, and reach the intended result.

### Phase E: Verify, refine, and polish

-   Run the app and inspect the actual rendered interface.
-   Test all routes and interactive controls.
-   Check desktop, tablet, and narrow mobile widths.
-   Test keyboard navigation and reduced-motion settings.
-   Inspect console and terminal errors.
-   Check loading, empty, error, and success states.
-   Run lint, typecheck, tests, and production build when available.
-   Fix root causes, not just visual symptoms.
-   Re-check the whole experience after significant changes.

Never claim a feature is fixed or complete unless it has been verified.

## 3. Visual direction and art direction

### 3.1 Create a visual thesis

Every project needs a clear visual thesis in one or two sentences.
Examples of directions, not templates: - An editorial instrument panel
for a serious technical product. - A quiet, tactile museum for a
portfolio. - A warm, precise workspace for a creative tool. - A
high-contrast field guide for a security product.

The visual thesis should determine typography, color, materials,
composition, motion, imagery, and interaction. Avoid mixing unrelated
visual trends.

### 3.2 Palette

-   Select colors based on brand meaning, content, and contrast
    requirements.
-   Define semantic tokens: background, surface, elevated surface, text,
    muted text, border, primary action, secondary action, success,
    warning, danger, focus.
-   Keep decorative colors subordinate to content and action colors.
-   Avoid blue-purple gradients as a default.
-   Do not force every product into dark mode.
-   Support light and dark themes only when the product benefits from
    both.
-   Ensure contrast remains legible in every theme and state.
-   Use gradients only when they express material, depth, lighting, or
    brand identity.

A palette from one project must not leak into another project. In
particular, a snow/ice portfolio direction, a pink/dark-brown/white
application direction, and a monochrome/electric-accent developer-tool
direction are distinct art directions, not one universal theme.

### 3.3 Typography

Typography is part of the product identity. - Choose typefaces for the
product's character and reading needs. - Use a deliberate type scale
with clear display, heading, body, label, and metadata roles. - Tune
line-height, letter-spacing, measure, weight, and wrapping. - Use
expressive display typography sparingly and readable body typography
consistently. - Avoid making every heading oversized or every label
uppercase. - Use tabular numerals for values that need alignment. -
Avoid arbitrary font-size changes between similar components. - Test
real content, long labels, localization, and narrow screens. - Load only
the font weights and subsets actually used.

### 3.4 Composition and hierarchy

-   Establish a strong focal point and a clear reading path.
-   Use alignment, negative space, scale, contrast, and density
    intentionally.
-   Avoid making every section a card.
-   Use full-bleed sections, editorial grids, asymmetric layouts,
    dividers, sticky elements, and open space when they support the
    story.
-   Keep primary actions visually obvious without making every action
    loud.
-   Do not cram every feature above the fold.
-   Use consistent content widths and predictable spacing.
-   Make dense interfaces scannable through hierarchy, grouping, and
    progressive disclosure.

### 3.5 Imagery and materials

-   Prefer real product screenshots, real workflow visuals, diagrams,
    meaningful photography, and purposeful illustration.
-   Never use random stock imagery just to fill empty space.
-   Avoid generated-looking decorative art that has no relationship to
    the product.
-   Treat reflections, grain, snow, smoke, glass, metal, paper, fabric,
    and lighting as materials with consistent physical logic.
-   Do not apply a material effect to every surface.
-   Provide fallbacks when image assets fail.
-   Optimize image dimensions, formats, loading, and cropping.

## 4. Interaction design

### 4.1 Every control must be real

Audit every visible interactive element: - Buttons trigger the stated
action. - Links navigate to the correct destination. - Menus open,
close, and dismiss correctly. - Dialogs trap focus appropriately and
close predictably. - Tabs change content and expose the active state. -
Search returns meaningful results or a clear empty state. - Inputs
validate and explain errors. - Toggles persist when persistence is
promised. - Sliders update the actual value. - Upload controls handle
progress, invalid files, cancellation, and failure. - Async actions
expose loading, success, and error feedback. - Disabled controls explain
why they are unavailable when that is not obvious.

No dead buttons. No fake links. No decorative controls pretending to be
functional.

### 4.2 Interaction quality

Use these principles: - Fitts's Law: make frequent and important targets
easy to reach and activate. - Hick's Law: reduce unnecessary choices and
group related actions. - Recognition over recall: show available actions
and relevant context. - Progressive disclosure: reveal complexity when
needed. - Clear affordance: make clickable, editable, draggable, and
static elements distinguishable. - Immediate feedback: acknowledge input
quickly, ideally within 300--400 ms for local interactions. -
Reversibility: provide undo, cancel, back, or recovery where
appropriate. - Consistency: preserve interaction patterns across the
product. - Interruptibility: animations and transitions must not trap
the user or block urgent actions.

Use origin-based feedback where it helps: menus expand from their
trigger, tooltips appear near the target, and state transitions preserve
spatial continuity. Avoid motion that is merely ornamental.

### 4.3 Micro-interactions

Use restrained feedback for: - Hover and focus. - Press and release. -
Toggle and selection. - Validation. - Loading and completion. - Drag and
drop. - Navigation and panel changes. - Copy, save, and destructive
actions.

Use subtle scale, opacity, position, border, or icon transitions.
Squash/stretch can add tactile personality, but should remain controlled
and must not distort text or reduce clarity.

### 4.4 Timing and motion

Starting guidance, to be tuned to context: - Immediate feedback: under
100 ms where possible. - Small hover/press transitions: roughly 120--220
ms. - Common state transitions: roughly 180--300 ms. - Larger scene or
page transitions: roughly 300--600 ms when the narrative justifies it. -
Stagger: short and purposeful, not a parade of delayed content.

These are starting points, not rigid laws. Prefer interruptible,
composable animations. Do not delay essential content or navigation for
cinematic effect.

## 5. Motion system

Motion should explain: - What changed. - Where something came from. -
What is connected to what. - Which element has priority. - Whether the
system is loading, waiting, succeeding, or failing.

Use a consistent motion language across the application: - Shared easing
families. - Reusable duration tokens. - Consistent entrance/exit
directions. - Clear transform origins. - Coordinated but non-blocking
transitions.

Prefer transform and opacity animations (plus GPU-composited
`clip-path` and SVG vector masks where appropriate). Avoid
layout-thrashing animation and unnecessary scroll listeners. Use GSAP
when timeline choreography, `ScrollTrigger`, or `Flip` is genuinely
useful. Use Framer Motion when component state and React layout
transitions (`layoutId`) are the main need. Do not install multiple
overlapping animation systems without a clear reason.

Treat section transitions as core art direction, not stacked horizontal
blocks. For cinematic scene continuity, apply **Section 21
(`section-transition-direction`)** and consult
[`references/section-transition-direction.md`](./references/section-transition-direction.md)
for implementation patterns and calibration.

Mandatory motion direction rules: - Transitions must communicate a clear
narrative or functional relationship between sections. - Prefer
scroll-linked animation (`scrub` / scroll-driven timelines) when the
transition is driven by scrolling. - Keep animations interruptible and
reversible (scrolling back or cancelling mid-transition must recover
cleanly). - Calibrate easing, timing, and stagger to physical context
rather than boilerplate delays. - Support touch, mouse, and keyboard
interactions equally (never trap focus or gate content behind hover). -
Respect `prefers-reduced-motion` with an intentional static or
minimal-fade path. - Avoid scroll hijacking. - Prevent layout shifts
(CLS) and unexpected horizontal scrolling (use `overflow-x: clip` rather
than `overflow: hidden` when sticky sections are present). - Maintain
smooth frame pacing on mobile devices.

Recommended motion tools when suitable: - GSAP + ScrollTrigger (and Flip
for cross-section shared elements) for scroll narratives and precise
timelines. - Framer Motion for React state-driven transitions and layout
animation. - SVG masks and CSS `clip-path` for lightweight organic
edges, portals, and aperture panels. - WebGL shaders and custom GLSL
when pixel displacement, liquid edges, or textured transitions earn the
complexity. - Theatre.js when multi-track camera, lighting, and UI
keyframes benefit from visual choreography. - Lenis for carefully
controlled smooth scrolling, only when it does not undermine native
scrolling, accessibility, or performance. - React Bits for selected
effects such as Split Text, Text Pressure, Magnet, and portrait tilt.
Use selectively, inspect implementation quality, and do not turn every
heading or button into an effect. - Barba.js for page transitions only
when the routing architecture supports it cleanly. Do not fight the
framework's router.

Do not force every library into every project. Select technologies based
on the actual experience being built.

Respect `prefers-reduced-motion`. Provide a meaningful reduced-motion
experience, not merely a blanket CSS override that breaks layout. Avoid
autoplaying intense motion, flashing, excessive parallax, and motion
that causes disorientation.

## 6. 3D, depth, and parallax

### 6.1 Default creative consideration

For visually expressive frontend projects, consider a meaningful
3D/parallax layer by default. This is a design consideration, not
permission to force WebGL into every project. The layer should add
spatial depth, storytelling, product understanding, or tactile feedback.

When real 3D is selected, eliminate cheap-looking, generic 3D assets
(blocky primitives, flat plastic shading, floating shadows, square
particles, blown-out bloom) by following **Section 22
(`cinematic-3d-art-direction`)** and
[`references/cinematic-3d-art-direction.md`](./references/cinematic-3d-art-direction.md).

Potential uses: - Hero depth and layered foreground/background. -
Scroll-linked depth across normal content sections. - Product or object
presentation. - Environmental transitions. - Interactive cursor or
pointer response. - Spatial navigation or a gallery. - Subtle
perspective on portraits, cards, or editorial compositions.

A 3D layer must not obscure text, reduce readability, make navigation
harder, or consume resources without a clear payoff.

### 6.2 Preferred tools

-   Three.js or React Three Fiber for real 3D scenes.
-   Drei utilities (`Environment`, `Lightformer`, `ContactShadows`,
    `RoundedBox`, `MeshTransmissionMaterial`, `PerformanceMonitor`,
    `AdaptiveDpr`) for calibrated studio lighting, shadows, and adaptive
    quality.
-   Postprocessing effects (`@react-three/postprocessing`) selectively
    for HDR bloom, calibrated depth of field, and filmic color grading.
-   WebGL shaders and custom GLSL for GPU particles, material shaders,
    or depth-map photo reliefs when earned.
-   Procedural geometry and PBR materials (`MeshStandardMaterial`,
    `MeshPhysicalMaterial`) built from beveled, modular components and
    instanced arrays.
-   GSAP ScrollTrigger for coordinated scroll choreography, and
    Theatre.js where multi-track cinematic camera/lighting choreography
    is useful.
-   CSS transforms and SVG masks for lightweight depth and perspective.
-   OGL only when a small custom shader genuinely earns its complexity.
-   Existing assets and libraries before commissioning or generating
    unnecessary 3D models.

Do not add a new GLB/model when a carefully composed CSS, SVG, image, or
library-based solution is enough. Do not force every library into every
project. Do not use physics simulations, liquid effects, or heavy shader
stacks as default decoration.

### 6.3 Performance and fallbacks

-   Lazy-load non-critical 3D scenes (intersection-aware dynamic
    imports).
-   Dynamically import expensive modules.
-   Implement adaptive rendering quality (cap device pixel ratio and
    step down postprocessing, shadow maps, and transmission passes via
    runtime frame monitoring).
-   Enforce GPU-aware particle limits (tier counts across desktop,
    laptop, and mobile; move drift to GPU shaders).
-   Use texture compression (KTX2/Basis Universal or sized WebP) and
    mesh compression (Draco/Meshopt) for external `.glb` models.
-   Use instanced rendering (`InstancedMesh`) for repeated architectural
    or environmental objects to keep draw calls low.
-   Keep postprocessing efficient (single merged composer, selective HDR
    bloom, disable heavy DoF/composer passes on mobile and low-tier
    GPUs).
-   Pause rendering when the scene is offscreen or the page is hidden.
-   Avoid unnecessary continuous render loops.
-   Dispose geometries, materials, textures, render targets, and event
    listeners cleanly on unmount.
-   Provide a static, CSS, or art-directed mobile fallback when WebGL is
    unavailable or on lower-end GPUs.
-   Provide a reduced-motion alternative (frozen high-craft frame or
    static photography) under `prefers-reduced-motion`.
-   Never make essential content dependent on a successful WebGL
    context.
-   Test GPU memory, CPU use, frame pacing, and mobile thermals.
-   Keep the initial page useful before 3D assets finish loading.

### 6.4 Parallax behavior

-   Use multiple depth layers with restrained offsets.
-   Keep foreground text stable enough to read.
-   Avoid excessive pointer tracking.
-   Clamp movement and account for viewport size.
-   Disable or reduce parallax for reduced-motion preferences.
-   Avoid scroll hijacking.
-   Keep native scrolling and touch behavior reliable.

### 6.5 Mobile gyroscope

Gyroscope parallax may be used as an optional enhancement: - Never
require motion/orientation permission to use the site. - Request
permission only after an explicit user gesture on platforms that require
it. - Explain the benefit before requesting permission. - Provide a
no-gyro fallback. - Clamp and smooth sensor input. - Avoid unexpected
movement and battery drain. - Respect reduced-motion settings. - Test
real devices, not just desktop emulation.

## 7. Responsive and mobile-first engineering

Responsive design is a separate composition exercise, not desktop
shrinkage. - Define breakpoints from content needs, not device marketing
categories. - Design narrow screens intentionally. - Reorder content
based on priority. - Replace hover-only interactions with touch-friendly
alternatives. - Keep tap targets comfortable. - Avoid horizontal
overflow. - Make navigation, forms, dialogs, tables, and toolbars usable
on touch. - Account for safe areas and mobile browser chrome. - Avoid
fixed elements that cover important content. - Keep typography readable
and line lengths appropriate. - Ensure sticky and parallax behavior does
not become annoying on mobile. - Test at least one narrow phone, one
larger phone, tablet, and desktop. - Test portrait and landscape where
the experience warrants it.

## 8. Accessibility and inclusive behavior

Accessibility is a baseline engineering requirement: - Use semantic
landmarks and heading order. - Use buttons for actions and links for
navigation. - Ensure keyboard access to all functionality. - Provide
visible focus indicators. - Label inputs and communicate validation
errors. - Give meaningful alternative text to informative images. - Hide
decorative imagery from assistive technology. - Maintain sufficient
contrast. - Do not communicate status through color alone. - Support
reduced motion. - Avoid keyboard traps. - Ensure dialogs, menus, and
popovers manage focus correctly. - Respect zoom and text resizing. -
Test with keyboard-only navigation and screen-reader semantics when
possible.

Do not sacrifice accessibility to preserve a visual trick.

## 9. Frontend architecture and code quality

### 9.1 Stack selection

Inspect the repository and retain its existing architecture unless there
is a concrete reason to change it. Common tools that may be
appropriate: - React and TypeScript. - Next.js or Vite depending on
routing, rendering, and deployment needs. - Tailwind CSS v4 when already
used or appropriate. - CSS Modules or well-structured CSS when they
offer better control. - React Three Fiber / Three.js for purposeful
3D. - GSAP, Framer Motion, Lenis, and React Bits for selected motion
needs.

Do not force this stack into every project. Do not replace a working
stack just to match this list.

### 9.2 Component design

-   Build components around coherent responsibilities.
-   Keep components small enough to understand, but do not split every
    wrapper into a component.
-   Extract shared components when repetition is meaningful.
-   Avoid giant components containing unrelated workflows.
-   Keep state as local as practical.
-   Use explicit types and avoid `any` unless justified.
-   Separate domain logic from visual presentation.
-   Avoid duplicate sources of truth.
-   Use stable keys and predictable state transitions.
-   Keep side effects controlled and clean them up.
-   Avoid unnecessary global state.

### 9.3 Styling

-   Use design tokens and semantic class names.
-   Avoid one-off arbitrary values when a token should exist.
-   Keep responsive styles understandable.
-   Avoid specificity wars and `!important` patches.
-   Do not globally override styles to fix a local component.
-   Avoid duplicated CSS and conflicting utility classes.
-   Keep themes explicit and scoped.
-   Verify dark/light variants rather than assuming they work.

### 9.4 State and data

-   Use real application data and existing APIs.
-   Do not invent successful API responses.
-   Handle loading, empty, stale, offline, unauthorized, and error
    states where relevant.
-   Preserve user input during recoverable failures.
-   Make optimistic updates reversible when possible.
-   Keep formatting, units, currency, and timestamps consistent.
-   Do not present mock data as live data.
-   Clearly label demo content.

### 9.5 Dependencies

Before adding a dependency: 1. Check whether the capability already
exists. 2. Check bundle size and maintenance status. 3. Check
compatibility with the current framework. 4. Consider accessibility and
mobile behavior. 5. Decide whether the dependency materially improves
the result.

Avoid dependency sprawl and multiple libraries solving the same problem.

## 10. Performance engineering

Performance is part of design quality. - Establish a performance budget
appropriate to the product. - Optimize the critical rendering path. -
Split routes and defer non-critical code. - Lazy-load below-the-fold
imagery and heavy 3D scenes. - Use responsive images and modern formats
(and KTX2/Basis Universal or sized WebP texture compression plus
Draco/Meshopt mesh compression for 3D assets). - Set image dimensions to
prevent layout shift. - Avoid unnecessary client-side JavaScript. -
Minimize rerenders and expensive calculations. - Avoid large synchronous
tasks on the main thread. - Use transforms, opacity, and GPU-composited
`clip-path` for animation where possible. - Implement adaptive rendering
quality (capped DPR and tiered shadow/shader/postprocessing complexity)
so desktop, mobile, and lower-end GPUs stay responsive. - Enforce
GPU-aware particle limits and use instanced rendering (`InstancedMesh`)
for repeated 3D objects. - Keep postprocessing efficient (single merged
pass, selective bloom, disabled DoF/composer on low-tier devices). -
Provide deliberate mobile fallback experiences and reduced-motion
alternatives. - Avoid unbounded particle systems and continuously
running canvases. - Clean up observers, listeners, timers, GSAP
contexts, and WebGL resources (geometries, materials, textures, render
targets). - Test on mid-range hardware and throttled networks. - Inspect
bundle size and Core Web Vitals when tools are available.

Do not optimize by blindly removing all visual quality. Profile first,
then target the actual bottleneck.

## 11. Content and copywriting

-   Write for the user's task, not for a pitch deck.
-   State what the product does in concrete language.
-   Use specific labels: "Create project", "Review changes", "Export
    CSV".
-   Make CTA outcomes obvious.
-   Keep labels concise and consistent.
-   Explain technical concepts at the point where they matter.
-   Avoid fake urgency, empty superlatives, and vague promises.
-   Use realistic sample content if demo data is necessary.
-   Ensure empty states explain what is missing and what to do next.
-   Error messages should explain the problem and the recovery path.

## 12. Signature experience patterns

Use only when they fit the product.

### Editorial and cinematic storytelling

-   Build a clear sequence of scenes or sections.
-   Use scroll to reveal relationships, not to hide basic navigation.
-   Maintain a readable narrative rhythm.
-   Use sticky moments sparingly and provide a sensible mobile version.
-   Use transitions to connect related content.
-   Keep the user in control.

### Premium developer tools

-   Prioritize workspace clarity and speed.
-   Make navigation, search, session context, and primary actions
    predictable.
-   Keep code or detailed artifacts in the appropriate workspace pane
    rather than flooding conversational surfaces when the product's
    information architecture separates them.
-   Make file changes, execution, approvals, errors, and progress
    visible.
-   Support keyboard shortcuts and command discovery.
-   Make panels resizable/collapsible only when that genuinely improves
    workflow.
-   Keep every panel's purpose clear; avoid showing every possible
    metric at once.
-   Use a restrained palette and highly legible typography.
-   Do not imitate a competitor's UI blindly.

### Portfolio / project gallery

-   Treat the portfolio as a curated exhibition, not a generic resume
    template.
-   Make the work itself the central content.
-   Use project-specific descriptions, outcomes, role, stack, and
    evidence.
-   Keep navigation and contact access obvious.
-   Use a distinctive visual concept that supports the work.
-   Give each project enough breathing room.
-   Do not bury project details beneath effects.

## 13. Portfolio-specific direction from prior decisions

When working on the user's portfolio, preserve these known creative
requirements unless the user explicitly changes them:

### Identity and content

-   Display name: **Gokulraj**, not "misox" as the visible identity.
-   Portfolio content should include About, Education, Projects, Skills,
    Achievements, Research, Experience, and Contact.
-   Projects include GATEKEEP.AI, PrivacyFirewall, and Risk It Later,
    with ShopOps AI, Prism Sling, Flowgrid, and AgentGuard treated as
    separate experimental projects where relevant.
-   Research status should be described as ongoing research when that is
    the accurate status.
-   Do not invent awards, metrics, job titles, or project outcomes.

### Visual direction

The latest redesign direction is a premium, light "snow museum" / winter
gallery: - A calm, bright snow-gallery environment. - Reflective tiled
floor and subtle snow texture. - Controlled atmospheric smoke or mist. -
A small wandering penguin as a restrained environmental detail. - A
distinctive Gokulraj wordmark with carefully controlled glow/flicker. -
A large background "Gokulraj" treatment with restrained electrical
sparkle and falling pink leaves where appropriate to the composition. -
The hero must belong to the same gallery world, not feel like an
unrelated generic hero. - Keep text concise and let the projects carry
the story. - A special cursor treatment may be limited to the hero; do
not make the entire site difficult to use. - Mobile needs a deliberately
optimized composition and reduced effects. - Project pages should have
their own project-specific visual identity. Do not automatically carry
the seasonal moving background into every project page.

Older portfolio requirements remain useful only where compatible with
the latest direction: - 3D parallax across the hero and regular sections
where it adds value. - Mobile gyro parallax as an optional,
permission-aware enhancement. - Three.js / React Three Fiber, GSAP
ScrollTrigger, Lenis, Barba, and selected React Bits effects where
appropriate. - Cinematic camera waypoints can be used when the story
requires a camera journey. - Prefer web-native libraries and existing
assets over unnecessary new GLB models. - The final "wave hi"
interaction should trigger when the user reaches or activates the final
section, not only on a page refresh. - Use meaningful origin-based
interactions, restrained stagger, tactile feedback, and interruptible
motion.

These are project-specific requirements, not universal defaults for
every website.

## 14. QA checklist

Do not mark the work done until the applicable checklist has been
checked.

### Visual

-   [ ] The visual concept is distinct and product-specific.
-   [ ] No generic AI-slop patterns were added by default.
-   [ ] Typography hierarchy is deliberate and consistent.
-   [ ] Color has a clear semantic purpose.
-   [ ] Spacing, alignment, and content widths are consistent.
-   [ ] Real content fits without awkward wrapping or clipping.
-   [ ] Empty space is intentional, not an unfinished layout.
-   [ ] Imagery and graphics explain or enrich the experience.

### Interaction

-   [ ] Every visible button works.
-   [ ] Every link goes to the correct destination.
-   [ ] Menus, dialogs, tabs, inputs, and forms work.
-   [ ] Loading, success, empty, disabled, and error states exist where
    needed.
-   [ ] Keyboard navigation works.
-   [ ] Focus and hover states are visible.
-   [ ] No interaction is hover-only on touch devices.
-   [ ] No accidental double submission or stuck loading state.
-   [ ] Destructive actions have appropriate confirmation or undo.

### Responsive

-   [ ] Narrow mobile layout is intentionally designed.
-   [ ] No horizontal overflow.
-   [ ] Touch targets are usable.
-   [ ] Navigation and forms work on mobile.
-   [ ] Sticky elements do not cover content.
-   [ ] 3D and motion degrade gracefully.
-   [ ] Orientation and safe-area behavior are acceptable.

### Accessibility

-   [ ] Semantic structure and labels are correct.
-   [ ] Contrast is sufficient.
-   [ ] Reduced motion is supported.
-   [ ] Keyboard focus is clear.
-   [ ] Images have appropriate alt behavior.
-   [ ] Status is not communicated by color alone.

### Engineering

-   [ ] No new console errors.
-   [ ] No TypeScript errors.
-   [ ] No broken imports or missing assets.
-   [ ] No memory leaks from listeners, observers, GSAP contexts, or 3D
    resources (geometries, materials, textures, render targets).
-   [ ] Section transitions are reversible, interruptible, free of
    scroll hijacking, and degrade cleanly under `prefers-reduced-motion`.
-   [ ] If 3D is used, geometry, materials, shadows, particles, and
    postprocessing meet Section 22 quality and adaptive GPU-tier
    budgets, with a verified static/mobile fallback.
-   [ ] Build and relevant tests pass.
-   [ ] Performance has been checked on realistic hardware.
-   [ ] Existing functionality has not regressed.

## 15. How to report work

At completion, provide a concise, honest report: 1. What changed. 2.
Important design and architecture decisions. 3. Which interactions and
responsive states were implemented. 4. Tests and build commands actually
run, with results. 5. Known limitations or unverified behavior. 6. Files
or major components changed.

Never say "fully tested" if only the homepage was opened. Never say "all
buttons work" without testing them. Never hide incomplete work behind
polished language.

------------------------------------------------------------------------

# Master Prompt: Build or Redesign a Frontend Without AI Slop

Copy this prompt into your coding agent. Attach this skill as its
frontend skill/instruction file.

## ROLE

You are a principal frontend engineer, award-level digital creative
director, product designer, interaction designer, motion specialist, and
ruthless QA engineer.

Your job is to create a production-ready frontend that has a strong
visual identity, excellent usability, purposeful motion, responsive
behavior, and clean engineering. You are not here to generate a generic
AI dashboard or a Dribbble-only concept. You must build a real product
experience.

Follow the `frontend-craft-director` skill.md as a binding quality
standard.

## PROJECT CONTEXT

Project/repository: inspect the current workspace.

Primary goal: understand the existing product and improve or build the
frontend around its real user journey.

Target audience: infer from the product, repository, documentation, and
existing content. If a critical business decision cannot be inferred,
ask one focused question rather than inventing it.

Constraints: - Preserve the existing stack and working functionality. -
Do not fabricate product data, integrations, backend behavior, or
metrics. - Do not replace working architecture without a documented
reason. - Do not add dependencies without evaluating their necessity. -
Do not leave dead buttons, fake links, placeholder sections, or
unimplemented controls. - Do not expose implementation code in
user-facing product surfaces unless the product explicitly requires a
code editor or code view.

## STEP 1: RECONNAISSANCE

Before editing: 1. Inspect the complete project structure. 2. Identify
framework, language, package manager, routing, styling, state
management, animation, 3D, and component libraries. 3. Read package
manifests, app entry points, route definitions, design tokens, and
relevant components. 4. Run the current app if possible and inspect its
actual UI. 5. Identify existing features, working flows, broken
behavior, dead controls, responsive issues, visual inconsistencies,
console errors, and performance risks. 6. Identify backend/API contracts
and preserve them. 7. Create a short implementation plan based on actual
findings.

Do not make assumptions from filenames alone. Inspect the
implementation.

## STEP 2: CREATIVE DIRECTION

Follow the 7-step Pre-Implementation Agent Decision Protocol
(Section 23) before coding. Create a project-specific design thesis and
decide: - The product, audience, visual metaphor, and emotional tone. -
Typography system. - Color palette and semantic tokens. - Surface and
material language. - Grid, spacing, and layout rhythm. - Image and
graphic direction. - Interaction language. - Section relationships and
natural transition opportunities (`section-transition-direction`,
Section 21): select only the specific techniques (from 01–07) that serve
narrative continuity—never force all seven onto one site. - Motion
language. - Whether 3D actually adds genuine value, and if so, which
production techniques (from 01–09 in `cinematic-3d-art-direction`,
Section 22) fit the materials, lighting, geometry, and rendering plan. -
Explicit performance budget and mobile/reduced-motion fallbacks. - How
the design recomposes on mobile.

Do not default to blue-purple gradients, glass cards, glowing borders,
giant blobs, generic dashboard tiles, cheap faceted 3D primitives, or a
dark theme. Do not copy a reference literally. Extract its design
principles and create a coherent identity for this product.

Before implementing, state the design thesis, selected (and rejected)
transition/3D techniques, performance budget, and key trade-offs in a
concise plan.

## STEP 3: DESIGN THE REAL USER JOURNEY

Map the primary workflow from entry to completion.

For each screen, identify: - User intent. - Primary action. - Supporting
information. - Secondary actions. - Loading state. - Empty state. -
Success state. - Error state. - Disabled state. - Mobile behavior.

Prioritize the primary workflow. Do not display every possible setting,
metric, panel, or feature simultaneously. Use progressive disclosure and
contextual actions.

## STEP 4: BUILD THE DESIGN SYSTEM

Create or refine: - Semantic color tokens. - Typography scale. - Spacing
scale. - Layout/container widths. - Surface hierarchy. - Borders and
radii. - Shadow/elevation rules. - Focus and interaction states. -
Motion durations and easing. - Responsive breakpoints.

Use consistent tokens rather than arbitrary styling. Make the system
flexible enough for real content without turning every component into a
configurable monster.

## STEP 5: IMPLEMENT THE EXPERIENCE

Build in complete, testable slices.

Requirements: - Semantic, accessible HTML. - Strong TypeScript types
where applicable. - Reusable components based on real repetition. -
Clean separation of data, state, and presentation. - Real application
data and real actions. - Complete loading, empty, error, success, and
disabled states. - Consistent navigation and interaction patterns. -
Clear user feedback for async actions. - Responsive layouts designed for
touch and keyboard. - No placeholder buttons or fake functionality.

Every visible control must have a verified behavior. If a backend action
is unavailable, do not pretend it succeeded. Provide a truthful disabled
or explanatory state.

## STEP 6: MOTION, SECTION TRANSITIONS, AND INTERACTION

Treat section transitions as core art direction (Section 21,
`section-transition-direction`) and make interactions feel responsive
and tactile: - Connect related sections intentionally (choose only what
fits from Animated Edges, Fullscreen Takeover, Seamless Blend,
Typography Zoom, Expanding Panel, Push-back Effect, or Shared Elements;
use clean spacing for ordinary utility boundaries). - Prefer
scroll-linked (`scrub`) animations when driven by scrolling. - Keep
every animation interruptible and reversible. - Use origin-based
transitions, calibrated easing/timing, and restrained stagger (fade
grouped overlapping elements together). - Use squash/stretch sparingly.
- Support touch, mouse, and keyboard equally; never trap focus or rely
on hover alone. - Avoid scroll hijacking, layout shifts (CLS), and
horizontal overflow (use `overflow-x: clip` where sticky sections
exist). - Select tools deliberately: CSS/SVG masks and `clip-path`,
GSAP + ScrollTrigger/Flip, Framer Motion, WebGL/GLSL, Theatre.js,
Lenis, Barba, or React Bits only when each has a clear non-overlapping
role. - Respect `prefers-reduced-motion` with a complete usable
fallback.

Do not animate every element. Motion must communicate a relationship or
state change.

## STEP 7: CINEMATIC 3D AND PARALLAX

Evaluate whether 3D genuinely improves the experience before adding
WebGL.

If 3D is warranted, apply **Section 22 (`cinematic-3d-art-direction`)**
to deliver production-quality scenes rather than generic AI primitives:
- Use Three.js / React Three Fiber, Drei utilities, procedural geometry
and PBR materials, custom GLSL, Theatre.js, and postprocessing only
where each earns its cost. - Select only the concepts needed from
silhouette-calibrated geometry, bevel + subdivision, procedural
component modeling, calibrated PBR maps + studio IBL, realistic glass
transmission, selective HDR emissive lighting, grounded soft/contact
shadows, GPU-budgeted particles, and calibrated DoF + selective bloom +
ACESFilmic color grading. - Use CSS perspective/masks for lightweight
depth when full WebGL is unnecessary. - Use GSAP ScrollTrigger for
coordinated scroll narratives and subtle parallax across selected
sections. - Consider optional mobile gyroscope input only with explicit
permission and a complete fallback. - Engineer performance from line
one: lazy-load scenes, implement adaptive rendering quality and capped
DPR, enforce GPU-aware particle limits, use texture/mesh compression
(KTX2/Draco), use `InstancedMesh` for repeated geometry, keep
postprocessing efficient and tier-gated, pause offscreen/hidden
rendering, dispose all GPU resources, and provide art-directed
mobile/static/reduced-motion fallbacks. - Keep essential content and
controls independent of WebGL.

Do not add a heavy scene just to satisfy a 3D requirement. Do not leave
unbeveled boxes, flat plastic materials, floating ungrounded shadows,
square particles, or blown-out bloom. A technically restrained,
well-crafted scene is the target.

## STEP 8: RESPONSIVE RECOMPOSITION

Do not simply stack desktop columns.

For mobile: - Reconsider hierarchy and content order. - Simplify
navigation. - Replace hover interactions. - Adjust typography and line
length. - Rework sticky sections and shorten or simplify pinned section
transitions. - Reduce parallax, particle counts, postprocessing, and 3D
complexity (or swap to the art-directed static fallback). - Preserve the
product's visual identity. - Prevent overflow and content clipping. -
Test real touch interactions.

## STEP 9: PERFORMANCE AND ACCESSIBILITY

Check: - Initial load and route-level code splitting. - Image
optimization, texture/mesh compression, and zero layout shift. -
JavaScript bundle and unnecessary dependencies. - Main-thread work,
compositor-safe animation, and scroll transition smoothness. - WebGL/GPU
memory, adaptive quality tiering, draw calls, particle caps, and
resource disposal lifecycle. - Keyboard navigation and focus visibility
(including across pinned or shared-element transitions). - Semantic
labels. - Contrast (including over photographic takeovers and blended
seams). - Reduced motion. - Zoom and text resizing. - Mobile network and
mid-range/low-end GPU behavior.

Profile actual problems before optimizing. Do not trade away usability
for visual effects.

## STEP 10: REAL QA, NOT ASSUMPTIONS

Run the app. Inspect it.

Test: - Every route. - Every visible button and link. - Every menu,
modal, tab, form, and input. - Every section transition scrolling
forward, scrolling backward, interrupted mid-flight, and via keyboard
Tab/anchor links. - Every 3D scene's loading state, offscreen pause,
mobile tier/fallback, and WebGL-unavailable fallback. - Loading, empty,
success, error, and disabled states. - Keyboard-only interaction. -
Reduced-motion behavior. - Mobile touch behavior. - Desktop, tablet, and
narrow mobile widths. - Browser console and terminal output. -
Typecheck, lint, tests, and production build where available.

Fix the root cause of each issue. Re-test after fixes.

## STEP 11: FINAL DESIGN REVIEW

Review the result like a strict creative director: - Does it look
specific to this product? - Is the primary action immediately
understandable? - Does the hierarchy work without animation? - Do
section transitions feel like connected scenes rather than stacked
blocks or a gimmick showcase? - If 3D is present, does it read as
production-grade craft (materials, bevels, shadows, lighting, color
grading) rather than cheap geometry? - Is every effect earning its
place? - Is the typography distinctive but readable? - Is the content
real and useful? - Are there too many cards, borders, gradients, or
pills? - Does mobile feel intentionally designed? - Does the experience
remain fast on mid-range and mobile GPUs? - Can a keyboard user complete
the main workflow? - Do all visible controls actually work?

If the answer is no, refine before declaring completion.

## FINAL RESPONSE FORMAT

Report: - Design direction chosen. - Section transition and 3D decisions
(including what was intentionally omitted and why). - Main UX
improvements. - Main components and flows implemented. - Performance
budget, adaptive quality tiers, and static/mobile/reduced-motion
fallbacks. - Responsive and accessibility work. - Tests actually run and
their results. - Remaining issues or limitations.

Be precise. Do not claim unverified success.

## FINAL RULE

Do not optimize for looking like an AI-generated website. Optimize for
looking like a real product with a clear point of view, built by a team
that understands design, engineering, and the people using it.

# 16. Additional high-priority visual direction rules

These rules extend the core skill and are mandatory when relevant to the
project. They do not override product usability, accessibility, or
existing project constraints.

## 16.1 Photography-led hero composition

When a project uses a photographic hero or portrait: - Make the
subject/photo substantially larger than a typical template hero. The
image should carry the composition, not sit as a tiny thumbnail beside a
wall of text. - Let the title interact with the photograph. Where
composition and legibility allow, layer the title behind the subject
using intentional foreground masking or layered image treatment. - The
subject must remain visually dominant and recognizable. Never obscure
the face or important subject details with typography. - Sample the
palette from the actual photograph and derive a restrained set of
related hues. Keep shades within a coherent hue family unless the image
itself justifies an accent. - Use a subtle halftone treatment derived
from the photograph or its tonal structure. Halftone is a texture
treatment, not a replacement for the image and not a random overlay. -
Keep text contrast reliable. Add a localized scrim, mask, or alternate
text placement when necessary rather than sacrificing readability. - Use
real supplied/project imagery where available. Do not replace it with
random web imagery, generic stock photos, or invented visual assets. -
Make responsive crops intentional. Reposition the subject, title, and
mask independently for mobile rather than simply shrinking the desktop
composition.

## 16.2 3D must come from the visual material

Use 3D only when it grows naturally from the product's imagery, subject,
material, or story. - Derive depth from the actual photo, product
object, typography, surface, or environment. - Prefer displacement,
depth maps, image planes, layered masks, material response, and subtle
camera movement that preserve the source subject. - Do not add random
floating shapes, abstract blobs, generic spheres, cubes, rings, or
decorative geometry just to claim the page is 3D. - Do not fetch
unrelated web images or assets to decorate a supplied-photo
experience. - Do not invent a 3D object when the real image can provide
the depth. - If the source image cannot support meaningful 3D, use
restrained 2D depth, masking, lighting, and parallax instead. - Preserve
the original subject's proportions and recognizable features. - Provide
a static fallback and reduced-motion behavior. - Keep text, controls,
and navigation readable and stable above the scene.

## 16.3 OTP / verification screen reference

When implementing an OTP or verification screen inspired by the supplied
reference: - Use a large, calm, light-colored rounded panel over a
full-bleed photographic background. - Keep the background photo visible
around the panel edges so the screen retains context and depth. - Center
a concise, prominent title such as "Enter the code", followed by a
smaller delivery destination line. - Use individual, evenly sized code
cells with clear spacing, a subtle border, soft tinted shadow, and
strong readable numerals. - The input must be a real accessible
one-time-code input. Support paste of the full code, automatic focus
progression, backspace navigation, keyboard entry, and mobile OTP
autofill where supported. - Do not make six decorative boxes that cannot
accept input. - Provide clear focus, filled, invalid, expired,
verifying, and success states. - On invalid input, use a brief,
restrained error shake and a clear error message. Do not shake
continuously or rely on motion alone. - On successful verification,
transition from loading to success with a clear visual confirmation. -
Use subtle animated color/light accents inspired by the source image's
palette and corner treatments. Keep these secondary to the code entry
task. - The animation should feel polished and calm, not like a noisy
neon demo. - Ensure the full screen adapts to short mobile viewports and
safe areas without vertical clipping or horizontal scrolling. - Respect
reduced motion and provide a fully usable no-animation path.

## 16.4 Composition and detail rules

-   Use fewer visible alignment lines. Do not draw borders, dividers, or
    grid lines everywhere. Establish alignment through spacing,
    grouping, and typography first.
-   Keep buttons on one line when the label reasonably fits. Use
    responsive sizing or a deliberate compact label before allowing
    awkward wrapping. Never clip button text.
-   Make highlights visibly emerge from the surface through controlled
    contrast, edge light, or material separation. Avoid generic glow
    around everything.
-   Use eased gradients with smooth transitions and a clear
    lighting/material rationale. Avoid abrupt color bands and gratuitous
    gradient backgrounds.
-   Keep all shades within the same hue family for a coherent surface
    system. Introduce a contrasting hue only when it has a clear
    semantic or brand purpose.
-   Tint shadows toward the surface or accent color instead of
    defaulting to dirty neutral black shadows. Keep shadows subtle and
    physically plausible.
-   Fade overlapping elements as a coordinated group when they form one
    visual unit. Avoid unrelated stagger timing that makes a grouped
    composition feel disconnected.
-   Use hanging/opening quotation marks in editorial quote layouts where
    appropriate. Align the quote marks optically, not mechanically
    inside the text block.
-   Use slashed-zero numerals in code or technical data displays when
    the chosen typeface supports it and ambiguity between zero and the
    letter O matters. Do not force slashed zeros into ordinary prose.
-   Use full viewport sections with `svh`-aware sizing where appropriate
    (for example `min-height: 100svh`), while accounting for browser
    chrome, safe areas, and content that may exceed the viewport. Do not
    lock content into a fixed height that clips it.
-   Use urgency in words only when it reflects a real deadline, risk, or
    time-sensitive state. Never manufacture scarcity or pressure.
-   Keep typography comfortably readable. Avoid thin, tiny text for
    essential information. Metadata may be smaller, but it must remain
    legible and accessible.
-   Preserve the focus ring. Never remove keyboard focus styling to make
    the interface look cleaner. Design a focus treatment that belongs to
    the visual system.
-   Use the existing project design system. Extend its tokens
    deliberately instead of introducing a competing palette, radius
    scale, spacing system, or component language.
-   Avoid unnecessary alignment guides and decorative separators. Let
    whitespace do more work.

## 17. Interaction pattern library

The following interaction patterns are a reusable library, not a mandate
to put all twenty on every page. Select patterns that naturally fit the
product's real tasks. Every chosen pattern must be implemented,
accessible, responsive, and tested.

1.  **Like Burst**: A like/favorite action gives a brief, localized
    burst or particle response. Update the actual state immediately,
    expose the selected state accessibly, and avoid excessive particles.
2.  **Toggle Switch**: Use a semantic, keyboard-operable switch with
    clear on/off labels or context. The visual thumb and track must
    reflect the actual state.
3.  **Checkbox Strike**: When a task checkbox is selected, strike
    through its associated task label with a restrained transition.
    Preserve readable contrast and expose checked state semantically.
4.  **Add to Cart**: Update the real cart state, quantity, and feedback.
    Prevent accidental duplicate additions and communicate errors or
    unavailable stock honestly.
5.  **Pull to Refresh**: Use only where refresh is a meaningful mobile
    interaction. Preserve native scrolling, provide a visible
    threshold/progress state, support an accessible refresh alternative,
    and announce completion.
6.  **Swipe to Delete**: Provide swipe affordance on touch devices, but
    also expose a keyboard-accessible menu/action. Confirm or offer undo
    for destructive actions. Never make swipe the only way to delete.
7.  **Loading to Success**: Transition a real asynchronous action from
    idle to loading to success or error. Prevent duplicate submissions
    and never display success before the operation succeeds.
8.  **Star Rating**: Support pointer, touch, and keyboard selection,
    with clear labels and a readable selected value. Distinguish
    interactive rating input from display-only ratings.
9.  **Bookmark Save**: Toggle and persist the saved state when
    persistence is promised. Give clear feedback and expose the state to
    assistive technology.
10. **Copy Link**: Copy the actual canonical URL or intended share
    target. Show success or failure feedback and provide a fallback if
    clipboard access is unavailable.
11. **Tab Bar Slide**: Animate the active indicator between tabs while
    preserving semantic tab behavior, keyboard navigation, and immediate
    content updates.
12. **Segmented Control**: Use for a small set of mutually exclusive
    options. Clearly indicate the selected option and ensure the control
    works without animation.
13. **Number Stepper**: Support increment/decrement, min/max
    constraints, direct value entry when useful, disabled boundary
    states, and accessible labels.
14. **Password Reveal**: Provide a show/hide control that does not clear
    the password, maintains focus, and exposes its state accessibly.
15. **Error Shake**: Use a short, localized shake to reinforce an error
    state. Pair it with clear text and do not use it as the only error
    signal. Respect reduced motion.
16. **Toast Drop**: Show concise, non-blocking feedback with sensible
    placement, duration, stacking, dismissal, and screen-reader
    announcement. Do not hide critical errors in a transient toast.
17. **Progress Ring**: Reflect real progress or a clearly labeled
    indeterminate state. Include a textual value or accessible name and
    avoid false precision.
18. **Accordion Expand**: Support keyboard operation, semantic expanded
    state, clear affordance, and predictable single/multiple-open
    behavior.
19. **Send Message**: Support input validation, sending state, success,
    failure, retry, and duplicate-submit prevention. Preserve unsent
    text after recoverable failures.
20. **Long Press Menu**: Use only where it is discoverable and useful.
    Provide an equivalent visible menu action for mouse, keyboard, and
    assistive technology users. Do not hide essential actions behind
    long press alone.

### Interaction implementation contract

For each chosen pattern, define: - Trigger and input method. - Actual
state change or operation. - Immediate visual feedback. - Loading,
success, and failure behavior. - Keyboard and screen-reader behavior. -
Touch behavior. - Reduced-motion behavior. - Undo/recovery behavior when
appropriate.

Do not implement a visual imitation of an interaction without the
underlying behavior.

## 18. Website-wide completion and hygiene checklist

Run this checklist for every website or multi-page frontend. Treat it as
a real audit, not a list to claim complete without evidence.

### Navigation and links

-   [ ] Remove horizontal scrolling at every supported viewport.
-   [ ] Find and fix broken internal and external links.
-   [ ] Add a functional mobile navigation menu.
-   [ ] Remove unused or misleading navigation items.
-   [ ] Make the logo clickable and route it to the expected home/root
    destination.
-   [ ] Make phone numbers clickable using `tel:` when a phone number is
    displayed as contact information.
-   [ ] Make email addresses clickable using `mailto:` when displayed as
    contact information.
-   [ ] Verify footer links and destinations.
-   [ ] Verify all navigation states, active states, and keyboard
    behavior.
-   [ ] Add a custom 404 page with a useful recovery path.

### Metadata and sharing

-   [ ] Give every route a meaningful, unique page title.
-   [ ] Add a useful meta description to every indexable page.
-   [ ] Add appropriate Open Graph and social preview metadata.
-   [ ] Provide a real preview image with correct dimensions and a valid
    public URL.
-   [ ] Add a favicon and verify it loads.
-   [ ] Add canonical URLs where appropriate.
-   [ ] Use appropriate robots directives and sitemap behavior for the
    project.
-   [ ] Do not reuse the same generic title and description across every
    route.

### Content and trust

-   [ ] Remove placeholder text, lorem ipsum, fake labels, and
    unfinished copy.
-   [ ] Remove unused navigation and obsolete content.
-   [ ] Fix the copyright year dynamically or set the correct current
    year at build/runtime.
-   [ ] Check phone, email, address, and contact details for accuracy.
-   [ ] Do not invent claims, awards, metrics, customer logos, or
    testimonials.
-   [ ] Add meaningful success messages for completed actions.
-   [ ] Add clear error messages with recovery guidance.
-   [ ] Ensure empty and loading states explain what is happening or
    what to do next.

### Responsive and viewport behavior

-   [ ] Fix mobile overflow and horizontal scrolling, including overflow
    caused by long words, tables, code, images, canvases, and
    fixed-width components.
-   [ ] Optimize every page for mobile, not just the homepage.
-   [ ] Test navigation, dialogs, menus, forms, tables, and interactive
    widgets on touch devices.
-   [ ] Use `svh`-aware full-screen layouts where appropriate.
-   [ ] Respect safe areas and mobile browser chrome.
-   [ ] Ensure no fixed or sticky element blocks content or controls.
-   [ ] Verify landscape and short-height viewports when relevant.
-   [ ] Do not globally hide overflow as a superficial fix if it clips
    real content. Find and correct the offending layout.

### Media and performance

-   [ ] Compress and appropriately size images.
-   [ ] Use modern image formats when supported and appropriate.
-   [ ] Provide width/height or aspect ratios to prevent layout shift.
-   [ ] Lazy-load non-critical below-the-fold media.
-   [ ] Avoid loading full-resolution assets when a smaller responsive
    variant is enough.
-   [ ] Verify animation performance at 24 frames per second or better
    on the target device; aim for 60 FPS for ordinary interface motion
    when feasible.
-   [ ] If a complex effect cannot maintain the target, simplify or
    provide a lower-cost fallback.
-   [ ] Check that video, canvas, and 3D scenes do not overwhelm mobile
    CPU/GPU or battery.

### Functional QA

-   [ ] Fix every broken button.
-   [ ] Verify all visible controls perform the action their labels
    promise.
-   [ ] Verify form validation and submission.
-   [ ] Verify success, error, loading, disabled, and empty states.
-   [ ] Verify copy/share behavior and clipboard fallback.
-   [ ] Verify all external destinations and mail/phone actions.
-   [ ] Verify no accidental duplicate submissions.
-   [ ] Verify no dead-end navigation.
-   [ ] Verify browser back/forward behavior.
-   [ ] Check console, network, and build output for errors.

## 19. Final design-system consistency pass

Before delivery, compare the whole interface against the existing design
system.

-   [ ] All shades in a component family follow a coherent hue
    relationship.
-   [ ] Buttons stay on one line where their labels reasonably fit;
    responsive layouts never clip them.
-   [ ] Gradients are eased and intentional.
-   [ ] Shadows are subtly tinted to their surfaces or accent hues.
-   [ ] Focus rings remain visible and use the design system.
-   [ ] Essential text is not thin or too small.
-   [ ] Highlights visibly separate from their surfaces without turning
    into universal glow.
-   [ ] Overlapping elements that form one composition fade as a
    coordinated group.
-   [ ] Quote marks hang/align optically in editorial quote treatments.
-   [ ] Code typography uses a legible technical face; enable slashed
    zero where supported and useful.
-   [ ] Full-screen sections use viewport units that behave correctly on
    mobile.
-   [ ] There is no horizontal scrolling.
-   [ ] The design uses the existing tokens and component language
    rather than introducing accidental inconsistencies.
-   [ ] Decorative alignment lines, borders, and dividers have been
    reduced to the minimum needed for structure.

## 20. Priority order when requirements conflict

Resolve trade-offs in this order: 1. Correct functionality and data
integrity. 2. Accessibility and user control. 3. Content clarity and
task completion. 4. Responsive reliability. 5. Performance and
stability. 6. Visual identity and art direction. 7. Decorative polish.

A visual effect must never break a real task. A mobile layout must never
be sacrificed for a desktop composition. A reference image is
inspiration for composition and treatment, not permission to ignore
accessibility or usability.

## 21. Module: `section-transition-direction` (Cinematic Section Transitions)

Section transitions are a core part of website art direction. Adjacent
sections should feel like **connected scenes in a continuous visual
experience**, not independent horizontal rectangles stacked vertically.
All rules in this module operate strictly under Section 20's priority
order.

For full React/TypeScript, GSAP `ScrollTrigger`/`Flip`, Framer Motion,
SVG mask, and GLSL code patterns, consult
[`references/section-transition-direction.md`](./references/section-transition-direction.md).

### 21.1 The 7 section transition techniques

Select only the techniques (typically 1–3 per site) that genuinely
express the narrative or functional relationship between adjacent
sections. Ordinary utility sections should transition with clean spacing
and surface hierarchy alone.

1.  **01. Animated Edges**: Replace straight horizontal dividers with
    organic or material-driven boundaries—bubble morphs, pixel
    displacement, liquid edges, or crisp diagonal reveals—using SVG
    masks, CSS `clip-path`, or localized Canvas/WebGL shaders. The edge
    geometry must match the section's visual identity, keep decorative
    layers `aria-hidden="true"`, reserve safe padding so content never
    collides with the curve, and avoid full-document SVG displacement
    filters that drop mobile FPS.
2.  **02. Fullscreen Takeover**: An image, video, or visual focal
    element inside Section A expands smoothly during scrolling until it
    occupies the full viewport (`100vw × 100svh`), becoming Section B's
    hero or background with uninterrupted continuity. Animate
    compositor-friendly `clip-path: inset(... round ...)` or `transform:
    scale()` rather than `width`/`height`, keep pin distance concise
    (`+=65%` to `+=115%`), maintain focal framing, and ramp a localized
    contrast scrim before revealing Section B's copy.
3.  **03. Seamless Blend**: Dissolve section seams through gradual
    visual blending—cloud-like masks, atmospheric mist overlays, eased
    multi-stop `oklch` fades (6–8 stops to eliminate banding), shared
    grain/texture continuity, and lighting temperature shifts. Avoid
    abrupt cuts and gratuitous animation; protect text contrast across
    blended zones.
4.  **04. Typography Zoom**: Oversized display typography expands on
    scroll so individual bold letterforms become optical masks or
    portals revealing the next section's background. Use GSAP +
    ScrollTrigger with SVG `<mask>` knockouts locked onto a **solid
    filled glyph stem or junction** (where black glyph ink punches a
    transparent hole through the white matte—never an opaque empty
    counter), dissolve the matte once the portal clears the viewport to
    prevent GPU raster blowup, refresh triggers after
    `document.fonts.ready`, preserve a single semantic heading for
    screen readers and reduced-motion views, and add a localized scrim
    to guarantee readability before revealing Section B's copy.
5.  **05. Expanding Panel**: Preview the upcoming section inside a
    bounded aperture/panel and expand it smoothly into the next
    full-screen scene—supporting image, video, shader texture, or
    background transitions. Keep inner media pre-sized to target
    dimensions behind an expanding `clip-path: inset(...)` (or use FLIP
    / `layoutId` for click-triggered panels), pause offscreen video via
    `IntersectionObserver`, and widen the initial aperture on narrow
    mobile so previews remain legible.
6.  **06. Push-back Effect**: As the incoming section glides up over the
    viewport, the outgoing section gradually scales down (`0.92–0.96`)
    and darkens via a GPU-composited tinted scrim overlay
    (`opacity: 0 → 0.45`) to create cinematic spatial depth without
    disorienting perspective tilts or motion sickness. Always use
    `overflow-x: clip` (never `overflow: hidden`) on ancestors of sticky
    sections, disable sticky cleanly in `prefers-reduced-motion`, ensure
    tall sections scroll naturally before receding, and cap consecutive
    push-back chapters at 2–3.
7.  **07. Shared Elements**: Concrete domain visuals—images, cards,
    products, and hardware mockups—travel across section boundaries or
    from gallery overview into a full-screen product experience. Use
    GSAP `Flip.fit()` + `ScrollTrigger` on a dedicated sibling layer
    with uniform-aspect anchor slots (avoiding imperative React DOM
    reparenting and non-uniform image squish, rebuilding Flip on
    debounced resize) for scroll-driven travel, or Framer Motion
    `<LayoutGroup>` + `layoutId` for state/route-driven product
    expansion. Scale media containers without warping live typography,
    and enforce a full dialog focus trap, body scroll lock, `Escape`
    dismissal, and focus restoration on interactive expansions.

### 21.2 Motion direction rules

Every transition implementation must obey these nine principles:

-   Communicate a clear relationship between Section A and Section B.
-   Prefer scroll-linked (`scrub`) animation when driven by scrolling.
-   Make every animation interruptible and reversible.
-   Use physically grounded easing, timing, and restrained stagger (fade
    grouped overlapping elements together).
-   Support touch, mouse, and keyboard interactions equally.
-   Respect `prefers-reduced-motion` with a complete, visible static or
    minimal-fade path (never leave elements stuck at `opacity: 0`).
-   Avoid scroll hijacking.
-   Prevent layout shifts (CLS) and unexpected horizontal scrolling.
-   Maintain smooth performance on mobile devices (shorten pins, avoid
    heavy full-screen filters, avoid permanent idle `will-change`).

### 21.3 Section transition implementation contract

For every chosen transition, define before coding: 1. Boundary
(Section A → Section B) and visual relationship. 2. Selected technique
(`01`–`07`). 3. Driver (scroll-scrubbed vs. interactive trigger). 4.
Compositor-safe animated properties. 5. Interruptibility and reverse
behavior. 6. Mobile recomposition (`100svh`, touch, overflow safety). 7.
`prefers-reduced-motion` path. 8. Cleanup lifecycle (`gsap.matchMedia` /
`gsap.context` / observers) and QA checks.

## 22. Module: `cinematic-3d-art-direction` (Cinematic 3D Quality Engineering)

The purpose of this module is to **eliminate cheap-looking, generic 3D
assets** (razor-sharp unbeveled boxes, visibly faceted default spheres,
flat plastic materials, floating ungrounded shadows, square billboard
particles, and radioactive all-surface bloom) and establish production
craft standards whenever 3D genuinely improves a web experience. All
rules operate under Section 16.2 (3D must come from real visual
material) and Section 20's priority order.

For full Three.js / React Three Fiber, Drei, GLSL, postprocessing,
texture compression, PBR calibration, and GPU tier budget patterns,
consult
[`references/cinematic-3d-art-direction.md`](./references/cinematic-3d-art-direction.md).

### 22.1 The 9 cinematic 3D technical concepts

Select only the concepts required by the scene's art direction and
performance budget:

1.  **01. Low-poly vs High-quality Geometry**: Control polygon density,
    faceted vs. smooth shading, and silhouette quality. Spend vertex
    budget on curved silhouettes (`32–64` radial segments on hero
    profiles) rather than subdivided flat walls; use flat-shaded
    low-poly only when deliberately art-directed, never as accidental
    default primitive faceting.
2.  **02. Bevel + Subdivision**: Round sharp mathematical 90° edges so
    objects catch realistic rim specular highlights instead of looking
    blocky and plastic. Use `RoundedBoxGeometry` / Drei `<RoundedBox>`,
    `ExtrudeGeometry` (`bevelEnabled`, `bevelSegments: 3–5`), and spline
    `LatheGeometry` while calibrating bevel radius to preserve
    intentional crisp design details.
3.  **03. Procedural Modeling**: Build believable environments,
    architecture, props, hardware, and landscapes programmatically from
    modular physical sub-components (plinths, mullions, ribs, brackets,
    chamfered rings, FBM heightfields) instead of placeholder boxes. Use
    `THREE.InstancedMesh` for repeated elements to keep draw calls low.
4.  **04. PBR Materials**: Use Physically Based Rendering
    (`MeshStandardMaterial` / `MeshPhysicalMaterial`) with calibrated
    albedo (never pure `#000000` or `#ffffff`), `roughnessMap` for
    surface imperfections and grain variation, binary dielectric vs.
    metallic `metalness` calibration, `normalMap` / `aoMap`, and a
    calibrated IBL `<Environment>` (aimed `<Lightformer>` studio rig or
    compressed HDRI) so wood, stone, brushed metal, and fabric react
    believably to light.
5.  **05. Glass Transmission**: Render transparent glass and optics with
    beveled silhouettes, physical refraction (`ior: 1.45–1.52`),
    `thickness`, subtle `roughness`, `attenuationColor`, and reflections
    via `MeshPhysicalMaterial` or bounded `<MeshTransmissionMaterial>`
    (`samples: 4–6`, `resolution: 256–512`, whisper-subtle
    `chromaticAberration <= 0.03`, omitting opaque `castShadow` on clear
    glass shells). Fall back to single-pass specular glaze on
    mobile/low-tier GPUs.
6.  **06. Emissive Lighting**: Create realistic glowing windows, signs,
    and practical light fixtures with HDR emissive materials
    (`emissiveIntensity > 1`, `toneMapped={false}`) paired with
    motivated short-range `decay={2}` fill light where needed. Keep
    `ambientLight` / `hemisphereLight` subordinate, calibrate
    `ACESFilmicToneMapping` exposure (`0.9–1.15`), and trigger
    `invalidate()` for live HTML lighting controls when
    `frameloop="demand"` is active.
7.  **07. Soft Shadows**: Ground every object visually so nothing
    appears to float. Use tightly bounded directional shadow camera
    frustums (`PCFSoftShadowMap`, tuned `bias` and `normalBias`), baked
    or bounded `<ContactShadows>` (`frames={1}` mounted inside
    `<Suspense>` after static geometry resolves), and ambient occlusion
    (`aoMap` or desktop-only `N8AO`) tinted naturally to the
    environment.
8.  **08. Particle Systems**: Craft atmospheric snow, dust motes, rain
    streaks, or sparks using single-draw-call `THREE.Points` + custom
    GLSL shaders (or `InstancedMesh`), spec-compliant `smoothstep`
    (`edge0 < edge1`) soft radial falloff (never hard squares),
    `#include <colorspace_fragment>`, GPU-side vertex drift, subtle
    meaningful pointer interaction, and strict GPU-tier count budgets
    (desktop `<= 1,000` [up to `1,500` if hero], laptop `<= 450`, mobile
    `<= 150`, frozen or omitted under reduced motion).
9.  **09. Depth of Field + Bloom + Color Grading**: Establish cinematic
    visual hierarchy with calibrated focal depth and gentle background
    bokeh (desktop high-tier only; never blur the hero subject or UI
    text), strictly selective HDR bloom (`mipmapBlur`,
    `luminanceThreshold={1.0}`, `intensity: 0.35–0.7`) affecting only
    emissive light sources, and coherent ACESFilmic tone mapping +
    subtle grading via keyed `<EffectComposer>` branches without
    double-tone-mapping.

### 22.2 3D performance engineering and technology discipline

Select only the libraries required by the scene (Three.js / React Three
Fiber, Drei utilities, `@react-three/postprocessing`, custom GLSL,
GSAP + ScrollTrigger, Theatre.js, procedural geometry/materials)—never
force every library into every project.

Every production 3D implementation must enforce: - Intersection-aware
lazy loading (`React.lazy` / dynamic import) with a zero-flash static
fallback layered underneath until scene ready. - Adaptive rendering
quality (`PerformanceMonitor` with tier-derived non-oscillating DPR
capped `<= 2` desktop / `<= 1.25` mobile). - GPU-aware particle limits.
- Texture compression (KTX2/Basis Universal or sized WebP) and mesh
compression (Draco/Meshopt). - Instanced rendering (`InstancedMesh`) for
repeated objects. - Efficient, tier-gated postprocessing (disabled on
low-tier GPUs). - Deliberate mobile, `webglcontextlost`, and
WebGL-unavailable static/CSS fallback experiences. - StrictMode-safe
WebGL resource disposal (`geometry`, `material`, `texture`, render
targets, event listeners) and offscreen/hidden tab render pausing. -
Meaningful `prefers-reduced-motion` static frame (with `invalidate()`
for interactive HTML controls) or image alternatives.

### 22.3 3D scene art direction contract

Before coding any 3D scene, document: 1. Value justification over
photography/CSS. 2. Selected concepts (`01`–`09`) and omitted concepts.
3. Geometry, bevel, procedural/instancing, and PBR/IBL plan. 4. Lighting
ratios, emissive practicals, and shadow grounding. 5. Postprocessing and
tone-mapping pipeline. 6. High/Medium/Low GPU tier budget. 7. Static,
mobile, and reduced-motion fallbacks. 8. Disposal and verification plan.

## 23. Pre-Implementation Agent Decision Protocol (Motion & 3D)

Before implementing cinematic section transitions or 3D scenes, execute
these seven decision steps in order and record the concise result in
Phase B:

1.  **Understand product, audience, and visual identity**: Define the
    visual thesis, emotional tone, and real user task.
2.  **Identify section relationships and natural transition
    opportunities**: Map Section A → Section B pairs and mark which
    boundaries earn cinematic continuity vs. clean static spacing.
3.  **Choose appropriate transition techniques**: Select only the exact
    techniques from Section 21 (`01`–`07`) that strengthen narrative
    continuity (usually 1–3 per page). Explicitly reject transitions
    that add gimmickry or friction.
4.  **Determine whether 3D actually adds value**: Apply the 3D Value
    Gate (Sections 6.1, 16.2, 22). If photography, CSS depth, or SVG
    masks tell the story better and faster, choose 2D deliberately.
5.  **Select materials, lighting, geometry, and rendering techniques**:
    When 3D earns its place, pick only the needed concepts from Section
    22 (`01`–`09`) and choose the minimal technology stack without
    library overlap.
6.  **Establish a performance budget**: Define desktop/mobile DPR caps,
    triangle/draw-call/particle limits, compression strategy,
    postprocessing tiering, mobile fallback, and `prefers-reduced-motion`
    behavior before writing code.
7.  **Implement and test the complete experience**: Build in vertical
    slices with full cleanup, then verify forward/reverse scroll,
    keyboard/touch access, reduced motion, narrow mobile (`100svh`, zero
    horizontal overflow), WebGL fallback, console cleanliness, and
    build/typecheck commands.

Do not use all seven transitions or all nine 3D techniques
indiscriminately. Restraint and craft coherence distinguish cinematic
direction from generic AI spectacle.

## 24. Typography, Colour Intelligence & Character-Overlap Hero Direction

Reference modules (inspired by design research on
[MaxiBestOf](https://maxibestof.one/)—never copy proprietary assets or
layouts):

-   **Typography direction:**
    [`references/typography-direction.md`](./references/typography-direction.md)
    — Editorial display (`Canela`, `PP Editorial New`, `Tiempos`,
    `GT Alpina`), modern grotesk (`Inter`, `PP Neue Montreal`,
    `Neue Haas Grotesk`, `ABC Diatype`, `GT America`), technical mono
    (`IBM Plex Mono`, `Geist Mono`, `Roboto Mono`), pairing structures,
    fluid `clamp()` scales, variable fonts, optical alignment,
    `tabular-nums`/`slashed-zero`, masking, and kinetic typography.
    Working code:
    [`examples/kinetic-typography/`](./examples/kinetic-typography/).
-   **Colour art direction:**
    [`references/color-art-direction.md`](./references/color-art-direction.md)
    — Five inspiration palettes (*Warm Editorial*, *Bold Red*,
    *Magenta & Neutral*, *Minimal Red & Monochrome*, *Refined Neutral*),
    semantic CSS tokens, WCAG contrast rules, `oklch` photo-derived
    extraction, light/dark themes, and zero default blue-purple
    gradients or glassmorphism.
-   **Motion engineering:**
    [`references/motion-engineering.md`](./references/motion-engineering.md)
    — Shared spring/easing tokens, velocity-preserving interruptibility,
    compositor budgets, frame-rate-independent damping, reduced motion,
    and lifecycle cleanup.

### 24.1 Mandatory hero composition rule (massive typography behind main character)

For expressive, editorial, portfolio, and character-led heroes, consult
[`references/hero-composition.md`](./references/hero-composition.md) and
[`examples/hero-character-overlap/`](./examples/hero-character-overlap/):

-   **No generic buttons or card-based hero layouts.** Do not add CTA
    buttons, badges, cards, or floating glass panels unless actual
    product functionality requires them.
-   **3-layer depth stack:** Atmospheric background (`z-0`) → **Massive
    bold serif / expressive display typography (`z-10`)** → Transparent
    **main character / foreground subject cutout (`z-20`)** overlapping
    the lettering (face & eyes always unobstructed). Never place the main
    title behind an opaque background image.
-   **One coordinated composition:** Animate character and typography
    together using differential scroll-linked parallax, subtle scale,
    staggered baseline-clipped reveals, and masking—never two unrelated
    animations.
-   **Mobile & accessibility:** Reposition and scale type via `clamp()`
    without hiding the character or causing horizontal overflow; expose
    one semantic `<h1>` via `aria-label`; render static crisp overlap
    under `prefers-reduced-motion`.

## 25. Motion-Engineered Interaction Design Library (13 Patterns)

Alongside Section 17's 20 core control contracts, consult
[`references/interaction-patterns.md`](./references/interaction-patterns.md)
for 13 reusable motion-engineered interaction patterns (with full
trigger, sequence, timing/easing, state, keyboard, touch, reduced-motion,
performance notes, and working code):

`01 Button Press` · `02 Tab Indicator` · `03 Number Counter` ·
`04 Expanding Cards` · `05 Magnetic Buttons` · `06 Mouse Spotlight` ·
`07 Icon Morphing` · `08 Expanding Buttons` · `09 Slide Direction` ·
`10 Animated Sorting` · `11 Drag and Drop` ·
`12 Interruptible Animations` · `13 Animated Undo`

Working implementations:
[`examples/interaction-patterns/`](./examples/interaction-patterns/) ·
[`examples/drag-and-drop/`](./examples/drag-and-drop/) ·
[`examples/animated-undo/`](./examples/animated-undo/).

Use expanding cards only when progressive disclosure genuinely helps. Do
not add decorative buttons or fake interactions.

## 26. Cursor Effect Specimen (`cursor-effects.md` — 36 Ways to Move a Cursor)

When a creative portfolio, exhibition, or experimental landing page
benefits from bespoke pointer expression, consult
[`references/cursor-effects.md`](./references/cursor-effects.md) and
[`examples/cursor-specimen/`](./examples/cursor-specimen/).

-   Contains the complete specimen (**38 named effects** across Trail,
    Direction & Focus, Hover & Attraction, Feedback & Interaction, and
    Spatial & Physics—all preserved, never dropped).
-   **Mandatory shared architecture:** Use **one** single pointer
    tracking system and **one** `requestAnimationFrame` loop with
    dynamically swappable effect modules and full unmount cleanup. Never
    attach 38 independent mouse listeners or run all effects at once.
-   **Experience rules:** Context-aware and optional; preserve native
    cursor on inputs/prose; disable automatically on touch
    (`(hover: hover) and (pointer: fine)`); never block clicking,
    selection, drag, or scrolling; clamp visuals inside viewport;
    respect `prefers-reduced-motion`; pause when tab is hidden.

## 27. Module: `keyword-to-cinematic-3d` (Keyword-to-Cinematic 3D Rendering Engine)

Whenever a request involves **3D scenes, product visualization,
environments, photorealistic rendering, or cinematic interactive
experiences**, consult
[`references/keyword-to-cinematic-3d.md`](./references/keyword-to-cinematic-3d.md)
together with
[`references/cinematic-3d-art-direction.md`](./references/cinematic-3d-art-direction.md).

-   Treat short keywords or primitive descriptions (`toy set`, `orange
    race car`) as directives to build a **complete, physically coherent
    rendering pipeline**—never merely a texture swap or bloom on a box.
-   **Example A (`toy set` → cove):** 15 coordinated techniques
    (Procedural Texture, Tile Color Variation, Peeling Paint, Interior
    Mapping, Displacement Mapping, Texture Splatting, Alpha Mask, Decal
    Projection, PBR, Soft Shadows, Caustics, Planar Reflection,
    Atmospheric Scattering, Emissive Material, Bioluminescence).
-   **Example B (12-word flat orange object → photorealistic race
    scene):** 12 coordinated techniques (Procedural Noise, Normal
    Mapping, Roughness Map, Ambient Occlusion, Soft Directional Shadows,
    Subsurface Scattering, Planar Reflection, Water Caustics, Fresnel
    Rim Light, Volumetric Fog, Emissive Bloom, ACES Filmic Tone
    Mapping).
-   **Optional 15-specialist-agent orchestration:** Assign only relevant
    specialists sharing one scene specification (with conflict
    prevention and mandatory single-agent fallback when multi-agent
    orchestration is unavailable).
-   **Three adaptive quality tiers:** **High**, **Balanced**, and
    **Mobile** (paired with static no-WebGL and `prefers-reduced-motion`
    fallbacks).

## 28. Complete Agent Reference Routing Workflow (8 Steps)

When building or redesigning any frontend experience, follow these eight
steps in order and load only the references relevant to the task:

1.  **Understand the product and audience** (Sections 1.1, 2 Phase A).
2.  **Select a visual direction** (Section 3.1, Phase B).
3.  **Choose typography and palette intentionally**
    (`references/typography-direction.md`,
    `references/typography-system-rules.md`,
    `references/color-art-direction.md`, **Section 44**).
4.  **Design a strong hero composition & select the right image tool**
    (`references/hero-pages-rules.md`, `references/hero-composition.md`, Section 16.1, Section 24.1, **Section 35**, **Section 43**).
5.  **Discover/integrate real components, mobile navigation, search bars & section transition plans**
    (`components/catalog.json`, `references/interaction-patterns.md`, Section 17,
    `references/section-transition-direction.md`, `references/mobile-navigation-and-fixes.md`, `references/search-bars-rules.md`, **Section 34**, **Section 42**, **Section 45**).
6.  **Use cursor effects or 3D only where they improve the experience**
    (`references/cursor-effects.md`,
    `references/cinematic-3d-art-direction.md`,
    `references/keyword-to-cinematic-3d.md`,
    `references/scroll-3d-and-worlds.md`,
    `references/realistic-3d-pipeline.md`).
7.  **Implement accessible, interruptible, responsive motion**
    (`references/motion-engineering.md`, Sections 7–10).
8.  **Run evidence-based verification across interactions, scroll reversal, viewports, mobile fixes & fallbacks**
    (Sections 14, 18, 19, **Section 34.4**, **Section 42**, `prompts/interaction-audit.md`, and validated scenarios in `examples/`).

---

## 29. Content Preservation, Component Arsenal, 3D Asset Vault & Image Fallback

**Deep reference:** `references/content-preservation-and-assets.md`
**Companion toolkit:** `https://github.com/gokulrajmisox/Gokulraj-templates`

When redesigning any existing website or building a new interface using Gokulraj Templates:

1. **Content Preservation First ("Change the design, not the business"):**
   The user's existing website content, logo, brand identity, real photography, products, services, genuine testimonials, pricing, contact details, and navigation are the **source of truth**. Map original content to template slots before editing. Never invent business info, fake testimonials, stats, or Lorem Ipsum filler.
2. **Reuse Before Rebuilding (UI Component Arsenal):**
   Query `components/catalog.json` and the 10 verified discovery sources (React Bits, Craftwork, unstill, 21st.dev, shadcn/ui, Untitled UI, ReUI, Intent UI, Kibo UI, Animate UI). Verify individual component licenses (notably **MIT + Commons Clause** on React Bits and Animate UI) and install the smallest useful dependency set.
3. **3,007+ Verified 3D Asset Vault:**
   Search `assets/3d/catalog/index.json` across 29 categories (Poly Haven, Khronos glTF-Sample-Assets, ToxSam Open Source 3D Assets, Mint CC0 3D Models, local Git LFS snapshots) before creating custom 3D models. Match models strictly to the site's domain, verify per-model licenses, optimize with glTF Transform where needed, and mount **at most one active WebGL canvas** lazily.
4. **5-Tier Intelligent Image Fallback Engine:**
   Preserve original website/repo/supplied images first. Fill missing or broken slots only through approved official APIs (Openverse, Wikimedia Commons, Unsplash with attribution/download tracking, Pexels, Pixabay) using subject-specific queries, falling back to a neutral SVG placeholder if unavailable. Never scrape or leave broken images.
5. **Mandatory Asset Gate:**
   Verify all licenses, record attribution, optimize every external image and 3D model, and never load unused assets.

---

## 30. 3D Web Experience & Interaction Director

**Deep reference:** `references/3d-web-experience-director.md`
**Companion rig:** `Gokulraj-templates/components/3d-interactions/ScrollCameraRig.tsx`

> **The Golden Rule:**
> If removing the 3D makes the website's experience better, the 3D was implemented incorrectly.
> If the 3D makes the content more understandable, memorable, or engaging without harming usability, it belongs.

Mandatory standards for every 3D website:

1. **Research Before Design (including Reddit):**
   Search real community discussions (`r/threejs`, `r/webgl`, `r/web_design`, `r/webdev`, `r/Frontend`, `r/creativecoding`, `r/GSAP`, `r/nextjs`, `r/reactjs`, `r/Design`, `r/userexperience`), read original threads and comments, cross-check against official docs, and log findings in the Research Catalogue.
2. **Scroll-Driven Storytelling & Camera Choreography:**
   Drive ONE WebGL canvas behind accessible HTML using GSAP ScrollTrigger / Three.js / R3F / Drei (Lenis only when beneficial). Every camera move specifies start, destination, `lookAt`, FOV, scroll range, easing, composition, depth, and purpose. Use `CatmullRomCurve3` splines with averaged look-ahead smoothing. Keep native scrolling intact, reversible forwards & backwards, with zero scroll hijacking.
3. **Section-by-Section Storyboard:**
   Plan every section (Hero → Intro → Features → Product/Services → Showcase → Final CTA) before coding, adapting strictly to the user's real business content (Rule #0).
4. **Lighting-First PBR Art Direction & DOM↔3D Sync:**
   Order: lighting first → PBR materials (`albedo`, `normal`, `roughness`, `metallic`, `displacement`, `alpha`) → emissive → atmosphere → subtle post-processing. Keep critical text, nav, and CTAs in accessible HTML above WebGL. Guard interactive clicks against drags (`< 6px` pointer travel).
5. **Mobile Strategy & Adaptive Quality Tiers:**
   Build a dedicated mobile experience (no forced landscape, no hover-only features, simplified paths, native scroll). Adapt via `HIGH` (DPR `2.0`), `MEDIUM` (DPR `1.5`, baked lighting, no heavy post-FX), and `LOW` (DPR `1.0` or static poster).
6. **Performance, Disposal, Accessibility & Testing:**
   Explicitly dispose GPU resources (no leaks), avoid React state updates in `useFrame`, pause off-screen, respect `prefers-reduced-motion` (static poster allowed to skip loading Three.js), verify Chrome/Firefox/Safari/Android/iOS, forward/reverse/fast/touch scroll, WebGL loss, and production build.

---

## 31. Selective Asset Adoption & Zero-Bloat Architecture

**Deep reference:** `references/selective-asset-adoption.md`
**Companion CLI:** `Gokulraj-templates/scripts/fetch-resource.mjs`

> **Golden Rule:**
> **The library is a supermarket, not a package deal.**
> Take only the exact cursor, cards, template entry files, animations, or single GLB models requested — never the entire warehouse.

1. **Never clone or install the entire collection** just to reuse one component, template, or model.
2. **User-directed & targeted selection first:** Retrieve only requested resources via `scripts/fetch-resource.mjs` (`--component`, `--model --profile lite|standard|ultra`, `--template`, `--list`).
3. **On-demand GLB delivery:** Pull only the selected model ID and single required quality variant (`lite`, `standard`, or `ultra`), never unused variants or the entire 1,000+ model pack by default.
4. **Dependency isolation:** Inspect the host `package.json` first, reuse already-installed libraries, and install only missing dependencies required by the selected resource.
5. **Storage & performance budget:** Track actual downloaded byte size, keep zero unused assets in the final build, delete temporary downloads after integration, and lazy-load heavy assets.

---

## 32. UX & Design Rules (Reel-Derived Rulebook)

**Deep reference:** `references/ux-design-rules.md`

Rules only — no templates, no components. Apply on every build,
redesign, and audit; run its §12 pre-ship checklist before shipping.

1. **Name the effect, never "make it realistic":** exact rendering
   terms (procedural noise, normal/roughness maps, caustics,
   interior mapping, ACES tone mapping…) and exact UI part names
   (picker wheel, action sheet, avatar stack…), each with where it
   applies. One keyword/detail per pass.
2. **15 UX laws as hard rules:** Jakob, Hick, Fitts, Von Restorff,
   Doherty (<400ms feedback), Miller, goal-gradient,
   aesthetic-usability, peak-end, closure (next card peeks ~32%),
   figure-ground, banner blindness, Parkinson prefill,
   connectedness, choice overload.
3. **Motion rules:** the 19 terms (rolling numbers, staggering,
   shared element, origin awareness, morph, rubber banding, labour
   illusion, skeleton screens, change blindness, interruptible
   motion, fling…); pulse-to-confirm, expand-the-same-element,
   blur-crossfade icons, mask reveals; **frequency of use** — daily
   actions instant, rare moments earn animation; easing per part
   (`--ease-enter` ease-out, `--ease-exit` ease-in faster,
   `--ease-move` ease-in-out, linear only for progress/spinners).
4. **Navigation by name:** full-screen, morphing, expanding notch,
   top drawer, page switcher, expanding bar, bottom floating;
   smart header default (hide on scroll down, return <500ms on
   scroll up, never vanish); 10 tab-bar patterns; 7 page
   transitions — all interruptible, reduced-motion = instant.
5. **Anti-slop + $30K rules:** 20 unslop checks, one real photo,
   kill decorative gradients/glows/emoji cards, glass once, one
   primary button, real numbers only, scarcity only if true.
   Gradients allowed only as named brand presets (warm /
   trustworthy / expensive / futuristic on pale bases).
6. **Craft details:** 20 practical tips (left-align paragraphs,
   tinted grays, layered shadows, sentence case, labels not
   placeholders, right-aligned tabular numbers…), 10 hygiene rules
   (disable-on-submit, 44px hit areas, no theme flash, image
   aspect-ratio, form onSubmit, scroll-margin-top, validate on
   blur, error+retry, pause toasts on hover, OG images).
7. **Commerce & data:** sticky action bar, total price upfront,
   forgiving search, size advisor over size charts, premium
   product-page perceived-value bans; data tables — no grid,
   right-aligned numbers, status pills, ⋯ row menu, quiet header.
8. **SEO long-tail:** Search Console regex `^(\S+\s+){7,}\S+$`
   (8+ word queries), target high-impression / CTR <1% /
   position 8–15, exact-question heading + answer in first
   2 sentences on the already-ranking page; measure before/after.

---

## 33. S-Tier Library Stack (Selection Rules)

**Deep reference:** `references/s-tier-library-stack.md`

> **Golden rule:** S-tier does not mean forcing all 20 libraries
> into every website. Select the right combination based on the
> concept, performance, and visual direction.

The 20: Three.js (3D worlds), GSAP (animation + ScrollTrigger),
Spline (interactive 3D), Rive (interactive vector), Motion (React
UI animation), React Three Fiber (React 3D), Lenis (smooth
scroll), Lottie (lightweight animated assets), WebGL (GPU
graphics), Shaders (custom effects), OGL (lightweight WebGL),
Theatre.js (cinematic timelines), React Bits / Aceternity UI /
Magic UI (animated components), shadcn/ui (accessible
foundations), PixiJS (2D GPU), p5.js (generative), Babylon.js
(advanced 3D), Anime.js (animation engine).

1. **Concept first, stack second; one engine per job** (one 3D
   engine, one scroll system, one UI animation system, one
   component source per component); smallest tool that achieves
   the effect; check host `package.json` before installing.
2. **Priorities for every generated website:** cinematic 3D
   environments and meaningful physics; scroll-driven camera
   movements and scene transitions; premium typography and strong
   art direction; textured, realistic materials instead of generic
   3D shapes; responsive experiences including mobile
   interactions; optimized rendering and production-ready
   performance (DPR cap, 60fps, pause off-screen, lazy-init,
   reduced-motion/static fallback).
3. **No generic AI-generated landing pages** — Awwwards-level is
   the aim, verified on real devices, never just claimed.
4. **Decision record required:** libraries selected + job each
   does, libraries rejected + why, budget vs measured result.

---

## 34. Component Utilization, Section-Plan Motion Enforcement & Evidence Audit

**Companion library:** `https://github.com/gokulrajmisox/Gokulraj-templates/tree/main/components`
**Executable verifier:** `Gokulraj-templates/scripts/audit-implementation.mjs` (`npm run audit`)

Stops agents from glancing at catalog names and shipping static, generic pages.

1. **Mandatory component discovery & real source adoption (applies to BOTH template-based and custom-styled UIs):**
   - Before implementing, actually inspect `components/catalog.json` (source of truth), `documentation/component-arsenal.md`, and `previews/`.
   - **Retrieve real source files** via `scripts/fetch-resource.mjs` (never fake usage by copying CSS class names or reinventing an existing component). Inspect dependencies, variants, and usage instructions, then customize colors, typography, dimensions, and easing via CSS variables to match the chosen UI style.
   - **Strictly adopt real patterns across the entire experience (never browser-default controls or static stacked blocks):**
     - **Desktop Navigation (`components/navigation/`):** `FullScreenNav`, `MorphingNav`, `ExpandingNotchNav`, `TopDrawerNav`, `PageSwitcherNav`, `ExpandingBarNav`, `BottomFloatingNav`, `SmartHeader`.
     - **Mobile Navigation (`components/tab-bar/`):** `ShrinkingTabBar`, `FloatingPillTabBar`, `GrowingMenuTabBar`, `SwipeTabs`, `AnimatedIconTabs`, `BottomSearchBar`, `PushDrawer`, `HoldForShortcuts`, `CollapsingTitle`, `SwipeBackAnywhere` + responsive drawers.
     - **Buttons (`components/buttons/`), Cards (`components/cards/`), Page Transitions (`components/page-transitions/`), Section Transitions (Section 21), Micro-interactions (`components/microinteractions/`), Cursors (`components/cursors/`), Primitives (`components/primitives/`), Showcase (`components/showcase/`), Typography (`components/typography/`), E-commerce (`components/ecommerce/`), and Data Tables (`components/data-table/`).**
   - **Adoption priority:** (1) existing Gokulraj Templates component → (2) matching template animation/interaction → (3) preferred single library component (`React Bits`, `GSAP`, `Motion`, `Rive`, `Aceternity UI`, etc. — one engine per job per Section 33) → (4) custom code only when nothing reusable fits.
2. **Required section-by-section transition plan (written BEFORE coding):**
   Every section (including Hero → Footer) must declare:
   | Section | Entrance behavior | Exit / handoff to next section | Scroll reversal | Mobile behavior | Reduced-motion fallback |
   |---|---|---|---|---|---|
   Select cohesive styles from Section 21 (Animated Edges, Fullscreen Takeover, Seamless Blend, Typography Zoom, Expanding Panel, Push-Back, Shared Elements) and **verify both forward and reverse scroll in the rendered browser** — never rely on source code alone.
3. **Buttons & interactions must never feel default:**
   - Never leave browser-default or generic static buttons. Use distinctive interactive variants (`magnetic`, `arrow-reveal`, `text-swap`, `liquid`, `gooey`, `animated-border`, `tactile-3d`, `icon-transition`, `elastic`).
   - Every interactive button requires: hover feedback, active/pressed feedback, `:focus-visible`, disabled/loading state where applicable, and a **real functional action** (never animate dead buttons).
4. **Evidence-based pre-delivery audit (a checkbox is NOT proof):**
   Before reporting completion, run `node scripts/audit-implementation.mjs <target>` (plus live browser inspection) and record concrete evidence — actual source paths, component imports, rendered behavior, and screenshots — covering:
   - Component discovery & real source integration.
   - Functional button & navigation interactions.
   - Section entrance & exit transitions.
   - Scroll-direction reversal.
   - Image editing tool selection provenance (Section 35).
   - Mobile & touch behavior (`375px`, `>= 44px` tap targets, zero horizontal overflow).
   - Reduced-motion accessibility (`prefers-reduced-motion: reduce`).
   - Performance, zero technical leakage (no `.glb`/filenames/`Drag to orbit` in UI), and zero duplicate dependencies.

---

## 35. AI Image Editing Priority & Tool Selection

Governs image preparation, background removal, compositing, and hero art direction across all templates, agents, and future projects.

1. **Inspect actual tool access first:** Check which image-generation/editing tools are genuinely available in the environment before building custom scripts. Never claim an image was edited with an unavailable tool.
2. **Choose the right tool for the task:**

   | Task | Preferred Tool | Avoid Unless Necessary |
   |---|---|---|
   | Background removal, subject isolation, object removal, cleanup, image extension, visual reconstruction | **AI image editing** (e.g., Nano Banana / available image-edit model) preserving original subject identity, proportions, textures & photographic quality | Writing ad-hoc `PIL`, `OpenCV`, or `rembg` scripts when an AI editor can do it cleanly |
   | Layout, typography, masks, blending, clipping, simple overlays | **CSS** (`clip-path`, `mask-image`, `mix-blend-mode`, `radial-gradient`) | Generating redundant intermediate raster files |
   | Dynamic halftone, displacement, dithering, procedural textures, interactive image effects | **WebGL / GLSL shaders** (or lightweight Canvas 2D when justified) | Heavy static bitmaps for reactive effects |
   | Batch processing, deterministic pixel ops, metadata/resize automation, or when AI editing is unavailable/unsuitable | **Python / Node scripts** | Using scripts as the default first resort for creative subject cleanup |

3. **Hero image art direction:**
   - Prioritize large, high-quality photographic subjects (`90svh–100svh`).
   - Use isolated foreground subjects + independent background plates when composition benefits (`references/hero-composition.md` Section 4).
   - Let oversized heavy serif/display typography overlap or sit cleanly **behind** the subject.
   - Extract and reuse colors directly from the actual photograph (`references/color-art-direction.md`).
   - Apply halftone and editorial textures without destroying photographic detail.
4. **Efficiency:** Never recreate an image from scratch when editing the original suffices; avoid unnecessary intermediate files and scripts.
5. **Global Halftone Rendering System (Optional Style Direction — Actual Halftone, NOT Fake CSS Dots):**
   - **Templates First → Other Styles When Templates Aren't Enough:** Always check matching Gokulraj templates FIRST; halftone is an **optional visual style** when halftone art direction fits — never forced onto every website.
   - **Real image processing only:** Transform actual photograph pixels via WebGL/GLSL fragment shaders or Canvas 2D `ImageData` luminance-to-dot conversion (companion engine: `Gokulraj-templates/components/halftone/` — `HalftoneImage`, `renderHalftone`).
   - **7 supported styles:** `AM` (angled screen-print dot grid), `FM` (stochastic stippled breakup / risograph), `CMYK` (4-plate subtractive separation with registration offset), `Duotone` (two-ink printing), `Monochrome` (single-ink tonal screen), `Gradient` / `Photo-to-Paper` (organic corner-anchored dissolve from detailed photo tones through dense visible printed dots straight into paper stock), `Threshold` (high-contrast editorial print separation).
   - **Editorial Halftone Hero: Photo-Into-Paper Style (5 acceptance traits when selected):** (1) oversized corner/edge-anchored photograph dominating the canvas (never a rectangular pasted card), (2) huge heavy serif magazine-cover headline, (3) photo-derived color palette, (4) real foreground subject cutout overlapping the typography, and (5) organic halftone **photo-into-paper dissolve** with ink grain, fiber tooth, and zero hard rectangular edge.
   - **Strict prohibitions:** NEVER substitute halftone with a repeating CSS `radial-gradient` dotted background, scatter random dots over an untouched photograph, apply generic grain and call it halftone, force halftone onto every section regardless of art direction, or confuse typography/text-behind-subject layering with halftone rendering.
   - **Acceptance test:** Render an ordinary photograph through the halftone engine — the output must visibly transform the photograph's own pixels into convincing printed artwork where tonal information is carried by dot structure (dissolving organically into paper for hero fallbacks), with a graceful Canvas 2D pixel-processing fallback when WebGL is unavailable and explicit GPU disposal.

---

## 36. Named Design & Motion System

**Full rulebook:** [`references/named-design-motion-rules.md`](./references/named-design-motion-rules.md)
**Companion implementations:** `Gokulraj-templates/components/microinteractions/` + **Unslop Hero** & **App Hierarchy Dashboard** templates.

**Core principle:** Never prompt only *"make it modern"*, *"make it premium"*, or *"make it Awwwards-level."* Always name the exact hierarchy, layout, typography, media, motion, and micro-interaction decisions before building.

1. **Deduplicated with Sections 32–35:** Builds directly on Section 1.0 (flexible UI, strict UX, strict real components), `ux-design-rules.md` (§32), `s-tier-library-stack.md` (§33), component/motion enforcement (§34), and Template-First / image editing (§35). Reconciles easing explicitly: compact UI enter/exit (`<300ms`) uses custom `ease-out`; large overlay dismissal may use faster `ease-in` per §32 (`ux-design-rules.md §3.3`); on-screen movement uses `ease-in-out`; `linear` is strictly for progress bars and spinners.
2. **Design & layout contract:** One dominant element wins first with clear secondary step-down and a 1-second primary action; 8-pt spacing grid; max 3–4 font sizes with a distinctive brand-matched typeface; spread hero composition; simple header; full-bleed imagery placed inside the scene; layered glass only where it improves readability with a clear light source; separate `375px` mobile recomposition.
3. **Diverse Templates First (Zero Hero Repetition · Other Visual Styles Allowed When Templates Aren't Enough) + 11-step Hero Unslop Sequence:** Query `Gokulraj-templates/registry/templates-index.json` via `scripts/search-registry.mjs` across all **275 templates** (`01-awwwards-clones/` through `07-new-batch/` & `templates/`), shortlist 2–3 domain-appropriate templates, **open the chosen template's real hero source**, and adopt **that template's real hero structure and image count** — **NEVER** recycle one 2–3 image rotating scene-switcher + bottom wordmark + dot rail (`UnslopHero` / `rejouice-agency` poster pattern) across every website (`UnslopHero` is only 1 of 275 templates). When existing templates are not enough, freely use another intentional visual style — never lazy 2-column SaaS split-screen rounded-card slop on editorial/artist/fashion/brand sites. Then enforce strict UX & real components: remove eyebrow → cut clutter → change typeface → fix type scale → unobstructed commanding media matching the selected template (zero text/pill collision over subject's face or torso) → intentional spread → strictly adopt real desktop (`components/navigation/`) and mobile (`components/tab-bar/`) navigation → optional short preloader → eased text reveal → NO default 2–3 image switcher unless the chosen template or user specifically asks for scene switching → separate `375px` mobile verification.
4. **Practical UI animation rules:** `:active` `scale(0.97)`; enter from `scale(0.95) + opacity: 0` (never `scale(0)`); instant warm subsequent tooltips; trigger-anchored `transform-origin`; `<300ms` normal UI motion; no keyboard-driven movement animation; no hover animation on high-frequency controls; move child instead of parent on hover; `>=44px` tap targets; `@media (hover: hover) and (pointer: fine)` hover guard; `~2px` blur icon crossfades; `~0.07s` stagger; `popLayout` in-place swaps; curved arc travel with peak scale + shadow; odometer rolling numbers; `transform`/`opacity` first; scoped `will-change`; universal `prefers-reduced-motion`.
5. **10 named micro-interactions & full-collection synthesis:** `Toggle squash`, `Hold-to-delete`, `Gliding tab`, `Menu-from-button`, `Skeleton handoff`, `Button-to-progress`, `Search unroll`, `Drag tilt`, `Elastic pull`, and `Liquid heart` (must render a real animated SVG liquid wave crest rising past both top heart lobes (`translateY(-8px)` — zero unfilled white crescent) + sloshing inside the heart clip, tactile pop bounce, radial splash droplets settling calm, and `width: max-content; flex-shrink: 0; white-space: nowrap;` so numeric counts never spill outside the pill border inside narrow CSS Grid/Flex tracks — never a bare flat `scaleY` rectangle). Strictly combine desktop/mobile navigation, buttons, cards, page & section transitions, cursors, showcase, and microinteractions from `Gokulraj-templates`.
6. **15-item pass/fail audit:** Execute [`references/named-design-motion-rules.md §9`](./references/named-design-motion-rules.md) with concrete implementation evidence before declaring any site or app shell complete.

---

## 37. Image Source Rule — HDR Web Images by Default

**Authoritative specification:** [`references/content-preservation-and-assets.md §4`](./references/content-preservation-and-assets.md)
**Companion engine:** `Gokulraj-templates/components/image-fallback/engine.ts` + `SmartImage.tsx`

- **Default rule:** User images given → use user images (never replace). User images not given → automatically source high-quality HDR-style real web photography and finish the design without asking. Never ship empty placeholders, grey boxes, broken image slots, or generic AI-looking filler.
- **Resolution & craft:** Real photography first with sharp detail, rich dynamic range, strong light/shadow depth, and cinematic color; **minimum `2400px` long edge for hero images** where available; clear category-accurate subject + negative space for headlines over media; extract palette colors from the selected photo; full-bleed hero when supported.
- **Layout lock & fallback:** Match original image role, crop, `aspect-ratio`, focal point, and position without altering layout. Prefer Unsplash, Pexels, Pixabay, Wikimedia Commons, Openverse, or permitted brand/press assets (**never hotlink random Google Images results**). If no suitable HDR web photo exists for a very specific subject, generate a photorealistic image matching the template crop and art direction (aligned with Section 35).
- **Delivery, attribution & verification:** Responsive sizes, WebP/AVIF where supported, `loading="lazy"` below the fold, priority loading (`loading="eager"`, `fetchpriority="high"`) for hero media, explicit `width`/`height` or `aspect-ratio` (zero CLS), meaningful `alt` text, recorded license/credit attribution, and verified live URL loads before finishing.

---

## 38. Commerce UX, MorphNav, Footers, Specimens, Anti-Slop Tells, Performance, Loaders, Craft Details & Ethical Psychology

**Authoritative reference:** [`references/commerce-craft-and-psychology.md`](./references/commerce-craft-and-psychology.md)
**Companion implementations:** `Gokulraj-templates` (`components/navigation/MorphNav.tsx`, `components/footers/`, `components/loaders/`, `components/specimens/`, `components/detail-layer/`, `components/performance/`, `components/psychology/`, `templates/e-commerce/order-tracking/`, `templates/e-commerce/account-list/`, `templates/e-commerce/editorial-product-page/`, `templates/landing-pages/variant-heroes/`, `scripts/audit-implementation.mjs`)

1. **Strict-UX Commerce & Account Rules (§38.1):** One primary action per screen (secondary actions under `"More"`), plain human status with date/time (`"Arriving Tuesday before 8 PM"` — never system codes), visual 4-stage tracker (`Ordered → Packed → On its way → Delivered`), product photos + names instead of order IDs or box icons, whole row tappable with zero repeated row buttons, color reserved for urgency/action, plus the **10-point UX Dictionary Checklist** (OG preview, gaze cueing, HiDPI 2x/3x, CTA reassurance microcopy, optical icon centering, visible affordance, front-loaded toast copy, BlurHash/LQIP, zero-CLS aspect-ratio, semantic color tokens).
2. **Premium Product-Page Subtraction Audit (§38.2):** Ship all 8 perceived-value decisions together (shoppable pinned photo tags, subtle motion, large-scale HDR photography, subject cut-out breaking the box, sticky side purchase panel, custom typography, limited palette, generous whitespace) and audit by removing each one at a time — if removing a decision does not make the page worse, strip or rework it.
3. **MorphNav (§38.3):** Single merged frosted-glass bar-and-panel surface (`blur(18px)`, `32px` radius, `60px` padding, `44px` links, pill close button, zero decorative noise), two-phase opening morph (width `cubic-bezier(0.2,0,0,1)` `0.65s` → height `cubic-bezier(0.3,0.65,0.05,1)` `0.65s` delayed `0.12s`), `0.06s` link stagger (`cubic-bezier(0.19,1,0.22,1)`), sibling fade on fine-pointer hover, focus trap + Esc + instant reduced-motion fallback.
4. **Footer Module (§38.4):** Choose one of 7 intentional last-impression patterns (`HiddenDashboardFooter`, `IllustratedSceneFooter`, `ParticleLogoFooter`, `LiftUpWordmarkFooter`, `ZoomOutRevealFooter`, `WebGLCursorLightFooter` w/ DPR cap & mobile/reduced-motion static fallback, `SelfOpeningMenuFooter` w/ zero focus trap) — legal/contact links always reachable without hover.
5. **Transition, Button Feedback & Object-Metaphor Specimens (§38.5):** 9 named transitions (`DarkModeWipe`, `TextDecode`, `DragLiftList`, `AvatarFanOut`, `ToastStack`, `SwipeActionRow` w/ button alternatives, `CheckmarkDraw`, `CarouselDepth`, `DeleteCollapseList` w/ undo), button feedback taxonomy (incl. state-confirmation labels `Copy→Copied`, `Send→Sent`), and 7 showcase-only object-metaphor toggles (geode, tortoise, claw, drawbridge, coil, sewn-button, balloon — never default settings UI; full `aria-checked`, keyboard, reduced-motion parity). Normal UI animations `<300ms`; zero animation on keyboard-driven or high-frequency controls.
6. **Product-Variant Hero Archetypes (§38.6):** 5 variant-cycler templates (colorway, beverage flavor, sneaker bold-type, gallery scroll, portfolio) where switching mutates real variant data (specs, price, flavor, color) — **does NOT override Section 1.0's ban on the default 3-image rotating switcher**; use only when the subject genuinely has variants.
7. **Anti-Slop Tells Audit (§38.7):** Flag all 20 AI-slop tells (arrows on every button, unjustified default cream, random italic headline word, sparkles, hero glow blob, universal eyebrow, fake `"Now in beta"`, 3-icon/3-card default features, colored left card borders, fake blinking green dot, default `01/02/03`, decorative mid-dots, blanket fade-in, triple-nested cards, unjustified serif, pointless typewriter, squeezed tracking, invented stats, two-word sentence headlines, `"seamless"`). Any tell requires documented brand intent; **3+ undocumented tells = redesign section**; invented stats = immediate fail.
8. **Premium Detail Layer (§38.8):** 7 finishing layers (section flow bridges, View Transitions API page links w/ instant fallback, transform-only depth parallax disabled on reduced-motion/low-end mobile, choreographed scroll entrances, fine-pointer cursor reactions w/ touch/keyboard parity, media entrance reveals, universal micro-interactions) — content never blocked waiting for animation.
9. **Performance Rules (§38.9):** Fix N+1 queries, index searched/filtered/sorted columns, cache rarely-changing config with explicit invalidation, lazy-load below-fold media with reserved aspect-ratio, ship optimistic UI with visible error rollback, and measure honestly before/after.
10. **Waiting / Loader Module (§38.10):** 16 code-drawn CSS/SVG/Canvas loaders (zero GIFs), shape-matched skeletons, determinate progress when measurable, button morphs for submit, honest AI thinking text, `~300ms` flash-prevention delay, `aria-busy` + polite live region, and static reduced-motion indicator.
11. **Craft-Detail Checklist (§38.11):** Enforce all 17 polish details (2–3 grid edges, page title + OG preview, smooth or absent animation, single-temperature greys, `nowrap` buttons, banding-free gradients, `tabular-nums slashed-zero`, soft color transitions, WCAG AA contrast, brand colors, styled focus outlines, zero horizontal overflow, no thin small text, actionable errors, zero CLS, tinted shadows, hanging punctuation).
12. **Product-Psychology Patterns (§38.12):** 20 honest behavioral principles with mandatory ethical guardrails (real scarcity/deadlines/reviews only, zero fake countdowns, opt-in reminders, never punish paying users with loss mechanics, cancel as easy as join, and the Transparency Gate: *"would we be proud if the user saw exactly how this works?"*).

---

## 39. Premium Detail Layer Addendum & Motion Tiers

**Authoritative reference:** [`references/premium-detail-layer-addendum.md`](./references/premium-detail-layer-addendum.md)
**Companion implementations:** `Gokulraj-templates` (`components/detail-layer/`, `components/page-transitions/PixelWaveTransition.tsx`, `components/page-transitions/SafeViewTransition.ts`, `components/cursors/CursorAddendum.tsx`, `components/specimens/MicroInteractionAddendum.tsx`, `scripts/audit-implementation.mjs`)

- **Motion Tiers (§39.0):** UI feedback **`< 300ms`**; spatial/sequenced moves **`<= 400ms`**; page navigation **`<= 600ms`**; intros duration-capped, **never gating LCP paint**, skipped on repeat visits and `prefers-reduced-motion: reduce`. Content is visible by default in initial HTML (including final count values).
- **Section Transitions (§39.1):** Pure-CSS `StickyStack` (opaque `100svh`, DOM order covers, no `z-index` hacks), scrubbed `ExpandingPanel` (`scale 0.6`, `radius 48`, `opacity 0 → full`), `PinnedSwap` (`~100px/step` hard cap, unpinned on mobile/reduced-motion), `WordOpacityManifesto` (`0.15 → 1`), `SectionEdge`. Scrub only for takeover/pin/parallax; entrances trigger once.
- **Page Transitions (§39.2):** Route-matched selection vocabulary, both-pages-alive simultaneous choreography, View Transitions API (`~250ms` default, `match-element` + `view-transition-class` for repeated cards, **NEVER duplicate `view-transition-name`** audited by CLI, guard `t.ready.catch(()=>{})`), `PixelWaveTransition` (count helper default `12`, `steps()`, orientation flip, DOM cleanup), plus mandatory back-button direction reversal, scroll restoration, focus management, and non-gating navigation.
- **Subtle Parallax (§39.3):** Depth ordering (far slower, near faster), `FLAT vs DEEP` side-by-side test (*"gentle, never dizzy"*), `InnerImageParallax` (capped overscan travel — `60vh` showpiece banned as default), `ColumnWrapGallery`, `FloatingOverText` legibility cap, declarative `data-speed` (`2:3:5`) mouse/scroll layers, reject heavy smoothing (`smooth: 2`, `normalizeScroll`) in strict-UX tier, disabled under reduced motion.
- **Scroll Animations (§39.4):** Pinned vocabulary (`PinnedCarousel`, expanding CTA, stepped highlight, stacking cards, traveling-photo bridge, real-stat clip parallax), use-case entrance variants, `ScrollProgressBar` (`scaleX`, `transform-origin: left` — never `width`), library ladder (**Lenis → GSAP+ScrollTrigger → Locomotive**), **max 1 pinned sequence per page** + vertical mobile fallback.
- **Cursors, Media Showcase & Micro-Interactions (§39.5–39.7):** Approved cursor whitelist (`StickySnapCursor`, `CardSpotlight`, capped `CursorDotGrid`, 34-pt SVG `CometTrailCursor`, `ClickRippleLayer`, `MagnetField`, `PressToFlattenHero` w/ non-drag toggle) & decorative fairy-dust/rainbow blacklist; native cursor never hidden by default. Pick ONE non-LCP intro (`KeyholeIntro`, scroll-scrubbed `SvgMaskReveal`, `TypeAsMaskHero`, `PixelStepReveal` `18→15→12→9→clear`). Micro-interactions (`CopyMorphButton`, `FloatField`, `DrawFillWakeStepper`, map-only `MapPinDrop`, `FlyIntoBinDelete`, `FollowReturnPhotoViewer`) + 7 Inbox patterns, live positive / blur error validation, asymmetric exit-faster timing, and decaying error shake.

---

## 40. Scroll-Driven 3D & 3D World Websites

**Authoritative reference:** [`references/scroll-3d-and-worlds.md`](./references/scroll-3d-and-worlds.md)
**Companion implementations:** `Gokulraj-templates` (`components/scroll-3d/`, `templates/3d-experiences/worlds/`)

- **Shared 3D Rules (§40.0):** **Cheap-device FPS gate** (flagship-only claims rejected — name test device class & measured FPS; if mid/low-end phone drops below usable FPS, Reduced tier becomes default); **4 mandatory fallback tiers** (`1. Full → 2. Reduced [cut post/transmission first] → 3. Guided/Static → 4. Plain HTML`) with full DOM parity at every tier; **HTML paints LCP first**, 3D lazy-loads behind it and pauses off-screen / when tab is hidden; reduced-motion uses static/jump-cuts; **Asset Budget Table before building** (`<= 25%` per non-hero model, clone/instance, size-budgeted in-world skybox vs 2D HDR default); per-asset licence verification; explicit **When NOT to use 3D** gate (checkout/forms/docs/SEO-critical/data-capped pages).
- **Scroll-Driven 3D (§40.1):** Static-object anti-pattern test; authoring decision rule (**Theatre.js** visual camera timeline vs **GSAP ScrollTrigger** code-synced vs **Spline** concept w/ poster vs **R3F/Three.js** tiering/budgets); `ScrollCameraScene` (`ease: "none"`, reversible); `StationsScene` (campaign/portfolio microsites only, DOM deep-links + keyboard/SR path); `VelocityGrid` (`fract()` shader uniform, flat under reduced-motion); `RefractiveHero` (verified Three.js `MeshPhysicalMaterial` API — `transmission` cut first in Reduced tier); pinned canvas with selectable DOM overlay (`aria-hidden` canvas).
- **3D World Websites (§40.2):** Bounded archetype first (`WorldShell`, `IslandPortfolio`, `CitySitemap`, `MuseumHall`, `LandscapeDiorama`); **POI navigation primary** with persistent 2D nav chrome & guided path default (free orbit opt-in, zero forced roll/FOV kicks); **HTML-inside-shell** with zero unique canvas-only content; **`ENTER WORLD` gate** using `components/loaders/` never blocking LCP; avatar-as-host; discrete mood cycle (`noon | dusk | midnight`); **10-layer droppable rendering stack** (drop god rays → bloom → fog → particles → water → GTAO → PCSS → foliage → terrain → IBL); opt-in budgeted ambient audio; mobile touch-orbit + tap-POI or guided-tour default.

---

## 41. Realistic 3D Rendering, Materials, Lighting, Geometry & Blender-to-Web Pipeline

**Authoritative reference:** [`references/realistic-3d-pipeline.md`](./references/realistic-3d-pipeline.md)

- **Realism Floor (§41.0 — Never Cut, ~Zero Cost):** Environment IBL + ACES Filmic tone mapping + correct color space + varied roughness + beveled edges + contact grounding. **Look-dev build order:** Materials first → sun/shadows second → reflections/atmosphere third → fog + tone grade last (enable one layer at a time and inspect before adding the next). **Fake-scene audit order:** `environment → roughness variation → edges → grounding → lights → color pipeline → post`.
- **Materials (§41.1):** Pure-diffuse albedo (**NO baked shadows**), OpenGL `+Y` normal, roughness, AO, height/displacement only where silhouette demands (first cut on web). **Ban uniform default roughness** on hero/visible meshes — scratches, smudges, fingerprints, and dust modulate roughness first (`~0.05` polished metal → `~0.80` sanded matte; beware `gloss = 1 − roughness` import inversion). **Binary metalness (`0` dielectric / `1` bare metal)** with bright doc-verified metal F0 base tints (`>= 0.5` linear; verified Gold/Copper/Iron/Aluminium reference ranges in `§41.1.3`). Subtle imperfections only (heavy grunge banned as default). Verified Three.js r152+ color spaces (`SRGBColorSpace` for color/emissive maps; `NoColorSpace` linear for data maps), grazing-angle `texture.anisotropy` capped by `getMaxAnisotropy()`, screen-size texture tiers (`2048/1024/512`) inside §40.0.4's KB budget, KTX2 (`ETC1S` color / `UASTC` normal & ORM) preferred with WebP/JPG fallback, and per-asset license verification (§40.0.5).
- **Lighting & Rendering (§41.2):** Black/dark metal = missing environment, not missing light. Default zero-KB `RoomEnvironment` PMREM for standard/cheap tiers; size-budgeted HDRI (`HDRLoader`) Hero tier only; **environment choice IS the mood state** (§40.2). Kill flat ambient; enforce **3-point contract** (low golden-hour key `<45°` = only shadow caster by default; opposite fill ratio = mood dial; rim = separation). Verified Three.js color pipeline (`SRGBColorSpace` textures + `ACESFilmicToneMapping`, exposure `1` tuned per scene + `SRGBColorSpace` output + `OutputPass` when using `EffectComposer`). **Grounding tiers in cost order:** baked AO/vertex colors → contact-shadow decal → ground shadow catcher → dynamic PCSS/SSAO (shadowless `RectAreaLight` must pair with contact/baked grounding; baked lighting is a named static-scene tier). Aligned Reduced-tier cut order (`DOF/motion-blur/CA/grain/vignette → volumetric/god rays → planar/SSR → GTAO/SSAO → bloom → shadow samples/map size → displacement → DPR cap`), with AA + DPR caps verified by §40.0.1's cheap-device FPS gate.
- **Geometry & Scene (§41.3):** Bevel every visible edge (`1–2` segments + smooth/weighted normals; razor-sharp edges banned on hero/close meshes); real-world metres + applied transforms + relative scale audit; non-overlapping UVs; distant LODs w/ baked normals; flush contact grounding with darkest seam + crevice AO; `InstancedMesh` with mandatory per-instance rotation/scale/color jitter + clustered placement (identical grid clones banned); tier-budgeted foliage cards + vertex wind sway + mobile instance caps.
- **Blender-to-Web Pipeline & Diagnosis (§41.4–41.5):** Cycles for baking/hero preview; **Eevee / neutral glTF viewer is shipping truth**. Bake every procedural node (Noise, Voronoi, Ramps, AO/Bevel/Pointiness) into PBR textures and rebuild as **one Principled BSDF**; export AO via Blender's `glTF Material Output` `Occlusion` socket (packed linear ORM: `R=AO / G=Rough / B=Metal`). Export checklist: **Apply Modifiers** (off by default in Blender glTF!), apply transforms (`+Y Up`), convert curves/text/particles & realize Geometry Nodes, rebuild World/lights in Three.js, compress with Draco/`gltfpack` + KTX2, and **re-import the GLB for side-by-side comparison** before integrating. Use the **11-row Symptom → Cause → Fix Diagnosis Checklist (§41.5)** whenever a scene looks off.

---

## 42. Mobile Navigation Architecture & Mobile-Fix Checklist

**Authoritative reference:** [`references/mobile-navigation-and-fixes.md`](./references/mobile-navigation-and-fixes.md)
**Companion implementations:** `Gokulraj-templates` (`components/mobile-nav/`, `components/tab-bar/`, `components/navigation/`)

- **Mobile Navigation Decision Rules (§42.1):** Choose by destination count and frequency, never fashion: **3–5 daily destinations = bottom tab bar** (`>5` tabs is clutter → overflow to `"More"` tab or secondary drawer; **hidden primary nav is banned**). **Drawer / hamburger menu = secondary/rare items ONLY** (settings, help, account, sign-out). Full-screen overlay menu only for portfolio/brand/marketing with few destinations; floating pill nav = marketing/premium tab bar; segmented control / top tabs switch views within one section (+ search for large sets); **breadcrumbs strictly at depth `>2`** (flat 2-level breadcrumbs banned); single screen + clear back for one main task; stack navigation for drill-in flows; hub & spoke grid for fintech-style launchpads; bottom sheet for contextual same-screen actions; command search as an additive layer never replacing primary nav.
- **Gestures, Center Action & Adaptive `<300ms` Morphs (§42.1.2–42.1.4):** Swipe-between-tabs, swipe-back, hold-for-shortcuts, and sheet drag are accelerators ONLY — never the sole route. Inline Create as a normal tab (icon + label) if it is a destination; FAB/speed-dial ONLY for a sheet-opening action, never obscuring neighboring tabs. Named adaptive tab-bar patterns (morph-to-search, plus-opens-action-sheet, docked now-playing bar, shrink-on-scroll, bar-grows-into-menu, overflow `"More"`, bottom-anchored search) MUST complete **under `300ms`** — `MorphNav`'s legacy `~1.42s` open (§38.3) is a **known timing violation to fix, NOT a pattern to copy**.
- **Orientation Trio, Tab Craft & Verified Dimensions (§42.1.5–42.1.6):** Active tab always marked (filled/brand tint; *"nothing marked"* fails); slide between peer tabs (`<300ms`, instant under reduced motion); keep tab bar still in app/commerce contexts (marketing may shrink on scroll without removing mid-task or losing active state). Icon (`20–24px` consistent outline set; profile may use avatar + dot) + **Title Case** label (`11px–12px`, never ALL CAPS), equal grid spacing, bottom thumb-zone placement (**top-only primary actions banned on mobile**), `56px–64px` web content band (`49pt` iOS HIG / `80dp` M3) + `env(safe-area-inset-bottom, 0px)` with `viewport-fit=cover`, and `>= 44×44px` floor (`>= 48×48px` under `@media (pointer: coarse)`).
- **Mobile Fix Checklist (§42.2 — Symptom → Cause → Fix):**
  - **P0 (zero tolerance):** Sideways scroll (`width: 100%`, `border-box`, `max-width: 100%`, `min-width: 0`, break long strings, red-outline debug pass, never mask bugs or break sticky with `overflow-x: hidden`); hero cut-off (`min-height: 100svh` default for stability vs `100dvh` only for live-tracking app shells/modals); hover-unreachable actions (gate behind `@media (hover: hover) and (pointer: fine)`, never hide primary action); iOS input zoom (`font-size: max(16px, 1rem)` + `inputmode`, banning `user-scalable=no`/`maximum-scale=1`); modal scroll chaining (`overscroll-behavior: contain` + scroll lock); fixed bar/notch clearance (`env(safe-area-inset-bottom)`); `375px` tables→cards `<640px` + contained `<pre>` scroll.
  - **P1:** Separate icon size vs `>= 44–48px` hit targets under `@media (pointer: coarse)`; thumb-zone primary CTA + one-thumb test; single slim sticky bar budget + MDN-verified `scroll-margin-top: calc(var(--header-h) + 16px)`; ban full-screen landing popups before content; KPI `nowrap` + capped `clamp()`; `rem`/`clamp()` scaling (root `vw` font-size banned); mandatory viewport meta + real-device QA.
  - **P2 (doc-verified platform gaps):** `interactive-widget=resizes-content` + `window.visualViewport` `--keyboard-inset` iOS fallback; `touch-action: manipulation` + explicit `:active` when clearing tap highlight; cheap-Android mobile JS (`<= 170 KB`) & CWV (`LCP<=2.5s`, `INP<=200ms`, `CLS<=0.1`); explicit image dimensions/`srcset`/CLS; subsetted `WOFF2` + `font-display: optional`/`swap` w/ metric overrides; outdoor contrast headroom (`>= 7:1` target on primary actions); `autoplay muted loop playsinline` + `poster` + reduced-motion/Save-Data pause; `scrollbar-gutter: stable` (or `--scrollbar-w` compensation) for modal scroll-lock jump.

---

## 43. Hero Pages Architecture, Archetype Taxonomy & Conversion Copy Stack

**Authoritative reference:** [`references/hero-pages-rules.md`](./references/hero-pages-rules.md)
**Companion implementations:** `Gokulraj-templates` (`components/heroes/`, `previews/heroes.html`, `templates/landing-pages/`)

- **18-Archetype Job Taxonomy (§43.1):** Choose the hero by page job, never habit or recycled switcher (`§1.0` preserves the ban on defaulting to a 2–3 image rotating switcher): `Centered Minimal`, `Classic Split` (never unexamined default), `Split-Interleaved` (product in headline gap), `Full-Bleed Magazine Cover`, `Cinematic Product`, `Gallery Row / Wall`, `Orbit Hero`, `Bento Hero` (every tile earns its place), `Grid Commerce`, `Interface Product` (real UI screenshot), `Masthead / Wordmark` (unknown brands MUST pair with descriptive subhead), `Typography-Led`, `Type + 3D` (`§40–41`), `Cursor / Interactive` (static touch equivalent mandatory), `Scroll Cinematic Zoom` (message legible BEFORE zoom), `Inline-Media Headline` (legibility preserved), `Form-Led Lead Hero`, and `Commerce Product Hero` (price + Add to Cart only when immediate purchase is the primary job; complements `§38.6` real-SKU variant heroes).
- **Copy Stack & Conversion Craft (§43.2):** First painted desktop + mobile frame must pass the **3-Question Above-the-Fold Test** (*What do you do? Who is it for? Why should I care?*). Headline delivers one concrete promise (outcome-led for cold traffic; pain-named when audience self-identifies); subhead clarifies/qualifies and **never repeats the headline smaller**. Primary CTA states the concrete next step (*"Book a 15-minute demo"* — generic *"Learn more / Get started"* banned as an AI tell). Hero media proves the claim (`§37` HDR real photography when user gives none). Form-led/conversion heroes pair the CTA/form with **exactly 3 objection bullets** ordered most-common first, match form field count to lead-quality goal (`>= 16px` inputs, `<form onSubmit>`), and strip anything not serving the one action.
- **Social Proof Placement (§43.2.6):** At most **one restrained proof line** near the CTA when genuine data exists; full proof lives directly beneath the hero (below the fold). **Zero invented stats, ratings, or testimonials.**
- **Layout Intent Split (§43.3):** Brand/editorial/portfolio heroes may spread elements spatially across the canvas (`references/hero-composition.md`); SaaS/lead/commerce heroes cluster `headline → sub → CTA/form → 3 objection bullets / proof line` tightly beside or over clear media space.
- **LCP, Reduced Motion & Verified Sizing (§43.4):** Exactly **one LCP hero asset** (`loading="eager"`, `fetchpriority="high"`, explicit dimensions/aspect-ratio); secondary orbit/gallery/bento media compressed and deferred (`loading="lazy"`). Legible in the first painted HTML frame (`§39.0` — animation enhances, never gates LCP); static `prefers-reduced-motion: reduce` fallback mandatory. Derive sizing from `references/typography-direction.md` fluid `clamp()` tokens and `min-height: 100svh` (`§42.2`, noting reference reels supply no sizing specs), with true `375px` mobile recomposition and `>= 44px` tap targets.

---

## 44. Typography System, Micro-Typography & Kinetic Type Guardrails

**Authoritative reference:** [`references/typography-system-rules.md`](./references/typography-system-rules.md) (extends [`references/typography-direction.md`](./references/typography-direction.md))
**Companion implementations:** `Gokulraj-templates` (`components/typography/`, `previews/typography.html`)

- **Single-Typeface Default & Oversized Display (§44.1):** Treat a single strong typeface (with real weight/optical range) as the premium default — build hierarchy through size, weight, optical size, tracking, and 3-level contrast before adding a second family. Limit oversized edge-to-edge display lockups to **1 per viewport** (`clamp()`, leading `1.0–1.1`, `overflow-x: clip`).
- **Scale, Measure, Leading & Tracking Ladder (§44.2):** Page scale `5–6` steps (`16 / 20 / 24 / 32 / 48 / 64` fluid tokens), **`<= 3–4` sizes per single view/hero** (random off-scale sizes banned). Body default `>= 16px` (`16–18px`), `60–70ch` measure (sub-`14px` strictly as documented editorial short-measure exception). Leading/tracking: headings `1.0–1.15` (`-0.01em` mid → `-0.03em` hero); body `1.5–1.6` (`0em` — squeezed body tracking banned); uppercase labels `+0.06em–0.1em`.
- **Contrast Pairing & OFL License Discipline (§44.3):** Pair across `>= 2` contrasting axes; small UI/body text stays clean sans; single italic word is an AI-slop tell unless systematic; monospace strictly for labels/stats/metadata (never body or reflex eyebrow). Verify commercial licenses per foundry; safe SIL OFL-1.1 presets include `Inter` single-family, `Anton + Instrument Serif + Inter`, `Plus Jakarta Sans + IBM Plex Mono`, and `Newsreader + Inter`. **Explicitly flag Indic/multilingual cross-script pairings as a known gap — never invent unverified script pairings.**
- **Kinetic Type & Marquee Guardrails (§44.4):** Expressive tier only, **max 1 per page**, brand-matched custom easing (generator presets banned). Prefer scroll/drag-reactive marquees; any looping track MUST pause on hover & focus, mark duplicate tracks `aria-hidden="true"`, stay legible at rest, stop cleanly under `prefers-reduced-motion: reduce`, and never hold essential copy.
- **11-Point Micro-Typography & Font Performance Checklist (§44.5–44.6):** Reserved bold width on nav/tabs (`::after` `attr(data-text)`), `@supports (text-box: trim-both cap alphabetic)` (MDN/Baseline 2026 verified — both keywords, text-bearing headings/buttons/badges only, never long-form prose), `text-underline-offset: 0.2em`, `sup { line-height: 0 }`, fluid `clamp()` with `rem` zoom safety, `font-variant-caps: all-small-caps` on short acronyms only, curly quotes/apostrophes, middle truncation for filenames/IDs, `hyphens: auto` with `lang`, `-webkit-line-clamp` card titles, proximity + 3-level contrast before borders; variable WOFF2 for `>= 3` weights/axes vs subsetted static WOFF2 for 1–2 weights + metric-matched `swap` or `optional` for zero CLS.

---

## 45. Search Bars, Command Palettes & WAI-ARIA Combobox Rules

**Authoritative reference:** [`references/search-bars-rules.md`](./references/search-bars-rules.md) (deduplicated with `SearchUnroll`, `ForgivingSearch`, `BottomSearchBar`, and `AdaptiveTabBar` in `§42.1.4`)
**Companion implementations:** `Gokulraj-templates` (`components/search/`, `previews/search.html`)

- **Context-Driven Pattern Selection (§45.1):** **Pill field** is the default for primary search; **Expanding icon-to-field** for secondary/space-constrained headers (**click/tap/focus trigger ONLY — never hover-only**, `<= 300ms`, focus outline preserved, zero layout jump); **Command Palette** (`⌘K`/`Ctrl+K`) for apps/docs/dashboards as an accelerator layered on visible entry (**never sole search on commerce/marketing**); **Name Pill mobile bottom tab search** for thumb-zone app/commerce navigation; **Autocomplete** for large corpora.
- **Command Palette Anatomy & Fuzzy Honesty (§45.2):** Native `<dialog>` or focus trap, pinned auto-focused input, grouped results with category labels, recents first, per-row shortcut hints, `ESC` chip, and platform-correct `⌘K` (macOS) / `Ctrl+K` (Windows/Linux) trigger hint. **"Fuzzy" MUST mean real scored fuzzy matching** — label substring/prefix filtering honestly.
- **Empty-Query Order, States & Rotating Placeholders (§45.3):** Empty-query dropdown strictly orders **Recents (persisted & removable) → Trending (real data only, never fabricated) → Shortcut hints**. Suggestion rows show title + one-line subtitle + match highlighting + async searching status line. Support all 6 states (`default / hover / focus / typing / filled+clear / loading`) with **no auto-return timers**. Rotating placeholders use concrete example queries only, pause on focus/hover, stop after first interaction, turn off in reduced motion, and always keep a real `<label>`.
- **Doc-Verified WAI-ARIA 1.2 Combobox & Keyboard Contract (§45.4):** `<input role="combobox" aria-expanded aria-controls aria-autocomplete="list" aria-activedescendant>` keeping DOM focus on the input while `ArrowDown`/`ArrowUp` move active `<li role="option" aria-selected>`, `Enter` runs, `Escape` closes and restores trigger focus; polite `aria-live="polite"` result count region; labelled `>= 44px` clear button returning focus to input; `font-size: max(16px, 1rem)` + `inputmode="search"`; animation never blocks typing.
- **Explicit Known Gaps (§45.5):** Voice/image entry, faceted search, and no-results recovery are explicitly flagged as unverified gaps outside this module — do not improvise them without dedicated verification.


