# UX & Design Rules — Reel-Derived Rulebook

> **What this is:** rules only. No templates, no components to copy.
> Every rule below is a decision an agent must make (or a mistake it
> must not make) when building, redesigning, or auditing a frontend.
> Distilled 2026-12-26 from 23 short-form design references (listed at
> the end), deduplicated, and reconciled with the rest of this skill.
> Where a rule conflicts with an earlier section, the resolution is
> stated explicitly — never silently pick one.

**How to use:** before shipping any screen, run the checklists in
§12–§14. When a user asks vaguely ("make it premium / realistic /
expensive"), translate the request into the exact named rules and
patterns below (§1, §10) instead of guessing.

---

## 1. Name the effect, never say "make it realistic"

Vague quality words ("realistic", "premium", "modern", "clean") tell
an agent almost nothing. Always name the exact technique and where it
applies.

### 1.1 Rendering / 3D vocabulary (use these exact terms)

Procedural texture/noise, normal mapping, displacement mapping,
roughness map, texture splatting, tile color variation, peeling
paint, alpha mask, decal projection, interior mapping, physically
based rendering (PBR), ambient occlusion, soft (directional)
shadows, subsurface scattering, planar reflection, water caustics,
fresnel rim light, volumetric fog, atmospheric scattering, emissive
material/bloom, bioluminescence, ACES filmic tone mapping.

Rule: pick ONE detail that looks off, name the effect, say exactly
where it belongs ("interior mapping on the tavern windows so rooms
are visible as the camera passes"). One keyword per pass/agent;
each pass may only improve what already exists.

### 1.2 UI vocabulary (ask for parts by their correct name)

Picker wheel, tooltip, rating stars, accordion, search bar, action
sheet, avatar stack, switch, breadcrumbs, slider, modal, context
menu. If you can name it, you can build/spec it precisely; unnamed
parts get reinvented badly.

---

## 2. UX laws (hard rules, with the numbers)

1. **Jakob's law** — users expect your app to work like apps they
   already use. Don't reinvent the tab bar or standard patterns.
2. **Hick's law** — every extra choice slows decisions. One main
   action per screen; cut menus (8 choices → 3).
3. **Fitts's law** — big, close targets win. Primary action near
   the thumb (bottom on mobile), ≥44px hit areas (see §7.2).
4. **Von Restorff effect** — what looks different is remembered.
   Exactly one memorable/distinct element per view.
5. **Doherty threshold** — respond in <400ms or it feels broken.
   Show something the moment the user taps; never wait on the
   server to acknowledge input (optimistic UI / skeleton).
6. **Miller's law** — people hold only a few items at once. Chunk
   long forms and content into steps/groups.
7. **Goal-gradient effect** — people move faster near the finish.
   Progress starts partially full, never at a discouraging 0.
8. **Aesthetic-usability effect** — good-looking feels easier to
   use. Polish is functional, not decoration; don't skip it.
9. **Peak-end rule** — people remember the best moment and the
   last one. End flows (onboarding, checkout, success) on a win.
10. **Closure** — let the next card peek (~32% visible) so users
    know there is more to scroll.
11. **Figure-ground** — dim/step back everything behind the focus
    (backdrop contrast drop); stage the focus, nothing fights it.
12. **Banner blindness** — important UI must not look like an ad,
    or it will be ignored like one.
13. **Parkinson's law (forms)** — prefill everything you already
    know (30 fields → 7). Smart defaults, always overridable.
14. **Connectedness** — visually connect the steps of a flow
    (line, numbering, shared container) so it reads as one journey.
15. **Choice overload** — fewer options up front converts better
    (3% vs 30% bought in the reference test). Progressive disclosure.

---

## 3. Motion & animation rules

### 3.1 The 19 terms (know them, use them deliberately)

- **Rolling numbers** — when a number changes, roll the digits so
  direction/magnitude is visible.
- **Staggering** — entries arrive one after another, not all at once.
- **Exaggeration** — exaggerate feedback to emphasize the moment.
- **Shared element transition** — shared elements animate into the
  next page/state; the eye never loses the object.
- **Origin awareness** — things grow out of where they were
  clicked/tapped, not from an arbitrary center.
- **Morph** — the element itself becomes the next state (button →
  spinner → checkmark).
- **Scroll snap** — a flicked carousel locks onto a whole card.
- **Squash and stretch** — squish on impact/tap, expand in motion.
- **Rubber banding** — pull past the end: it stretches with
  resistance, then springs back. Hard stops feel broken.
- **Labour illusion** — show the work while people wait (steps,
  progress), don't show a bare spinner.
- **Doherty threshold** — see §2.5.
- **Anticipation** — small wind-up/charge before the animation.
- **Skeleton screens** — show the shape of what's loading, not a
  spinning circle.
- **Fitts's law / Von Restorff** — see §2.
- **Change blindness** — quiet corner changes go unseen; fly the
  item to the cart / animate to the destination.
- **Interruptible motion** — users can change their mind
  mid-animation; every transition must be cancellable/reversible.
- **Peak-end rule** — see §2.9.
- **Fling** — momentum/inertia carries motion after release.

### 3.2 Micro-interaction rules

1. **Pulse to confirm** — success is felt, not just read: checkmark
   draws in + element pulses once. Apply to save/submit/add-to-cart.
2. **Expand the same element** — never swap one element for
   another; grow/morph the same object (shared layout).
3. **Crossfade icons with blur + scale** — icon state changes
   (play→pause, menu→close, like→liked) never hard-swap.
4. **Reveal with masks** — content reveals through mask/clip
   (text lines, images), not plain fades.
5. **Frequency of use** — the more often an action is used, the
   LESS it animates. Daily actions (search, theme toggle, command
   palette) are instant; rare moments (first success, onboarding
   finish) earn full animation. Animation budget is spent
   inversely to frequency.
6. **Animate only useful feedback** — motion communicates state,
   hierarchy, continuity, or spatial relationship. Nothing else.

### 3.3 Easing system (per part, never one curve for everything)

- `--ease-enter: ease-out` — menus/drawers opening: fast start,
  soft landing.
- `--ease-exit: ease-in`, and faster than enter — modals closing.
- `--ease-move: ease-in-out` — navbar shrink, layout moves.
- Duration scales with distance: back-to-top over a full page in
  300ms reads as a jump; longer trip = longer time.
- **Linear only** for progress bars and spinners.
- Default band 150–700ms, GPU transform/opacity only, no bouncing
  (except deliberate rubber-banding), no layout thrash.
- `prefers-reduced-motion`: instant state change, always.

---

## 4. Navigation rules

### 4.1 The 7 premium patterns (choose by name, one per site)

1. **Full-screen nav** — menu from top, page shifts/scales down,
   staggered text micro-animations per link.
2. **Morphing nav** — panel morphs width/height to fit each item's
   content; no jump cuts.
3. **Expanding notch** — tiny top pill expands on scroll, shows
   current section (scrollspy), collapses at top.
4. **Top drawer** — drawer from top, backdrop darkens page, links
   stagger in like choreography.
5. **Page switcher** — current page scales down, other pages appear
   beside it as visual previews; pick pages, not text links.
6. **Expanding bar (Apple-style)** — title + CTA glide (FLIP) to new
   positions on scroll while links fade in around them.
7. **Bottom floating nav** — bottom bar morphs into the close
   button while the menu grows upward above it.

### 4.2 Smart header rule (default for commerce/content sites)

Hide on scroll down, return instantly (<500ms) on scroll up. Never
fully disappear, never permanently fixed eating viewport. Evidence
(Joseph Joseph test): hide-and-return header raised purchases 6%
and revenue/visitor 15.5%; a header that simply disappeared cut
add-to-basket 15%. Shoppers need menu/search/cart — just not while
looking at the product.

### 4.3 Tab bar rules (10 patterns, touch-first)

Shrinks on scroll; floating pill; bottom bar grows into menu;
swipe sideways between tabs; tab icon animates on tap; search at
the bottom by the thumb; side drawer pushes screen over (doesn't
overlay); press-and-hold tab for shortcuts; big title collapses
into top bar; swipe back from anywhere. Safe-area insets, ≥44px
targets, squash feedback on tap. (Jakob's law still applies:
pattern novelty must not break learned behavior.)

### 4.4 Page transition rules (7 patterns)

Bending images (next page slides up from underneath, choreographed
text/images); scribble reveal (SVG line scribbles over, reveals
next page); clip reveal (new page opens from a small box to full
screen); fade & sweep (fade out, dark gradient sweeps, fade in);
color stack (old shrinks/fades down, new rises from bottom, both
choreographed); diagonal clip reveal (+ title blur-to-sharp);
logo cover (cover rises with logo animation, reveals page beneath).
Rules: interruptible mid-transition, reduced-motion = instant swap,
never delay reading/navigation for the effect.

---

## 5. Showcase animation rules (expensive-feeling, budgeted)

Floating card gallery (scattered images gather into rotating ring,
settle into tilted wall on scroll); underwater repel (cursor
ripples page, bending text/images); portfolio binder (cover opens
like a book, pages turn, side tabs jump to case studies); 3D
project wall (dark 3D thumbnail floor tilts/glides with cursor
inertia); 3D card cluster (slow auto-rotate, swings with cursor).
Budget: 60fps, transform/opacity where possible, pause off-screen,
DPR cap 1.5, lazy-init WebGL, static fallback for low-end and
reduced-motion. Depth only when it improves the experience.

---

## 6. Typography, color & layout rules

### 6.1 20 practical tips

1. Left-align long text; never center paragraphs.
2. Button text ≈ half the button's height.
3. Body text regular weight — if everything's bold, nothing stands out.
4. Tint grays slightly (e.g. blue); pure gray looks dull.
5. Keep Delete far away from Save.
6. Headline line-height tighter than body.
7. Layer a few small shadows; one big shadow looks fake.
8. Sentence case labels, not Title Case.
9. On colored backgrounds, tint the text — don't use pure black.
10. Align text on the baseline, not the center.
11. Labels above fields; placeholders disappear and are not labels.
12. One hue across every shade of a color scale.
13. More horizontal than vertical padding in buttons.
14. Buttons say what they actually do ("Save changes", not "OK").
15. More space above headings than below them.
16. Mute/tone down brand colors in dark mode.
17. Right-align numbers so digits line up (tabular-nums).
18. Stacked-text gap = the smaller text's height.
19. Empty states get a CTA.
20. Landing-page CTAs bigger than feels normal.

### 6.2 Gradient psychology (brand surfaces only)

- **Warm** — peach, coral, rust (red→orange) on cream.
- **Trustworthy** — turquoise, teal, navy (blues read reliable)
  on mint/ice.
- **Expensive** — oatmeal, taupe, charcoal (muted = luxury) on ivory.
- **Futuristic** — sky blue, lilac, electric blue (saturated = new)
  on ice.
Each blends out of a pale base. **Conflict resolution:** §8 says
"kill the gradient" — that bans decorative gradient backgrounds/
text as a substitute for real imagery. Gradient presets above are
for deliberate brand surfaces (hero wash, section tint) with a
named emotional intent, never default blue-purple slop.

---

## 7. Implementation hygiene rules (apply everywhere)

1. Disable submit + change label while its request runs; a double
   click must never send twice.
2. 44px hit areas on small icon buttons via pseudo-element
   (`position:absolute; inset:-10px`); icon stays small.
3. Dark-mode theme set in a blocking `<head>` script; never flash
   the wrong theme on refresh.
4. `aspect-ratio` (or width+height) on every image; no layout
   shift as images load (CLS = 0 target).
5. Inputs wrapped in `<form onSubmit>`; Enter submits.
6. `scroll-margin-top` = sticky header height on every anchored
   heading; headings never land under the header.
7. Validate on blur/submit, not every keystroke; re-check while
   typing only after a field has shown an error.
8. Failed request = error message + retry button. Never an
   infinite spinner, never a blank screen.
9. Toasts pause their timer on hover/focus.
10. Open Graph image on every shareable page.
11. Keyboard: Esc closes overlays, focus trap in modals/menus,
    visible `:focus-visible` rings, aria-expanded/controls,
    semantic `<nav>`/`<main>`, labels on icon buttons.
12. Responsive at 375px: recompose, don't shrink; no horizontal
    scroll; tap targets ≥44px.

---

## 8. Anti-slop rules

### 8.1 20 unslop rules (pre-ship checklist)

Delete filler badges; drop redundant labels; don't italicize a
random header word; mono only where needed; use a design system;
show the actual product; enlarge the main feature; group with
spacing; specific headlines; emphasize the CTA; one accent color;
consistent icons; remove embellishments; inner radius = outer
radius − padding; text contrast ≥ WCAG AA; wrap headlines
properly (no orphans); align by eye, not pixels; tabular numbers;
loading states everywhere; animate only useful feedback.

### 8.2 $30K website rules (landing pages)

One real photo; kill decorative gradients; text behind subject;
accent color sampled from the photo; no gradient text; no AI
badges; say what you sell in the hero; fix orphan words; no emoji
cards; real numbers/social proof (never fake); glassmorphism once
maximum; scarcity only if true; rename generic buttons to specific
actions; one primary button; kill glows; logo = wordmark; corner
details; design for scroll storytelling.

---

## 9. E-commerce rules

1. Sticky action bar: price + CTA always reachable.
2. One primary button per view.
3. Total price upfront (fees/shipping estimate before checkout;
   no surprises).
4. Live preview for anything customizable.
5. Forgiving search: typo-tolerant, synonyms, suggestions,
   "did you mean" — never a dead end.
6. Icons always paired with text labels in commerce UI.
7. Inline validation (§7.7).
8. Address autocomplete with manual fallback.
9. Smart defaults / prefill (§2.13), always overridable.
10. Recently viewed rail with closure peek (§2.10).
11. **Size advisor over size charts:** height/weight/body-shape/
    fit-preference → recommended size + fit-match %; data stays on
    device; chart as fallback. Accurate sizes = fewer returns.
12. **Premium product page — perceived-value bans:** no stacked
    sale banners, no bestseller-badge clutter, no crossed-out
    price + coupon noise, swatches not dropdowns for variants,
    product photo with breathing room (not full-bleed zoom), no
    fake countdown timers, no emoji trust rows, restrained CTA,
    short title (specs below). The page sets the price in the
    customer's head; every cheap-looking element lowers it
    (reference: nine additions took a $5,800 watch page to looking
    like $500).

---

## 10. Data table rules (dashboards/admin/SaaS)

1. Drop the grid: only a thin line between rows.
2. Numbers right-aligned, one consistent format, tabular-nums.
3. Status = pill: color + dot + one word.
4. Row actions hidden behind one ⋯ menu.
5. Quiet header: small, gray, uppercase.
Plus: sortable columns with `aria-sort`, sticky header, skeleton
loading rows, empty state with CTA, keyboard navigable, responsive
card-collapse on mobile.

---

## 11. SEO long-tail rule (Search Console playbook)

1. Search Console → Performance → Search results; last 16 months.
2. Filter → Query → Custom (regex): `^(\S+\s+){7,}\S+$`
   (searches of 8+ words only).
3. Sort by impressions. Target: high impressions, CTR < 1%,
   average position 8–15. Meaning: Google shows the page, but the
   page doesn't clearly answer the exact question.
4. On the page that already ranks: add the query word-for-word as
   a heading; answer directly in the first 2 sentences. Add
   FAQPage JSON-LD where supported.
5. Rules: never keyword-stuff; merge near-duplicate queries into
   one heading; strengthen the ranking page instead of creating a
   new one; flag missing facts instead of inventing answers;
   re-measure CTR/position after 2–4 weeks and report before/after
   — no claimed wins without data.

---

## 12. Pre-ship checklist (every screen)

- [ ] One main action, obvious, ≥44px, near the thumb (mobile).
- [ ] Feedback <400ms on every tap/click; skeleton, not spinner.
- [ ] Named patterns used (§1, §4, §5) — no vague "premium".
- [ ] Easing per part (§3.3); frequency-of-use respected (§3.2.5).
- [ ] Unslop pass (§8.1) + hygiene pass (§7).
- [ ] Typography/color pass (§6); contrast ≥ AA; dark mode muted.
- [ ] Reduced-motion, keyboard, focus, Esc, aria — verified.
- [ ] 375px recomposition verified; no horizontal scroll.
- [ ] Empty, loading, error states designed (error = retry).
- [ ] Real content/numbers only; nothing fake.

## 13. Audit questions (ask of any existing screen)

Which UX law (§2) is this breaking? What looks like an ad but
isn't (§2.12)? What animates every time but is used daily
(§3.2.5)? Where does the eye lose the object (§3.2.2)? What
cheap-looking element lowers perceived value (§9.12)? Which
heading would a searcher land under the sticky header (§7.6)?

## 14. Conflict resolutions (explicit)

- Gradients: banned as decoration/substitute imagery (§8);
  allowed as named brand-surface presets (§6.2).
- Novel navigation (§4) vs Jakob's law (§2.1): novelty in motion
  and presentation, never in learned behavior (where things are,
  how back/close works).
- Exaggeration (§3.1) vs frequency of use (§3.2.5): exaggerate
  rare/peak moments; daily actions stay instant.
- Scarcity/social proof (§8.2): only when true; fake urgency is
  slop and a trust violation.

---

## Sources (reference reels, 2026-12-24 → 2026-12-26)

Graphics keywords: instagram.com/reel/DhOL7zZJbC- ·
instagram.com/reel/DhVKMwOzeMP · Navigations:
instagram.com/reel/DhWYEeGh4As · Named parts:
instagram.com/reel/DhWBgL4OUO8 · Page transitions:
instagram.com/reel/Dg0tPH4Il5C · Tab bars:
instagram.com/reel/Dgtu1cRyLXi · $30K rules:
instagram.com/reel/DhON9fPBEno · Expensive animations:
instagram.com/reel/Dg2msKPR1Ed · Unslop:
instagram.com/reel/DfcnAJFhAa1 · Gradients:
instagram.com/reel/DhYOXHURKHe · 19 terms:
instagram.com/reel/DgtLoz2p3c7 · 9 laws:
instagram.com/reel/DgxygUcOb7F · Smart header:
instagram.com/reel/DgCbBRSoaXl · SEO regex:
instagram.com/reel/Dgf9y5BByAd · 6 laws:
instagram.com/reel/Del7XTgsuwI · 20 tips:
instagram.com/reel/DgIYTG0xNrM · E-commerce tips:
instagram.com/reel/Dg5dwfkizu0 · Product page:
instagram.com/reel/Dg9wVogxNtV · Size advisor:
instagram.com/reel/DhPwKAYtj9d · Data tables:
instagram.com/reel/Dgx2yHWpc6Z · Easing:
instagram.com/reel/DhPhZHwAid6 · Niche hacks:
instagram.com/reel/DgQVFa-RMeZ · Micro-interactions:
instagram.com/reel/DgOXXIOtR2O

Rules were rewritten in this project's own words as decision
rules; no code, copy, or assets were taken from the references.
