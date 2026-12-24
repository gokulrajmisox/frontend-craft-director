# Reference Module: `interaction-patterns`

**Canonical skill:** [`skill.md`](../skill.md) (Sections 4, 17, 25)
**Companions:** [`references/motion-engineering.md`](./motion-engineering.md) · [`examples/interaction-patterns/`](../examples/interaction-patterns/) · [`examples/animated-undo/`](../examples/animated-undo/) · [`examples/drag-and-drop/`](../examples/drag-and-drop/)

This module extends [`skill.md` Section 17](../skill.md#17-interaction-pattern-library) (the 20 reusable product-control contracts) with **13 motion-engineered interaction patterns** complete with state management, keyboard/touch parity, reduced-motion fallbacks, performance notes, and working React/TypeScript implementations.

> **Restraint rule:** Do **not** turn every section into expanding cards, magnetic buttons, or spotlights. Only introduce buttons and interactions that serve real product functionality.

---

## Mandatory Interaction Quality Rules

- Immediate visual feedback (local response `< 100ms`).
- Natural spring and easing physics (shared tokens from [`motion-engineering.md`](./motion-engineering.md)).
- Interruptible and reversible transitions—never lock up UI controls mid-animation.
- Preserve state cleanly during rapid repeated interaction.
- Respect pointer, touch, keyboard, and screen-reader users equally.
- Use motion to explain **state changes**, never to decorate empty space.
- Use origin-based transformations when elements expand from triggers.
- Prefer GPU-composited `transform` and `opacity` over expensive layout animations.

---

## 01. Button Press

- **Use case:** Primary form submissions, confirm actions, toolbar commands, and any real semantic `<button>` requiring crisp tactile confirmation.
- **Trigger:** Pointer down/up, touch tap, keyboard `Space` / `Enter`.
- **Animation sequence:** Instant subtle scale compression (`1 → 0.965`) on press; damped spring release (`0.965 → 1`) on release, with optional subtle inner edge highlight shift.
- **Timing & easing:** Press down `80ms` `cubic-bezier(0.2, 0, 0, 1)`; release spring `stiffness: 460, damping: 34, mass: 0.8`.
- **State management:** Native `:active` / `data-pressed` state decoupled from async `disabled`/`loading` state; prevent duplicate submits via `aria-busy` + guard flag without visual jump.
- **Keyboard interaction:** Visible focus ring (`focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3`); `Space`/`Enter` trigger identical press feedback via React state.
- **Touch behaviour:** `touch-action: manipulation` (eliminates 300ms tap delay); minimum `44×44px` hit target.
- **Reduced-motion alternative:** Disable scale compression; shift background luminance/border contrast instantaneously.
- **Performance considerations:** Pure `transform: scale()` on GPU compositor; zero box-shadow spread or layout animation.

```tsx
import { type ButtonHTMLAttributes, useState } from "react";

export function TactileButton({
  children,
  className = "",
  onClick,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const [pressed, setPressed] = useState(false);

  return (
    <button
      type="button"
      data-pressed={pressed}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") setPressed(true);
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") setPressed(false);
      }}
      onClick={onClick}
      className={`touch-manipulation whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] motion-safe:data-[pressed=true]:scale-[0.965] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
```

---

## 02. Tab Indicator

- **Use case:** Switching between mutually exclusive views (Overview / Specs / Notes), filter modes, or workspace panes.
- **Trigger:** Click, tap, `ArrowLeft`/`ArrowRight`, `Home`/`End`.
- **Animation sequence:** Active pill/underline indicator slides continuously from the previous tab rect to the newly selected tab rect using shared `layoutId` (or CSS `transform: translateX() scaleX()`), while panel content crossfades quickly.
- **Timing & easing:** Indicator spring `stiffness: 460, damping: 34`; content opacity `180ms` `cubic-bezier(0.22, 1, 0.36, 1)`.
- **State management:** Controlled or uncontrolled `activeId` driving immediate panel swap—indicator motion never blocks reading the active panel.
- **Keyboard interaction:** Full ARIA `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, `role="tabpanel"`, roving `tabIndex`, `ArrowLeft`/`ArrowRight`/`Home`/`End` focus movement.
- **Touch behaviour:** Horizontally scrollable `overflow-x: auto` strip with `snap-x` on narrow screens so tabs never wrap awkwardly or overflow page width.
- **Reduced-motion alternative:** Instant indicator jump (`duration: 0`) and instant panel swap.
- **Performance considerations:** Transform-only slide via `layoutId` or `getBoundingClientRect` transform inside `ResizeObserver`.

```tsx
import { useRef } from "react";
import { motion } from "framer-motion";

export interface TabOption {
  id: string;
  label: string;
}

export function TabIndicator({
  tabs,
  activeId,
  onChange,
  layoutGroupId = "tab-indicator",
}: {
  tabs: TabOption[];
  activeId: string;
  onChange: (id: string) => void;
  layoutGroupId?: string;
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    const target = tabs[next];
    if (target) {
      onChange(target.id);
      refs.current[next]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      className="relative inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-current/15 p-1"
    >
      {tabs.map((tab, i) => {
        const selected = tab.id === activeId;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className="relative z-10 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {selected && (
              <motion.span
                layoutId={layoutGroupId}
                transition={{ type: "spring", stiffness: 460, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-full bg-current opacity-10"
              />
            )}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
```

---

## 03. Number Counter

- **Use case:** Live real metrics, cart subtotals, selected item counts, progress percentages, or interactive calculator outputs. (Never fabricate fake vanity stats!)
- **Trigger:** Value prop update or first viewport intersection (once).
- **Animation sequence:** Smoothly interpolates from previous displayed value to target value (never restarts from `0` on incremental updates like `12 → 13`) using `requestAnimationFrame` with cubic ease-out.
- **Timing & easing:** `320–550ms` `1 - (1 - t)³`; rapid updates retarget smoothly from the live interpolated value.
- **State management:** Store current animated float in a ref (`currentRef`), cancel prior rAF on prop change, write formatted string directly to text node or throttled state.
- **Keyboard interaction:** Non-interactive output; pair with an `aria-label={finalFormatted}` so screen readers announce the exact target number once rather than intermediate counting frames.
- **Touch behaviour:** Identical visual smoothness; never blocks gestures.
- **Reduced-motion alternative:** Render target value instantaneously with zero counting frames.
- **Performance considerations:** Always apply `font-variant-numeric: tabular-nums` so digit widths stay locked and neighboring text never jitters horizontally; update via `el.textContent` to avoid 60 React re-renders per second.

```tsx
import { useEffect, useRef } from "react";

export function NumberCounter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  durationMs = 420,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const currentRef = useRef(value);
  const format = (n: number) => `${prefix}${n.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || currentRef.current === value) {
      currentRef.current = value;
      el.textContent = format(value);
      return;
    }

    const startValue = currentRef.current;
    const delta = value - startValue;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = startValue + delta * eased;
      currentRef.current = next;
      el.textContent = format(next);
      if (t < 1) rafId = requestAnimationFrame(tick);
      else currentRef.current = value;
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  });

  return (
    <span aria-label={format(value)} className="tabular-nums">
      <span ref={spanRef} aria-hidden="true">
        {format(value)}
      </span>
    </span>
  );
}
```

---

## 04. Expanding Cards

- **Use case:** Progressive disclosure for genuinely dense items (case study summary → deep details, release note item → full changelog) where users compare summaries before inspecting one. Never turn every section into cards!
- **Trigger:** Click, tap, `Enter`/`Space` on header button; `Escape` collapses.
- **Animation sequence:** Outer card container expands via `grid-template-rows: 0fr → 1fr` (or Framer Motion `layout` spring), while detail content fades up softly (`opacity: 0 → 1, y: 8 → 0`).
- **Timing & easing:** `280ms` `cubic-bezier(0.22, 1, 0.36, 1)` or spring `stiffness: 320, damping: 30`.
- **State management:** Controlled `expandedId` (single-open accordion or multi-open set).
- **Keyboard interaction:** Native `<button aria-expanded={open} aria-controls={panelId}>`; `Escape` collapses while keeping focus on the toggle button.
- **Touch behaviour:** Generous header tap zone (`>= 48px` height), no hover-only expansion.
- **Reduced-motion alternative:** Instant height toggle (`duration: 0`) with crisp border/state cue.
- **Performance considerations:** `grid-template-rows` avoids JS `scrollHeight` measurement hacks and animates smoothly on modern browsers; for heavy sibling cards, prefer Framer Motion `layout="position"` on titles.

```tsx
import { useId, useState } from "react";

export function ExpandingCard({
  title,
  meta,
  summary,
  details,
}: {
  title: string;
  meta: string;
  summary: string;
  details: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className="border-t border-current/15 py-5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) setOpen(false);
        }}
        className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.1em] opacity-60">{meta}</p>
          <h3 className="mt-1 text-xl font-medium">{title}</h3>
          <p className="mt-1 text-sm opacity-75">{summary}</p>
        </div>
        <span aria-hidden="true" className="mt-1 text-lg leading-none">
          {open ? "−" : "+"}
        </span>
      </button>

      <div
        id={panelId}
        inert={!open ? true : undefined}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-[64ch] pt-4 text-sm leading-relaxed opacity-85">
            {details}
          </p>
        </div>
      </div>
    </article>
  );
}
```

---

## 05. Magnetic Buttons

- **Use case:** Sparingly (1 primary control per hero/scene or key studio action) on desktop fine-pointer interfaces to convey tactile gravity—never apply to dense toolbars or tables.
- **Trigger:** Pointer move within element bounds + small halo margin.
- **Animation sequence:** Button shifts toward pointer clamped to `±10px` (inner label shifts slightly further `±3px` for micro-parallax) and springs smoothly back to `(0, 0)` on pointer leave.
- **Timing & easing:** Spring `stiffness: 240, damping: 20, mass: 0.5`.
- **State management:** Motion values (`useMotionValue` + `useSpring`)—zero React state re-renders per mouse pixel!
- **Keyboard interaction:** Native `<button>` focus ring and activation unchanged; stays centered during keyboard navigation.
- **Touch behaviour:** Automatically disabled on `(pointer: coarse)` / `(hover: none)` devices.
- **Reduced-motion alternative:** Renders as a crisp stationary button.
- **Performance considerations:** Transform-only via motion values; never moves layout bounding box outside parent hit area.

```tsx
import { type ReactNode, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function MagneticButton({
  children,
  strength = 0.28,
  maxOffset = 10,
  onClick,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  maxOffset?: number;
  onClick?: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 240, damping: 20, mass: 0.5 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(Math.max(-maxOffset, Math.min(maxOffset, dx)));
    y.set(Math.max(-maxOffset, Math.min(maxOffset, dy)));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onClick={onClick}
      style={reduced ? undefined : { x: springX, y: springY }}
      className={`touch-manipulation whitespace-nowrap rounded-full px-6 py-3 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 ${className}`}
    >
      {children}
    </motion.button>
  );
}
```

---

## 06. Mouse Spotlight

- **Use case:** Subtle material surface sheen across dark editorial panels, technical schematics, or feature grids—never blinding neon flashlights!
- **Trigger:** Pointer move over surface (`pointerType === "mouse"`).
- **Animation sequence:** Soft radial light follows cursor inside the panel by updating two CSS custom properties (`--spot-x`, `--spot-y`) and fades opacity `0 → 1` on hover, `1 → 0` on leave.
- **Timing & easing:** Opacity fade `240ms` `cubic-bezier(0.22, 1, 0.36, 1)`; zero lag on coordinate update (or subtle CSS interpolation).
- **State management:** Pure DOM CSS variables set directly on the surface ref—zero React re-renders.
- **Keyboard interaction:** Surface remains fully legible without pointer hover; focusable inner controls expose clear focus rings.
- **Touch behaviour:** Automatically hidden on touch devices (`@media (hover: hover)`).
- **Reduced-motion alternative:** Renders cleanly as an unlit resting surface (static subtle edge highlight).
- **Performance considerations:** `pointer-events: none` absolute overlay; never triggers layout recalculation.

```tsx
import { type ReactNode, useRef } from "react";

export function MouseSpotlight({
  children,
  spotlightColor = "rgba(255, 255, 255, 0.08)",
  radius = 280,
  className = "",
}: {
  children: ReactNode;
  spotlightColor?: string;
  radius?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={`group relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:hidden"
        style={{
          background: `radial-gradient(${radius}px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 70%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
```

---

## 07. Icon Morphing

- **Use case:** Copy → Checkmark, Play → Pause, Menu → Close, Bookmark Outline → Solid, Mute → Unmute.
- **Trigger:** Binary state toggle (click, tap, keyboard `Enter`/`Space`).
- **Animation sequence:** Outgoing icon scales down (`1 → 0.65`), rotates slightly (`0° → -20°`), and fades out while incoming icon springs in (`0.65 → 1`, `20° → 0°`, `opacity: 0 → 1`)—prefer clean cross-scale morphing over brittle mismatched SVG path-point morphs!
- **Timing & easing:** `200ms` spring `stiffness: 420, damping: 28`.
- **State management:** Driven strictly by real semantic state (`copied`, `playing`, `open`).
- **Keyboard interaction:** Descriptive `aria-label` updates with state (e.g., `"Copy link"` → `"Link copied"`), plus `aria-pressed` when acting as a toggle.
- **Touch behaviour:** Comfortable hit target (`>= 44×44px`) around `18–20px` icon.
- **Reduced-motion alternative:** Instant icon swap with zero rotation/scale.
- **Performance considerations:** `AnimatePresence mode="popLayout"` on transform + opacity only.

```tsx
import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

export function IconMorph({
  stateKey,
  icon,
}: {
  stateKey: string;
  icon: ReactNode;
}) {
  return (
    <span className="relative inline-flex h-5 w-5 items-center justify-center">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={stateKey}
          initial={{ opacity: 0, scale: 0.65, rotate: -18 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.65, rotate: 18 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center justify-center"
        >
          {icon}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
```

---

## 08. Expanding Buttons

- **Use case:** Compact icon/label triggers that reveal an inline action label or confirmation state on hover/focus/active (e.g., `+` → `+ Add item`, Share icon → `Copy link`).
- **Trigger:** Hover, keyboard `:focus-visible`, or explicit toggle on touch.
- **Animation sequence:** Label container smoothly expands from `0fr → 1fr` via CSS Grid column reveal while label text fades in (`delay: 60ms`), anchored from its origin edge without shifting adjacent buttons violently.
- **Timing & easing:** `240ms` `cubic-bezier(0.22, 1, 0.36, 1)`.
- **State management:** Stateless CSS hover/focus reveal (never hides essential navigation labels on touch—always provide `aria-label` or keep compact text visible on touch!).
- **Keyboard interaction:** Expands reliably on `:focus-visible` so keyboard users discover the label identically to mouse users.
- **Touch behaviour:** Render permanently expanded or clearly labeled on `(pointer: coarse)` so touch users never guess mystery icons.
- **Reduced-motion alternative:** Instant width reveal / always visible text.
- **Performance considerations:** `grid-template-columns` transition + opacity; keep labels concise (1–2 words) so buttons stay on one line.

```tsx
import type { ReactNode } from "react";

export function ExpandingButton({
  icon,
  label,
  onClick,
  className = "",
}: {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`group inline-flex h-11 items-center rounded-full px-3.5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
    >
      <span aria-hidden="true" className="shrink-0">
        {icon}
      </span>
      <span className="grid grid-cols-[1fr] transition-[grid-template-columns] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:grid-cols-[0fr] md:group-hover:grid-cols-[1fr] md:group-focus-visible:grid-cols-[1fr]">
        <span className="overflow-hidden whitespace-nowrap pl-2 opacity-100 transition-opacity duration-150 md:pl-0 md:opacity-0 md:group-hover:pl-2 md:group-hover:opacity-100 md:group-focus-visible:pl-2 md:group-focus-visible:opacity-100">
          {label}
        </span>
      </span>
    </button>
  );
}
```

---

## 09. Slide Direction

- **Use case:** Multi-step wizards, carousels, pagination, or date/month switchers where directional travel communicates *forward* vs. *backward* spatial sequence.
- **Trigger:** Next/Previous button click, swipe, or arrow key.
- **Animation sequence:** Track `direction` (`1` forward, `-1` backward). Incoming slide enters from `+28px * direction` (`opacity: 0 → 1`); outgoing slide exits toward `-28px * direction` (`opacity: 1 → 0`).
- **Timing & easing:** `280ms` `cubic-bezier(0.22, 1, 0.36, 1)` with `AnimatePresence custom={direction} mode="wait"` (or `popLayout` for instant rapid skipping).
- **State management:** Store `[index, direction]` tuple atomically so rapid clicks always travel in the true latest direction.
- **Keyboard interaction:** `ArrowLeft` / `ArrowRight` when focus is inside the stepper region; disabled states at boundaries when non-wrapping.
- **Touch behaviour:** Horizontal swipe threshold (`>= 48px`) paired with explicit Next/Prev buttons (never swipe-only!).
- **Reduced-motion alternative:** Pure crossfade (`x: 0`) with zero horizontal slide.
- **Performance considerations:** `transform` + `opacity` inside `overflow-x: clip` wrapper.

```tsx
import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

const slideVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 28 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -28 }),
};

export function DirectionalSlide({
  stepKey,
  direction,
  children,
}: {
  stepKey: string | number;
  direction: 1 | -1;
  children: ReactNode;
}) {
  return (
    <div className="relative overflow-x-clip">
      <AnimatePresence mode="popLayout" custom={direction} initial={false}>
        <motion.div
          key={stepKey}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
```

---

## 10. Animated Sorting

- **Use case:** Reordering task lists, portfolio indexes, leaderboards, or product grids by name, date, priority, or status so users visually track *where* each item moved.
- **Trigger:** Sort select/segmented control change or column header click.
- **Animation sequence:** Purely sort the backing array by stable item `id`; Framer Motion `layout` computes FLIP transforms automatically so every row/tile glides to its new position simultaneously without remounting.
- **Timing & easing:** Spring `stiffness: 350, damping: 32`.
- **State management:** Derive sorted list via `useMemo` from canonical items + `{ key, order }`; **never** use array index as React `key`!
- **Keyboard interaction:** Semantic `<button>` / segmented control with `aria-sort` on table headers; announce new sort order via `aria-live="polite"`.
- **Touch behaviour:** Identical smooth reflow; keep sort controls comfortably spaced.
- **Reduced-motion alternative:** Instant reorder with clear active sort indicator and live announcement.
- **Performance considerations:** For lists `> 80` items, disable per-item `layout` animation to avoid 80+ simultaneous bounding-rect reads and use crisp opacity update instead.

```tsx
import { motion } from "framer-motion";

export interface SortableItem {
  id: string;
  title: string;
  priority: number;
}

export function AnimatedSortList({ items }: { items: SortableItem[] }) {
  return (
    <ul className="divide-y divide-current/12">
      {items.map((item) => (
        <motion.li
          key={item.id}
          layout
          transition={{ type: "spring", stiffness: 350, damping: 32 }}
          className="flex items-center justify-between py-3"
        >
          <span className="font-medium">{item.title}</span>
          <span className="tabular-nums text-xs opacity-65">P{item.priority}</span>
        </motion.li>
      ))}
    </ul>
  );
}
```

---

## 11. Drag and Drop

- **Use case:** Reordering curated playlists, kanban workflow priorities, design sequences, or pinned items.
- **Trigger:** Pointer drag on explicit grab handle (mouse or touch) OR keyboard reorder (`Space` to grab, `ArrowUp`/`ArrowDown` to move, `Space`/`Enter` to drop, `Escape` to cancel).
- **Animation sequence:** Picked item elevates subtly (`scale: 1.02`, surface-tinted shadow, `z-index: 20`); neighboring items glide aside smoothly via `layout` springs; dropping settles item cleanly into its slot.
- **Timing & easing:** Settle spring `stiffness: 380, damping: 30`.
- **State management:** Snapshot original order on grab so `Escape` cancels cleanly; commit new order immediately on drop; pair with Pattern 13 (`Animated Undo`) for recovery!
- **Keyboard interaction:** Mandatory keyboard parity (`aria-roledescription="sortable"`, `aria-live="assertive"` announcing grabbed / moved to position X of Y / dropped / cancelled).
- **Touch behaviour:** Use `touch-action: none` **on the small grab handle only** (never on the whole scrollable card!) so mobile page scrolling remains completely natural.
- **Reduced-motion alternative:** Instant slot swaps with clear high-contrast active drop border.
- **Performance considerations:** Transform-only drag via pointer delta; zero DOM cloning leaks.

See full working pointer + keyboard implementation in [`examples/drag-and-drop/`](../examples/drag-and-drop/).

---

## 12. Interruptible Animations

- **Use case:** Drawers, popovers, accordions, multi-step views, or stateful banners where users click faster than animations finish.
- **Trigger:** Rapid toggle / conflicting target command fired mid-transition.
- **Animation sequence:** Instead of finishing the old animation or restarting from zero, active spring/tween immediately redirects from its **live velocity and position** toward the new target.
- **Timing & easing:** Damped spring (`stiffness: 380, damping: 32`) or CSS `transition` (never uninterruptible `@keyframes` for stateful UI).
- **State management:** State changes occur synchronously; no `isAnimating` lock flags blocking buttons. Use a monotonic token ref for any delayed cleanup timers.
- **Keyboard interaction:** Focus always tracks the final committed state cleanly.
- **Touch behaviour:** Rapid taps register 100% of intents with zero dropped clicks.
- **Reduced-motion alternative:** Instant discrete state jump (still 100% interruptible).
- **Performance considerations:** Zero queued animation callbacks accumulating memory under spam clicks.

```tsx
import { useState } from "react";
import { motion } from "framer-motion";

export function InterruptibleDrawerToggle() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative overflow-x-clip">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="rounded-full border border-current/25 px-4 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {open ? "Close panel" : "Open panel"}
      </button>

      {/* Clicking rapidly reverses smoothly from current position + velocity — zero lockup */}
      <motion.div
        initial={false}
        animate={{
          opacity: open ? 1 : 0,
          x: open ? 0 : 32,
          pointerEvents: open ? "auto" : "none",
        }}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
        className="mt-3 max-w-sm rounded-2xl border border-current/15 p-4 text-sm"
      >
        Interruptible state panel — click repeatedly to verify mid-flight reversal.
      </motion.div>
    </div>
  );
}
```

---

## 13. Animated Undo

- **Use case:** Destructive or high-consequence client-side actions (delete task, clear list, reorder items, archive note) offering instant non-modal recovery.
- **Trigger:** Click Undo in toast/inline bar OR keyboard `Ctrl+Z` / `Cmd+Z` (Redo: `Ctrl+Shift+Z` / `Cmd+Shift+Z`).
- **Animation sequence:** Deleting collapses item smoothly via `AnimatePresence` exit while a calm Undo toast slides up with a real countdown bar; triggering Undo cancels the timer immediately, restores the item at its exact prior index with a gentle spring expansion + subtle highlight fade (`450ms`).
- **Timing & easing:** Toast entry `220ms` `cubic-bezier(0.16, 1, 0.3, 1)`; restored item spring `stiffness: 360, damping: 30`.
- **State management:** Maintain explicit `{ past, present, future }` history stack; never permanently discard data before the Undo window ends; clear timeout cleanly when undone or unmounted.
- **Keyboard interaction:** Global `Ctrl+Z` / `Cmd+Z` listener (skipping when focus is inside `<input>`/`<textarea>`/`contenteditable` so native text undo isn't hijacked!), `role="status" aria-live="polite"` announcing deletion and restoration.
- **Touch behaviour:** Clear tap-friendly `"Undo"` button inside toast above safe area (`bottom-[max(1rem,env(safe-area-inset-bottom))]`).
- **Reduced-motion alternative:** Instant list restoration and static toast appearance/removal (no sliding bar needed—numeric/text countdown or persistent button).
- **Performance considerations:** `scaleX` transform on countdown bar (`transform-origin: left`) rather than animating `width`.

See full working history stack + shortcut + toast implementation in [`examples/animated-undo/`](../examples/animated-undo/).
