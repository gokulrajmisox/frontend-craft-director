# Mobile Navigation Architecture & Mobile-Fix Engineering Rules

**Governing section:** [`skill.md` Section 42](../skill.md#42-mobile-navigation-architecture--mobile-fix-checklist)
**Deduplicated with:** `skill.md` Section 1.0 (3-tier scope, flexible UI / strict UX / real components), `references/ux-design-rules.md` (§§2.3, 3.3, 4, 5, 7.2, 7.4, 7.6, 7.12), `references/named-design-motion-rules.md` (§6.5 `<300ms`, §6.9 `>=44px`, §6.11 fine-pointer hover guard), `references/commerce-craft-and-psychology.md` (§38.1, §38.3 MorphNav, §38.7 anti-slop, §38.8, §38.9 performance, §38.11 craft details), `references/premium-detail-layer-addendum.md` (§39.0 motion tiers), `references/scroll-3d-and-worlds.md` (§40.0.1 cheap-device FPS gate), and `references/content-preservation-and-assets.md` (§37 HDR images).
**Companion implementations:** [`Gokulraj-templates`](https://github.com/gokulrajmisox/Gokulraj-templates) (`components/tab-bar/`, `components/navigation/`, `components/mobile-nav/`).

---

## 1. Mobile Navigation Decision Rules

Choose mobile navigation strictly by **destination count, visit frequency, and hierarchy depth** — never by trend or aesthetic fashion.

### 1.1 Pattern Selection Matrix

| Use Case / Information Architecture | Required Pattern | Hard Constraints |
|---|---|---|
| **3–5 daily top-level destinations** (apps, app-like commerce, dashboards) | **Bottom Tab Bar** (`BottomTabBar`) | Always visible on primary screens. **More than 5 tabs is clutter** — overflow goes to a `"More"` tab or secondary drawer. **Hidden primary nav is banned.** |
| **Secondary / infrequent destinations** (settings, help, account, legal, sign-out) | **Drawer / Hamburger Menu** (`DrawerNav`, incl. push-over variant) | **Secondary destinations ONLY** — never hide primary daily destinations behind a hamburger icon in an app or store. |
| **Portfolio, brand, or marketing site** where navigation is a deliberate event & destinations are few | **Full-Screen Overlay Menu** (`FullScreenNav` / `MorphNav`) or **Floating Pill Nav** (`FloatingPillNav`) | Floating pill nav is the marketing/premium form of the bottom tab bar. Active destination must remain legible when scrolled or shrunk. |
| **View switching within a single section** | **Segmented Control** (`SegmentedControl`) or **Top Tabs** | Use for peer sub-views inside one active destination. Large content sets pair top tabs with persistent **Search**. |
| **Deep hierarchy (depth `> 2`)** | **Breadcrumbs** | **Flat 2-level breadcrumbs (`Home > Page`) are decoration — banned.** Only render breadcrumbs when hierarchy depth is strictly `> 2`. |
| **Single focused task** (checkout step, booking, detail editor) | **Single Screen + Clear Back** | Remove competing chrome; keep an explicit `>=44px` Back control at top-left plus safe cancellation. |
| **Linear drill-in flows** (settings trees, message threads, account details) | **Stack Navigation** | Push/pop directional continuity; preserve scroll position on back navigation. |
| **Fintech / super-app home launchpad** | **Hub & Spoke Grid** (`HubSpokeGrid`) | High-clarity tile grid leading to self-contained spokes that always return cleanly to the hub. |
| **Contextual quick actions on the current screen** | **Bottom Sheet** (`BottomSheet`) | Keeps visual context of the underlying screen; dismissible by backdrop tap, close button, swipe-down accelerator, and `Escape`. |
| **Power-user jump / cross-entity lookup** | **Command Search** | Always an **additive layer on top of visible navigation** — never a replacement for primary nav. |

### 1.2 Gestures Are Accelerators Only

- **Swipe-between-tabs**, **swipe-back**, **hold-for-shortcuts**, and **swipe-to-dismiss sheets** MUST be layered as progressive accelerators on top of visible, tappable, keyboard-operable controls.
- **Never** make a gesture the sole path to any screen, action, or dismissal.

### 1.3 Center Action Rule (Tab vs. FAB)

- If **Create / New** is a top-level **destination** (opens a screen or tab view), render it **inline as a normal tab** with icon + Title Case label.
- Render a **FAB or speed-dial** **only** when it triggers an immediate **action** that opens a sheet/composer on the current screen — and position it so it **never overlaps, clips, or obscures neighboring tabs or labels** (e.g., anchored `>= 16px` above the bottom bar or cleanly inset with dedicated clearance).

### 1.4 Adaptive Tab-Bar Behaviors (`< 300ms` Timing Enforcement)

Seven adaptive tab-bar behaviors are approved as named patterns (`AdaptiveTabBar` / `components/tab-bar/`):

1. **Morph-to-search** — tab bar smoothly morphs into an active bottom search input with clear/cancel button.
2. **Plus-opens-action-sheet** — center/trailing `+` action opens a contextual `BottomSheet` without leaving the current tab.
3. **Docked now-playing / live-status bar** — compact persistent mini-bar docked cleanly above the tab bar (never occluding active content or safe-area insets).
4. **Shrink on scroll** — marketing/content bars compact gracefully on downward scroll and expand on upward scroll (**never** disappear mid-task; active state must survive the shrink).
5. **Bar grows into menu** — bottom bar expands upward into a compact navigation sheet/menu.
6. **Overflow `"More"` tab** — 5th slot opens a clean secondary sheet/drawer when total destinations exceed 5.
7. **Bottom-anchored search** — search trigger and input live directly inside thumb reach at the bottom edge.

> **Hard Timing Rule (Deduplicated with §36 & §39.0):** Every tab-bar morph, tab switch, sheet open, and drawer transition MUST complete **under `300ms`** (`180–260ms` enter `ease-out`, faster `140–200ms` exit `ease-in`). **Known violation notice:** `MorphNav`'s legacy `0.65s + 0.12s + 0.65s` (`~1.42s`) two-phase open sequence in §38.3 exceeds the `<300ms` UI budget and is a **documented violation to fix (compress to `<= 280ms` total in mobile/interactive UI), NOT a timing pattern to copy** onto mobile tab bars or sheets.

### 1.5 Orientation Trio

Every mobile tab bar MUST pass all three orientation invariants:

1. **Active tab always marked:** Use a filled icon variant + brand/accent tint or high-contrast active pill indicator (`aria-current="page"` or `aria-selected="true"`). **"Nothing marked" is an automatic fail.**
2. **Slide between tabs — do not hard-cut:** Use a directional horizontal slide (`< 300ms`, transform-only, instant under `prefers-reduced-motion: reduce`) when switching peer tab panels so spatial orientation is preserved.
3. **Keep the bar still in app & commerce contexts:** Do not hide or bounce the tab bar while the user is browsing products, filtering, or completing tasks. Content/marketing pages may shrink the bar on scroll (`FloatingPillNav` / `ShrinkingTabBar`), but must **never** remove it mid-task and must keep the active indicator visible while shrunk.

### 1.6 Tab Craft, Thumb Zone & Platform-Verified Dimensions

- **Icon + Label:** Always pair icon with a concise **Title Case** label (`Home`, `Search`, `Orders`, `Profile`) — **never ALL CAPS**, never icon-only for core destinations.
- **Icon Consistency:** Use **one consistent outline icon set** across inactive tabs (`20–24px` optical size, uniform stroke weight) transitioning to filled or accented active state. The **Profile** tab may display the user's circular avatar photo + optional notification dot.
- **Grid Spacing:** Equal-width CSS Grid columns (`grid-template-columns: repeat(N, minmax(0, 1fr))`) so every tab claims balanced horizontal space without crowding at `375px`.
- **Thumb-Zone Placement:** Primary navigation and primary CTAs MUST live in the **bottom thumb reach zone** on mobile (`bottom <= ~55%` of viewport height, ideally anchored to the bottom edge). **Top-only primary actions are banned on mobile.**
- **Platform-Verified Dimensions (Apple HIG & Material Design 3):**

| Dimension | Apple HIG (iOS) | Material Design 3 (Android) | Cross-Platform Web Standard |
|---|---|---|---|
| **Bar content height** | `49pt` (`49px`) + bottom safe-area inset | `80dp` (`56–64dp` content + active pill + system inset) | `56px–64px` content band + `env(safe-area-inset-bottom, 0px)` (`min-height: calc(56px + env(safe-area-inset-bottom, 0px))`) |
| **Safe-area inset** | `env(safe-area-inset-bottom)` (`~34pt` on Face ID iPhones); requires `viewport-fit=cover` in `<meta name="viewport">` | System gesture bar inset via `env(safe-area-inset-bottom)` | `padding-bottom: env(safe-area-inset-bottom, 0px)` on every fixed bottom bar; `viewport-fit=cover` enabled |
| **Touch target size** | `>= 44×44pt` (`44×44px`) | `>= 48×48dp` (`48×48px`) | `>= 44×44px` hard floor (§32/§36); prefer `>= 48×48px` under `@media (pointer: coarse)` |
| **Icon size vs. hit area** | `24pt` (`24px`) visual icon inside `>= 44pt` target | `24dp` (`24px`) icon inside `64×32dp` pill / `48dp` target | Visual icon `20–24px`; hit target `>= 44–48px` (strictly separate measurements) |
| **Tab label size** | `11pt` (`11px`) minimum, Title Case, regular/medium weight | `12sp` (`12px`) Title Case, medium weight | `11px–12px` (`0.6875rem–0.75rem`) Title Case, `font-weight: 500–600`, `line-height: 1.2`, `white-space: nowrap` |

---

## 2. Mobile Fix Checklist (Symptom → Cause → Fix)

Deduplicated against `references/ux-design-rules.md` (§7) and `references/commerce-craft-and-psychology.md` (§38.9, §38.11). Every row below is a binding mobile QA gate verified at `375×812` and on real touch devices.

### 2.1 P0 — Blocking Defects (Zero Tolerance)

| Symptom | Root Cause | Mandatory Fix |
|---|---|---|
| **Sideways horizontal scroll at `375px`** | `width: 100vw` combined with padding/scrollbar, fixed pixel widths (`>375px`), unbroken long URLs/emails/tokens, or flex children lacking `min-width: 0`. | Use `width: 100%`, `box-sizing: border-box`, `img, svg, video { max-width: 100%; }`, `min-width: 0` on flex/grid children, and `overflow-wrap: anywhere` / `word-break: break-word` on long strings. Debug with a temporary `* { outline: 1px solid red; }` pass to find the true offender. **Never** paper over overflow with `overflow-x: hidden` on `html`/`body` (and never put `overflow-x: hidden` on an ancestor of `position: sticky` — use `overflow-x: clip` strictly as a last-resort guard after fixing the source). |
| **Hero CTA cut off on mobile load** | `100vh` equals `100lvh` (browser chrome hidden per MDN CSS Values Level 4), pushing bottom CTAs underneath the initial address/navigation bar. | Use `min-height: 100svh` (with `min-height: 100vh` fallback line) for **heroes and document sections** — per MDN, `svh` fits with browser chrome visible and **never resizes mid-scroll**. Reserve `height: 100dvh` strictly for **fixed full-screen app shells, drawers, and modals** that must track toolbar collapse live (accepting its mid-scroll reflow tradeoff). |
| **Primary action unreachable or requires two taps** | Action revealed only on `:hover` or triggers iOS sticky-hover two-tap behavior. | Gate all hover effects strictly behind `@media (hover: hover) and (pointer: fine)` (§36). Hover may reveal secondary extras or polish, **never** the primary action or essential info. |
| **iOS Safari zooms page when tapping an input (and won't zoom back)** | Form control `font-size < 16px` (`1rem`) triggers iOS auto-zoom. | Set all mobile `<input>`, `<select>`, and `<textarea>` controls to **`font-size: max(16px, 1rem)`** and pair with accurate `inputmode` (`email`, `tel`, `numeric`, `decimal`, `search`, `url`) + `autocomplete`. **`user-scalable=no` and `maximum-scale=1` are strictly banned** (WCAG accessibility violation). |
| **Scrolling inside a modal/sheet drags the page behind it** | Touch scroll chaining propagates past the modal's scroll boundaries to `body`. | Set **`overscroll-behavior: contain`** on the modal/drawer/sheet scrolling container (verified per MDN CSS Overscroll Behavior) as a complement to background scroll-lock. |
| **Fixed bottom bar or notch covers buttons/content** | Missing safe-area insets or missing `viewport-fit=cover`. | Include `viewport-fit=cover` in `<meta name="viewport">`; pad fixed bottom bars with `padding-bottom: calc(var(--bar-pad, 8px) + env(safe-area-inset-bottom, 0px))` and pad main page bottom clearance by the bar height + safe area. |
| **Data tables or code blocks break `375px` layout** | Wide multi-column `<table>` or unwrapped `<pre><code>` forces page overflow. | Transform data tables into stacked **responsive cards under `640px`** (matching `ux-design-rules.md §10`), and contain `<pre>`/`<code>` inside its own horizontal scroll region (`overflow-x: auto; max-width: 100%; -webkit-overflow-scrolling: touch;`). |

### 2.2 P1 — High-Friction UX Defects

| Symptom | Root Cause | Mandatory Fix |
|---|---|---|
| **Frequent mis-taps on compact icons/links** | Visual icon size (`16–24px`) used directly as the clickable box with tight spacing. | Separate visual icon size (`20–24px`) from interactive hit area (`>= 44×44px` floor per §32/§36; expand to `>= 48×48px` with `>= 8px` spacing inside **`@media (pointer: coarse)`** so desktop stays dense without bloating visual layout). Use pseudo-element hit expansion (`::after { content: ""; position: absolute; inset: -10px; }`) where needed. |
| **Primary CTA trapped at top of screen out of thumb reach** | Desktop top-right header CTA copied verbatim onto mobile. | Move primary mobile actions and navigation into the **bottom thumb zone** (`BottomTabBar`, `FloatingPillNav`, sticky bottom CTA bar) and verify with a **one-thumb reach check** (`bottom` half of a `375×812` viewport). |
| **Stacked sticky bars eat half the mobile viewport & obscure anchor jumps** | Multiple sticky headers, promo strips, and filter bars stack simultaneously; anchor links lack scroll offset. | Enforce a **single slim sticky bar budget** (`<= 56px` top bar, `StickyShrinkHeader` / `SmartHeader` hiding on scroll-down and returning `< 300ms` on scroll-up). Apply **`scroll-margin-top: calc(var(--header-h, 56px) + 16px)`** (MDN-verified; deduplicated with `ux-design-rules.md §7.6`) on every anchored heading/section (or `scroll-padding-top` on `html`). |
| **Full-screen popup blocks landing content on arrival** | Newsletter/cookie/promo modal fires immediately before the user sees page content. | **Full-screen popups on landing are banned before content.** Present consent/notices as compact non-blocking bars or user-triggered sheets. |
| **KPI / stat numbers wrap awkwardly mid-value** | Fluid stat cards shrink below numeric string width without `nowrap` or fluid type caps. | Apply `white-space: nowrap`, `font-variant-numeric: tabular-nums`, and a capped `clamp()` font size (`clamp(1.125rem, 4.5vw, 2rem)`) so metric values never split across lines. |
| **Text refuses to scale with user OS/browser font preferences** | Root `html` font-size driven by `vw` units or fixed `px` overriding user `rem` base. | Size typography with **`rem` and `clamp(minRem, fluid, maxRem)`** with readable floors (`>= 0.875rem` body, `>= 0.6875rem` tab labels) and `-webkit-text-size-adjust: 100%`. **Root `vw` font-size is banned.** |
| **Mobile bugs missed in desktop DevTools preview** | Desktop DevTools lacks dynamic collapsing address bars, real iOS virtual keyboards, and touch momentum. | Always include `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` and **verify on real iOS/Android devices** (or flagged honestly if only headless emulation was available). |

### 2.3 P2 — Doc-Verified Platform Engineering Gaps

These eight gaps are verified directly against current MDN, Web.dev, WebKit/Chromium, and WCAG documentation:

| Gap | Verified Platform Behavior | Mandatory Fix |
|---|---|---|
| **1. Virtual keyboard covering fixed inputs / bars** | Neither `100dvh` nor `100svh` resizes for on-screen keyboards by default. `interactive-widget=resizes-content` in `<meta name="viewport">` works on Chrome/Firefox/Samsung Android (`108+`/`133+`), **not reliably on iOS Safari** (stays `resizes-visual`). | Add `interactive-widget=resizes-content` as progressive enhancement **plus** a `window.visualViewport` `resize`/`scroll` listener computing `Math.max(0, window.innerHeight - vv.height - vv.offsetTop)` into `--keyboard-inset` (evaluates to `0px` when Android already resized layout, preventing double offset on iOS/Android). |
| **2. Tap highlight flash & legacy tap delay** | Mobile browsers paint a gray/blue tap highlight box and historically waited for double-tap zoom gestures. | Apply `touch-action: manipulation` on interactive controls to eliminate double-tap delay. When setting `-webkit-tap-highlight-color: transparent`, you **MUST** provide a visible `:active` press state (`scale(0.97)` or surface tint) so every tap remains unmistakably responsive. |
| **3. Cheap-Android performance budgets** | Mid/low-end mobile CPUs throttle long main-thread tasks and large JS parse times (aligned with §38.9 & §40.0.1 cheap-device FPS gate). | Target Web.dev mobile budgets: **`<= 170 KB` compressed entry JS**, **`LCP <= 2.5s`**, **`INP <= 200ms`**, **`CLS <= 0.1`** (`<= 0.05` craft target); defer non-critical bundles, animate compositor-only `transform`/`opacity`, and test on throttled CPU/mobile class. |
| **4. Image dimensions, `srcset` & CLS** | Missing dimensions cause reflow; desktop 4K images waste mobile bandwidth (cross-referenced with `ux-design-rules.md §7.4`, §37, §38.9). | Set explicit `width`/`height` or `aspect-ratio` on every `<img>`; serve responsive `<picture>` / `srcset` + `sizes` (`AVIF`/`WebP`); hero uses `fetchpriority="high"` (never lazy); below-fold uses `loading="lazy"`. |
| **5. Web font loading & FOUT/CLS** | Late web-font swaps reflow lines and inflate CLS on slow mobile networks. | Self-host subsetted `WOFF2` (`<= 2` families), preload the critical weight, set `font-synthesis: none`, and use **`font-display: optional`** (zero font-swap CLS) or **`font-display: swap`** paired with metric overrides (`size-adjust`, `ascent-override`, `descent-override`). |
| **6. Outdoor / bright-sunlight contrast** | Glare washes out borderline contrast ratios and hair-thin strokes on phones outdoors. | Meet WCAG AA floor (`>= 4.5:1` text, `>= 3:1` UI/large) and target **`>= 7:1` contrast** on primary mobile buttons, active tab labels, and form inputs; ban sub-`300` weights and faint muted greys on essential actions. |
| **7. Mobile autoplay video policy** | iOS Safari and Android Chrome block unmuted autoplay and force fullscreen playback without `playsinline`. | Ambient/hero `<video>` MUST declare `autoplay muted loop playsinline`, an explicit `poster` + `aspect-ratio`, `preload="metadata"` (or `"none"` below fold), and pause to static poster under `prefers-reduced-motion: reduce` or `navigator.connection?.saveData`. |
| **8. Modal-open scrollbar jump compensation** | Locking `body` overflow removes the classic desktop/Windows scrollbar (`~15–17px`), shifting fixed headers and centered layouts sideways. | Apply **`scrollbar-gutter: stable`** on `html` (verified per MDN) — or measure `window.innerWidth - document.documentElement.clientWidth` into `--scrollbar-w` padding compensation during scroll-lock — alongside `overscroll-behavior: contain`. |
