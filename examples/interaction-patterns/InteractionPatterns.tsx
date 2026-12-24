import { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { DragAndDropBoard } from "../drag-and-drop/DragAndDropBoard";
import { AnimatedUndoList } from "../animated-undo/AnimatedUndo";

const TABS = [
  { id: "feedback", label: "Feedback" },
  { id: "layout", label: "Layout & Lists" },
  { id: "recovery", label: "Undo & Flow" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const SAMPLE_STEPS = [
  { key: "inspect", title: "01. Inspect repo", body: "Map tokens, routes, and real domain workflows." },
  { key: "compose", title: "02. Set type & palette", body: "Pick pairing, scale, and contrast-verified hues." },
  { key: "verify", title: "03. Verify motion", body: "Check interruptibility, keyboard, touch, and reduced motion." },
] as const;

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 24 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -24 }),
};

function TabularCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const currentRef = useRef(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      currentRef.current = value;
      el.textContent = String(value);
      return;
    }
    const start = currentRef.current;
    const diff = value - start;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 360);
      const next = start + diff * (1 - Math.pow(1 - p, 3));
      currentRef.current = next;
      el.textContent = String(Math.round(next));
      if (p < 1) raf = requestAnimationFrame(tick);
      else currentRef.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span className="tabular-nums text-2xl font-medium">
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </span>
  );
}

export function InteractionPatternsWorkbench() {
  const [activeTab, setActiveTab] = useState<TabId>("feedback");
  const [count, setCount] = useState(12);
  const [copied, setCopied] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [[stepIndex, direction], setStepState] = useState<[number, 1 | -1]>([0, 1]);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const copyTimerRef = useRef<number | undefined>(undefined);
  const spotRef = useRef<HTMLDivElement>(null);
  const magRef = useRef<HTMLButtonElement>(null);
  const cardPanelId = useId();
  const notePanelId = useId();
  const tabBaseId = useId();
  const reduced = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 260, damping: 22, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 260, damping: 22, mass: 0.5 });

  useEffect(() => () => window.clearTimeout(copyTimerRef.current), []);

  const triggerCopy = () => {
    setCopied(true);
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const handleTabKeyDown = (index: number, e: React.KeyboardEvent) => {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    else return;
    e.preventDefault();
    const target = TABS[next];
    if (target) {
      setActiveTab(target.id);
      tabRefs.current[next]?.focus();
    }
  };

  const step = SAMPLE_STEPS[stepIndex] ?? SAMPLE_STEPS[0];

  return (
    <MotionConfig reducedMotion="user">
      <section className="mx-auto max-w-3xl space-y-10 px-6 py-12">
        {/* Pattern 02: Complete WAI-ARIA Tab Indicator */}
        <div
          role="tablist"
          aria-label="Interaction categories"
          className="inline-flex max-w-full flex-wrap gap-1 rounded-full border border-current/15 p-1"
        >
          {TABS.map((tab, i) => {
            const selected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                id={`${tabBaseId}-tab-${tab.id}`}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${tabBaseId}-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(i, e)}
                className="relative z-10 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {selected && (
                  <motion.span
                    layoutId="workbench-tab-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-current opacity-15"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "feedback" && (
          <div
            role="tabpanel"
            id={`${tabBaseId}-panel-feedback`}
            aria-labelledby={`${tabBaseId}-tab-feedback`}
            className="space-y-8"
          >
            {/* Pattern 01, 03, 05, 07, 08 */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setCount((c) => c + 1)}
                className="touch-manipulation rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-transform duration-150 motion-safe:active:scale-[0.965] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Increment counter
              </button>
              <TabularCounter value={count} />

              <motion.button
                ref={magRef}
                type="button"
                style={reduced ? undefined : { x: sx, y: sy }}
                onPointerMove={(e) => {
                  if (reduced || e.pointerType !== "mouse" || !magRef.current) return;
                  const r = magRef.current.getBoundingClientRect();
                  mx.set(Math.max(-9, Math.min(9, (e.clientX - (r.left + r.width / 2)) * 0.25)));
                  my.set(Math.max(-9, Math.min(9, (e.clientY - (r.top + r.height / 2)) * 0.25)));
                }}
                onPointerLeave={() => {
                  mx.set(0);
                  my.set(0);
                }}
                onClick={triggerCopy}
                className="relative inline-flex h-11 items-center gap-2 rounded-full border border-current/25 px-4 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span className="relative inline-flex h-4 w-4 items-center justify-center">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={copied ? "done" : "copy"}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.16 }}
                      aria-hidden="true"
                    >
                      {copied ? "✓" : "⧉"}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span>{copied ? "Copied" : "Copy token"}</span>
              </motion.button>
            </div>

            {/* Pattern 06: Mouse spotlight + Pattern 04: Expanding card */}
            <div
              ref={spotRef}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse" || !spotRef.current) return;
                const r = spotRef.current.getBoundingClientRect();
                spotRef.current.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
                spotRef.current.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
              }}
              className="group relative overflow-hidden rounded-2xl border border-current/15 p-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:hidden"
                style={{
                  background:
                    "radial-gradient(260px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(128,128,128,0.14), transparent 70%)",
                }}
              />
              <button
                type="button"
                aria-expanded={cardOpen}
                aria-controls={cardPanelId}
                onClick={() => setCardOpen((o) => !o)}
                className="relative z-10 flex w-full items-center justify-between text-left text-base font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <span>Progressive disclosure card (spotlight surface)</span>
                <span aria-hidden="true">{cardOpen ? "−" : "+"}</span>
              </button>
              <div
                id={cardPanelId}
                aria-hidden={!cardOpen}
                className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ${
                  cardOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pt-3 text-sm opacity-80">
                    Use expanding cards sparingly when users genuinely benefit from scanning summaries before opening details.
                  </p>
                </div>
              </div>
            </div>

            {/* Pattern 09: Slide direction (variant functions keep exit direction accurate) + Pattern 12 */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => setStepState([Math.max(0, stepIndex - 1), -1])}
                  className="rounded-full border border-current/20 px-3.5 py-1.5 text-xs font-medium disabled:opacity-35"
                >
                  Previous
                </button>
                <span className="tabular-nums text-xs opacity-65">
                  Step {stepIndex + 1} / {SAMPLE_STEPS.length}
                </span>
                <button
                  type="button"
                  disabled={stepIndex === SAMPLE_STEPS.length - 1}
                  onClick={() =>
                    setStepState([Math.min(SAMPLE_STEPS.length - 1, stepIndex + 1), 1])
                  }
                  className="rounded-full border border-current/20 px-3.5 py-1.5 text-xs font-medium disabled:opacity-35"
                >
                  Next
                </button>
              </div>
              <div className="relative overflow-x-clip rounded-xl border border-current/15 p-5">
                <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                  <motion.div
                    key={step.key}
                    custom={direction}
                    variants={SLIDE_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="text-sm font-semibold">{step.title}</h3>
                    <p className="mt-1 text-sm opacity-75">{step.body}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  aria-expanded={drawerOpen}
                  aria-controls={notePanelId}
                  onClick={() => setDrawerOpen((d) => !d)}
                  className="rounded-full border border-current/20 px-4 py-1.5 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {drawerOpen ? "Hide interruptible note" : "Toggle interruptible note"}
                </button>
                <motion.p
                  id={notePanelId}
                  aria-hidden={!drawerOpen}
                  initial={false}
                  animate={{ opacity: drawerOpen ? 1 : 0, x: drawerOpen ? 0 : 20 }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="mt-2 text-xs opacity-75"
                >
                  Retargets cleanly from live velocity when toggled repeatedly.
                </motion.p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "layout" && (
          <div
            role="tabpanel"
            id={`${tabBaseId}-panel-layout`}
            aria-labelledby={`${tabBaseId}-tab-layout`}
          >
            <DragAndDropBoard
              initialItems={[
                { id: "a", title: "Audit typography hierarchy", priority: 1 },
                { id: "b", title: "Verify contrast tokens", priority: 2 },
                { id: "c", title: "Recompose mobile hero crop", priority: 1 },
                { id: "d", title: "Test reduced-motion states", priority: 3 },
              ]}
            />
          </div>
        )}

        {activeTab === "recovery" && (
          <div
            role="tabpanel"
            id={`${tabBaseId}-panel-recovery`}
            aria-labelledby={`${tabBaseId}-tab-recovery`}
          >
            <AnimatedUndoList
              initialItems={[
                { id: "1", title: "Warm Editorial palette draft", meta: "Color tokens" },
                { id: "2", title: "Character overlap mask v2", meta: "Hero layer" },
                { id: "3", title: "Cursor specimen engine", meta: "38 effects" },
              ]}
            />
          </div>
        )}
      </section>
    </MotionConfig>
  );
}
