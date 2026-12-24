import { useEffect, useMemo, useRef, useState } from "react";
import type { CursorCategory, CursorEffectRuntime, CursorEngineState } from "./cursorTypes";
import { CURSOR_EFFECTS } from "./effects";

const CATEGORIES: Array<{ id: "all" | CursorCategory; label: string }> = [
  { id: "all", label: "All (38)" },
  { id: "trail", label: "Trail" },
  { id: "focus", label: "Direction & Focus" },
  { id: "hover", label: "Hover & Attraction" },
  { id: "feedback", label: "Feedback" },
  { id: "spatial", label: "Spatial & Physics" },
];

export function CursorSpecimen() {
  const [category, setCategory] = useState<"all" | CursorCategory>("all");
  const [activeId, setActiveId] = useState<string>(CURSOR_EFFECTS[0]!.id);
  const [finePointer, setFinePointer] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const telemetryRef = useRef<HTMLSpanElement>(null);
  const activeRuntimeRef = useRef<CursorEffectRuntime | null>(null);
  if (activeRuntimeRef.current === null) {
    activeRuntimeRef.current = CURSOR_EFFECTS[0]!.createRuntime();
  }

  const filtered = useMemo(
    () =>
      category === "all"
        ? CURSOR_EFFECTS
        : CURSOR_EFFECTS.filter((fx) => fx.category === category),
    [category]
  );

  const activeSpec =
    CURSOR_EFFECTS.find((fx) => fx.id === activeId) ?? CURSOR_EFFECTS[0]!;

  // Swap active effect cleanly without attaching extra listeners
  useEffect(() => {
    activeRuntimeRef.current?.reset();
    activeRuntimeRef.current = activeSpec.createRuntime();
  }, [activeSpec]);

  // ONE shared pointer tracking system + ONE rAF loop (sleeps when hidden, touch, or reduced motion)
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const pointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const state: CursorEngineState = {
      x: 0,
      y: 0,
      sx: 0,
      sy: 0,
      prevX: 0,
      prevY: 0,
      vx: 0,
      vy: 0,
      speed: 0,
      angle: 0,
      pressed: false,
      holdMs: 0,
      downX: 0,
      downY: 0,
      inside: false,
      width: stage.clientWidth,
      height: stage.clientHeight,
      time: 0,
      trail: [],
      hoverTarget: null,
      hoverKind: null,
      accentColor: "#FF4B16",
      inkColor: "#0C0A09",
    };

    let rafId = 0;
    let lastTime = performance.now();
    let frameCount = 0;

    const isRunnable = () =>
      !document.hidden && pointerMq.matches && !motionMq.matches;

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      ctx.clearRect(0, 0, state.width, state.height);
    };

    const tick = (now: number) => {
      if (!isRunnable()) {
        stopLoop();
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      state.time += dt;
      const dx = state.x - state.prevX;
      const dy = state.y - state.prevY;
      state.vx = dx / dt;
      state.vy = dy / dt;
      state.speed = Math.hypot(state.vx, state.vy);
      if (state.speed > 18) state.angle = Math.atan2(state.vy, state.vx);

      // Frame-rate-independent damping
      const follow = 1 - Math.exp(-13 * dt);
      state.sx += (state.x - state.sx) * follow;
      state.sy += (state.y - state.sy) * follow;

      if (state.pressed) state.holdMs += dt * 1000;

      if (state.inside) {
        state.trail.push({ x: state.x, y: state.y, t: state.time, speed: state.speed });
        if (state.trail.length > 22) state.trail.shift();
      } else if (state.trail.length > 0) {
        state.trail.shift();
      }

      ctx.clearRect(0, 0, state.width, state.height);
      activeRuntimeRef.current?.render(ctx, state, dt);

      state.prevX = state.x;
      state.prevY = state.y;

      // Only update telemetry once pointer has entered the stage
      if (state.inside && ++frameCount % 6 === 0 && telemetryRef.current) {
        telemetryRef.current.textContent = `${Math.round(state.x)}, ${Math.round(
          state.y
        )} px · ${Math.round(state.speed)} px/s`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!isRunnable() || rafId !== 0) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const syncCaps = () => {
      setFinePointer(pointerMq.matches);
      setReducedMotion(motionMq.matches);
      if (isRunnable()) {
        startLoop();
      } else {
        state.trail = [];
        state.pressed = false;
        activeRuntimeRef.current?.reset();
        stopLoop();
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.width = stage.clientWidth;
      state.height = stage.clientHeight;
      canvas.width = Math.max(1, Math.floor(state.width * dpr));
      canvas.height = Math.max(1, Math.floor(state.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    syncCaps();

    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const readTarget = (target: EventTarget | null) => {
      const el = (target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor-target]");
      if (!el) {
        state.hoverTarget = null;
        state.hoverKind = null;
        return;
      }
      const sRect = stage.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      state.hoverTarget = {
        left: eRect.left - sRect.left,
        top: eRect.top - sRect.top,
        width: eRect.width,
        height: eRect.height,
        label: el.dataset.cursorLabel,
      };
      const kind = el.dataset.cursorTarget;
      state.hoverKind =
        kind === "button" || kind === "media" || kind === "text" ? kind : null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      const nx = e.clientX - r.left;
      const ny = e.clientY - r.top;
      if (!state.inside) {
        state.sx = nx;
        state.sy = ny;
        state.prevX = nx;
        state.prevY = ny;
      }
      state.x = nx;
      state.y = ny;
      state.inside = true;
      readTarget(e.target);
    };

    const onLeave = () => {
      state.inside = false;
      state.pressed = false;
      state.hoverTarget = null;
      state.hoverKind = null;
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      state.pressed = true;
      state.holdMs = 0;
      state.downX = state.x;
      state.downY = state.y;
      activeRuntimeRef.current?.onPointerDown?.(state);
    };

    const onUpOrCancel = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      state.pressed = false;
      activeRuntimeRef.current?.onPointerUp?.(state);
    };

    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave, { passive: true });
    stage.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUpOrCancel, { passive: true });
    window.addEventListener("pointercancel", onUpOrCancel, { passive: true });
    pointerMq.addEventListener("change", syncCaps);
    motionMq.addEventListener("change", syncCaps);
    document.addEventListener("visibilitychange", syncCaps);

    return () => {
      stopLoop();
      ro.disconnect();
      pointerMq.removeEventListener("change", syncCaps);
      motionMq.removeEventListener("change", syncCaps);
      document.removeEventListener("visibilitychange", syncCaps);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUpOrCancel);
      window.removeEventListener("pointercancel", onUpOrCancel);
      activeRuntimeRef.current?.reset();
    };
  }, []);

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-6 py-12">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] opacity-65">
            Cursor Effect Specimen — One Pointer. 36 Effects. (38 Named Effects Preserved)
          </p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight md:text-5xl">
            36 Ways to Move a Cursor
          </h2>
        </div>
        <span
          ref={telemetryRef}
          className="font-mono text-xs tabular-nums opacity-70"
        >
          Move pointer inside stage
        </span>
      </header>

      {/* Interactive stage: flex min-h ensures targets sit cleanly at bottom */}
      <div
        ref={stageRef}
        className="relative flex min-h-[340px] w-full flex-col justify-between gap-12 overflow-hidden rounded-2xl border border-current/15 bg-[#F5F5F4] p-8 text-[#0C0A09]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        />

        <div className="relative z-10">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#FF4B16]">
            {String(activeSpec.number).padStart(2, "0")} · {activeSpec.category} ·
            Recommended: {activeSpec.renderer} (unified canvas preview)
          </p>
          <h3 className="mt-1 text-2xl font-semibold">{activeSpec.name}</h3>
          <p className="mt-1 max-w-md text-sm opacity-75">{activeSpec.summary}</p>
          {(!finePointer || reducedMotion) && (
            <p className="mt-3 text-xs font-medium opacity-75">
              Custom cursor visuals are paused automatically for{" "}
              {reducedMotion ? "reduced motion" : "touch input"}.
            </p>
          )}
        </div>

        {/* Sample targets so hover/snap/magnetic/view-label/text-select all demonstrate live */}
        <div className="relative z-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            data-cursor-target="button"
            data-cursor-label="CLICK"
            className="rounded-full border border-[#0C0A09]/25 bg-white px-5 py-2.5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Sample target button
          </button>
          <div
            data-cursor-target="media"
            data-cursor-label="VIEW"
            className="rounded-xl border border-[#0C0A09]/15 bg-[#E8E6E1] px-5 py-3 text-xs uppercase tracking-[0.1em]"
          >
            Media plate target
          </div>
          <p data-cursor-target="text" className="max-w-xs text-sm opacity-75">
            Selectable editorial prose remains natively selectable at all times.
          </p>
        </div>
      </div>

      {/* Category filters */}
      <div role="group" aria-label="Filter cursor effects" className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={category === cat.id}
            onClick={() => setCategory(cat.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
              category === cat.id
                ? "bg-[#0C0A09] text-[#F5F5F4]"
                : "border border-current/20 opacity-75 hover:opacity-100"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Effect selector grid */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filtered.map((fx) => {
          const active = fx.id === activeId;
          return (
            <button
              key={fx.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveId(fx.id)}
              className={`rounded-xl border px-3 py-2.5 text-left text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                active
                  ? "border-[#FF4B16] bg-[#FF4B16]/10 font-semibold"
                  : "border-current/15 opacity-80 hover:opacity-100"
              }`}
            >
              <span className="font-mono opacity-55">
                {String(fx.number).padStart(2, "0")}
              </span>{" "}
              {fx.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
