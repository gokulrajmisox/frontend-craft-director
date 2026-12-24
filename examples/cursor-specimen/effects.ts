import type {
  CursorEffectRuntime,
  CursorEffectSpec,
  CursorEngineState,
} from "./cursorTypes";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  rot: number;
  vRot: number;
  glyph?: string;
  color?: string;
}

function drawRing(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  lineWidth = 1.5,
  alpha = 1
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.arc(x, y, Math.max(0.5, r), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  alpha = 1
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, Math.max(0.5, r), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

const MAX_PARTICLES = 120;

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return `rgba(255, 75, 22, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return `rgba(255, 75, 22, ${alpha})`;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function makeParticleRuntime(
  spawn: (state: CursorEngineState, out: Particle[]) => void,
  draw: (ctx: CanvasRenderingContext2D, p: Particle, state: CursorEngineState) => void,
  onClickBurst?: (state: CursorEngineState, out: Particle[]) => void
): () => CursorEffectRuntime {
  return () => {
    let particles: Particle[] = [];
    let accDist = 0;

    return {
      reset() {
        particles = [];
        accDist = 0;
      },
      onPointerDown(state) {
        if (!onClickBurst) return;
        onClickBurst(state, particles);
        if (particles.length > MAX_PARTICLES) {
          particles = particles.slice(-MAX_PARTICLES);
        }
      },
      render(ctx, state, dt) {
        accDist += Math.hypot(state.x - state.prevX, state.y - state.prevY);
        if (state.inside && !onClickBurst && accDist > 10 && particles.length < MAX_PARTICLES) {
          spawn(state, particles);
          accDist = 0;
        }
        particles = particles.filter((p) => {
          p.life += dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rot += p.vRot * dt;
          if (p.life >= p.maxLife) return false;
          draw(ctx, p, state);
          return true;
        });
        if (state.inside) drawDot(ctx, state.x, state.y, 3.5, state.inkColor, 0.9);
      },
    };
  };
}

function createChainRuntime(nodeCount: number): () => CursorEffectRuntime {
  return () => {
    const nodes = Array.from({ length: nodeCount }, () => ({ x: 0, y: 0 }));
    let initialized = false;
    return {
      reset() {
        initialized = false;
      },
      render(ctx, state, dt) {
        if (!state.inside) return;
        if (!initialized) {
          nodes.forEach((n) => {
            n.x = state.x;
            n.y = state.y;
          });
          initialized = true;
        }
        const k = 1 - Math.exp(-22 * dt);
        nodes[0]!.x = state.x;
        nodes[0]!.y = state.y;
        for (let i = 1; i < nodes.length; i++) {
          const prev = nodes[i - 1]!;
          const cur = nodes[i]!;
          cur.x += (prev.x - cur.x) * k;
          cur.y += (prev.y - cur.y) * k;
        }
        ctx.save();
        ctx.strokeStyle = state.inkColor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        nodes.forEach((n, i) => (i === 0 ? ctx.moveTo(n.x, n.y) : ctx.lineTo(n.x, n.y)));
        ctx.stroke();
        ctx.restore();
        nodes.forEach((n, i) => {
          const r = 7 * (1 - i / (nodes.length + 1));
          drawDot(ctx, n.x, n.y, r, i === 0 ? state.accentColor : state.inkColor, 1 - i / (nodes.length + 2));
        });
      },
    };
  };
}

const WORDS = ["TYPE", "MOVE", "CRAFT", "FLOW", "FORM"];

export const CURSOR_EFFECTS: CursorEffectSpec[] = [
  // A. Trail Effects (1-15)
  {
    number: 1,
    id: "dot-trail",
    name: "Dot Trail",
    category: "trail",
    renderer: "canvas",
    summary: "Tapering dot sequence sampled from shared pointer ring buffer.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        state.trail.forEach((pt, i) => {
          const t = (i + 1) / state.trail.length;
          drawDot(ctx, pt.x, pt.y, 1.5 + t * 4.5, state.inkColor, t * 0.8);
        });
      },
    }),
  },
  {
    number: 2,
    id: "line-trail",
    name: "Line Trail",
    category: "trail",
    renderer: "canvas",
    summary: "Velocity-weighted continuous ribbon connecting recent pointer history.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (state.trail.length < 2) return;
        ctx.save();
        ctx.lineCap = "round";
        for (let i = 1; i < state.trail.length; i++) {
          const p0 = state.trail[i - 1]!;
          const p1 = state.trail[i]!;
          const t = i / state.trail.length;
          ctx.strokeStyle = state.inkColor;
          ctx.globalAlpha = t * 0.85;
          ctx.lineWidth = Math.max(1, (1 - Math.min(1, p1.speed / 1200)) * 5 * t + 1);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        ctx.restore();
      },
    }),
  },
  {
    number: 3,
    id: "ghost-copies",
    name: "Ghost Copies",
    category: "trail",
    renderer: "canvas",
    summary: "Translucent fading reticle stamps spaced along pointer travel.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        for (let i = 0; i < state.trail.length; i += 3) {
          const pt = state.trail[i]!;
          const t = (i + 1) / state.trail.length;
          drawRing(ctx, pt.x, pt.y, 10 + (1 - t) * 4, state.inkColor, 1.2, t * 0.55);
        }
      },
    }),
  },
  {
    number: 4,
    id: "lag-ring",
    name: "Lag Ring",
    category: "trail",
    renderer: "dom",
    summary: "Single damped outer ring trailing softly behind the pointer.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        drawRing(ctx, state.sx, state.sy, state.pressed ? 14 : 20, state.inkColor, 1.5, 0.9);
      },
    }),
  },
  {
    number: 5,
    id: "dot-and-ring",
    name: "Dot & Ring",
    category: "trail",
    renderer: "dom",
    summary: "Instant center precision dot paired with a calm trailing outer ring.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        drawRing(ctx, state.sx, state.sy, state.pressed ? 15 : 22, state.inkColor, 1.25, 0.75);
        drawDot(ctx, state.x, state.y, 3.2, state.accentColor, 1);
      },
    }),
  },
  {
    number: 6,
    id: "elastic-blob",
    name: "Elastic Blob",
    category: "trail",
    renderer: "dom",
    summary: "Soft disc stretching along travel velocity angle and springing back.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        const stretch = Math.min(0.65, state.speed / 1100);
        ctx.save();
        ctx.translate(state.sx, state.sy);
        ctx.rotate(state.angle);
        ctx.scale(1 + stretch, 1 - stretch * 0.42);
        ctx.fillStyle = state.accentColor;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      },
    }),
  },
  {
    number: 7,
    id: "gooey-follow",
    name: "Gooey Follow",
    category: "trail",
    renderer: "svg",
    summary: "Clustered organic metaball discs merging visually along pointer path.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        state.trail.slice(-8).forEach((pt, i, arr) => {
          const t = (i + 1) / arr.length;
          drawDot(ctx, pt.x, pt.y, 6 + t * 10, state.inkColor, 0.35 + t * 0.65);
        });
      },
    }),
  },
  {
    number: 8,
    id: "comet-tail",
    name: "Comet Tail",
    category: "trail",
    renderer: "canvas",
    summary: "High-speed tapered comet streak growing dynamically with velocity.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        const tailLen = Math.min(120, state.speed * 0.11 + 16);
        const tx = state.x - Math.cos(state.angle) * tailLen;
        const ty = state.y - Math.sin(state.angle) * tailLen;
        const grad = ctx.createLinearGradient(state.x, state.y, tx, ty);
        grad.addColorStop(0, state.accentColor);
        grad.addColorStop(1, hexToRgba(state.accentColor, 0));
        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 7;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(state.x, state.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        ctx.restore();
        drawDot(ctx, state.x, state.y, 4.5, state.accentColor, 1);
      },
    }),
  },
  {
    number: 9,
    id: "follow-chain",
    name: "Follow Chain",
    category: "trail",
    renderer: "canvas",
    summary: "Articulated 10-node spring chain pulling fluidly behind the cursor.",
    createRuntime: createChainRuntime(10),
  },
  {
    number: 10,
    id: "word-trail",
    name: "Word Trail",
    category: "trail",
    renderer: "canvas",
    summary: "Short editorial words stamped cleanly as the pointer glides.",
    createRuntime: () => {
      let wordIdx = 0;
      const inner = makeParticleRuntime(
        (state, out) => {
          out.push({
            x: state.x,
            y: state.y,
            vx: 0,
            vy: -14,
            life: 0,
            maxLife: 0.75,
            size: 12,
            rot: 0,
            vRot: 0,
            glyph: WORDS[wordIdx++ % WORDS.length],
          });
        },
        (ctx, p, state) => {
          const alpha = 1 - p.life / p.maxLife;
          ctx.save();
          ctx.globalAlpha = alpha * 0.85;
          ctx.fillStyle = state.inkColor;
          ctx.font = '600 11px "IBM Plex Mono", monospace';
          ctx.textAlign = "center";
          ctx.fillText(p.glyph ?? "", p.x, p.y);
          ctx.restore();
        }
      )();
      return {
        ...inner,
        reset() {
          wordIdx = 0;
          inner.reset();
        },
      };
    },
  },
  {
    number: 11,
    id: "sparkles",
    name: "Sparkles",
    category: "trail",
    renderer: "canvas",
    summary: "Sparse 4-point star flecks spawned only during active movement.",
    createRuntime: makeParticleRuntime(
      (state, out) => {
        for (let i = 0; i < 2; i++) {
          out.push({
            x: state.x + (Math.random() - 0.5) * 18,
            y: state.y + (Math.random() - 0.5) * 18,
            vx: (Math.random() - 0.5) * 40,
            vy: -25 - Math.random() * 35,
            life: 0,
            maxLife: 0.55,
            size: 4 + Math.random() * 4,
            rot: Math.random() * Math.PI,
            vRot: 2,
          });
        }
      },
      (ctx, p, state) => {
        const a = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = a;
        ctx.fillStyle = state.accentColor;
        const s = p.size * a;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.25, -s * 0.25);
        ctx.lineTo(s, 0);
        ctx.lineTo(s * 0.25, s * 0.25);
        ctx.lineTo(0, s);
        ctx.lineTo(-s * 0.25, s * 0.25);
        ctx.lineTo(-s, 0);
        ctx.lineTo(-s * 0.25, -s * 0.25);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    ),
  },
  {
    number: 12,
    id: "confetti",
    name: "Confetti",
    category: "trail",
    renderer: "canvas",
    summary: "Tumbling micro-rectangles drifting briefly on pointer movement.",
    createRuntime: (() => {
      const swatches = ["#FF4B16", "#211A14", "#97DAFF", "#7F7165"];
      return makeParticleRuntime(
        (state, out) => {
          out.push({
            x: state.x,
            y: state.y,
            vx: (Math.random() - 0.5) * 90 + state.vx * 0.15,
            vy: (Math.random() - 0.5) * 60 - 20,
            life: 0,
            maxLife: 0.7,
            size: 6,
            rot: Math.random() * Math.PI,
            vRot: (Math.random() - 0.5) * 10,
            color: swatches[Math.floor(Math.random() * swatches.length)],
          });
        },
        (ctx, p) => {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = 1 - p.life / p.maxLife;
          ctx.fillStyle = p.color ?? "#FF4B16";
          ctx.fillRect(-p.size * 0.5, -p.size * 0.28, p.size, p.size * 0.56);
          ctx.restore();
        }
      );
    })(),
  },
  {
    number: 13,
    id: "ink-brush",
    name: "Ink Brush",
    category: "trail",
    renderer: "canvas",
    summary: "Calligraphic stroke thickening on slow arcs and tapering fast flicks.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (state.trail.length < 2) return;
        ctx.save();
        ctx.lineCap = "round";
        for (let i = 1; i < state.trail.length; i++) {
          const p0 = state.trail[i - 1]!;
          const p1 = state.trail[i]!;
          const t = i / state.trail.length;
          ctx.strokeStyle = state.inkColor;
          ctx.globalAlpha = t * 0.55;
          ctx.lineWidth = Math.max(2, (1 - Math.min(1, p1.speed / 950)) * 18 * t);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        ctx.restore();
      },
    }),
  },
  {
    number: 14,
    id: "pixel-trail",
    name: "Pixel Trail",
    category: "trail",
    renderer: "canvas",
    summary: "Quantized grid cells fading discretely under pointer movement.",
    createRuntime: () => {
      const cells = new Map<string, number>();
      const size = 16;
      return {
        reset() {
          cells.clear();
        },
        render(ctx, state, dt) {
          if (state.inside) {
            const gx = Math.floor(state.x / size);
            const gy = Math.floor(state.y / size);
            cells.set(`${gx},${gy}`, 1);
          }
          ctx.save();
          ctx.fillStyle = state.accentColor;
          for (const [key, alpha] of cells.entries()) {
            const next = alpha - dt * 1.9;
            if (next <= 0) {
              cells.delete(key);
              continue;
            }
            cells.set(key, next);
            const [gx, gy] = key.split(",").map(Number);
            ctx.globalAlpha = next * 0.7;
            ctx.fillRect((gx ?? 0) * size, (gy ?? 0) * size, size - 1, size - 1);
          }
          ctx.restore();
        },
      };
    },
  },
  {
    number: 15,
    id: "orbit-dots",
    name: "Orbit Dots",
    category: "trail",
    renderer: "canvas",
    summary: "Three offset-phase micro-dots orbiting the trailing pointer anchor.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        for (let i = 0; i < 3; i++) {
          const a = state.time * 3.1 + (i * Math.PI * 2) / 3;
          drawDot(
            ctx,
            state.sx + Math.cos(a) * 20,
            state.sy + Math.sin(a) * 20,
            3,
            i === 0 ? state.accentColor : state.inkColor,
            0.9
          );
        }
        drawDot(ctx, state.x, state.y, 2.5, state.inkColor, 0.85);
      },
    }),
  },

  // B. Direction & Focus Effects (16-19)
  {
    number: 16,
    id: "heading-arrow",
    name: "Heading Arrow",
    category: "focus",
    renderer: "svg",
    summary: "Directional vector arrow aligning dynamically to pointer travel heading.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        ctx.save();
        ctx.translate(state.sx, state.sy);
        ctx.rotate(state.angle);
        ctx.strokeStyle = state.inkColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.lineTo(12, 0);
        ctx.moveTo(5, -6);
        ctx.lineTo(12, 0);
        ctx.lineTo(5, 6);
        ctx.stroke();
        ctx.restore();
      },
    }),
  },
  {
    number: 17,
    id: "crosshair",
    name: "Crosshair",
    category: "focus",
    renderer: "canvas",
    summary: "Precision architectural hairline cross spanning viewport coordinates.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        ctx.save();
        ctx.strokeStyle = state.inkColor;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(state.x, 0);
        ctx.lineTo(state.x, state.height);
        ctx.moveTo(0, state.y);
        ctx.lineTo(state.width, state.y);
        ctx.stroke();
        ctx.globalAlpha = 0.85;
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.fillStyle = state.inkColor;
        ctx.fillText(
          `${Math.round(state.x)}, ${Math.round(state.y)}`,
          Math.min(state.width - 68, state.x + 10),
          Math.max(16, state.y - 8)
        );
        ctx.restore();
      },
    }),
  },
  {
    number: 18,
    id: "spotlight",
    name: "Spotlight",
    category: "focus",
    renderer: "dom",
    summary: "Soft radial illumination disc gliding cleanly over matte surfaces.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        const g = ctx.createRadialGradient(state.sx, state.sy, 8, state.sx, state.sy, 110);
        g.addColorStop(0, "rgba(255, 255, 255, 0.22)");
        g.addColorStop(0.55, hexToRgba(state.accentColor, 0.08));
        g.addColorStop(1, hexToRgba(state.accentColor, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(state.sx, state.sy, 110, 0, Math.PI * 2);
        ctx.fill();
        drawRing(ctx, state.sx, state.sy, 24, state.inkColor, 1, 0.35);
      },
    }),
  },
  {
    number: 19,
    id: "invert-circle",
    name: "Invert Circle",
    category: "focus",
    renderer: "dom",
    summary: "High-contrast difference-mode lens inverting ink and surface tones.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        ctx.save();
        ctx.globalCompositeOperation = "difference";
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(state.sx, state.sy, state.hoverTarget ? 38 : 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      },
    }),
  },

  // C. Hover & Attraction Effects (20-26)
  {
    number: 20,
    id: "hover",
    name: "Hover",
    category: "hover",
    renderer: "dom",
    summary: "Ring widens and shifts accent tint when entering interactive targets.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        const active = Boolean(state.hoverTarget);
        drawRing(
          ctx,
          state.sx,
          state.sy,
          active ? 28 : 16,
          active ? state.accentColor : state.inkColor,
          active ? 2 : 1.25,
          0.9
        );
      },
    }),
  },
  {
    number: 21,
    id: "snap",
    name: "Snap",
    category: "hover",
    renderer: "dom",
    summary: "Cursor frame morphs smoothly to wrap hovered element bounds.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        if (state.hoverTarget) {
          const t = state.hoverTarget;
          ctx.save();
          ctx.strokeStyle = state.accentColor;
          ctx.lineWidth = 1.75;
          ctx.strokeRect(t.left - 4, t.top - 4, t.width + 8, t.height + 8);
          ctx.restore();
        } else {
          drawRing(ctx, state.sx, state.sy, 14, state.inkColor, 1.4, 0.8);
        }
      },
    }),
  },
  {
    number: 22,
    id: "magnifier",
    name: "Magnifier",
    category: "hover",
    renderer: "canvas",
    summary: "Optical loupe reticle framing enlarged surface detail.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        drawRing(ctx, state.sx, state.sy, 34, state.inkColor, 2, 0.85);
        ctx.save();
        ctx.fillStyle = "rgba(255,255,255,0.14)";
        ctx.beginPath();
        ctx.arc(state.sx, state.sy, 33, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '600 9px "IBM Plex Mono", monospace';
        ctx.fillStyle = state.inkColor;
        ctx.textAlign = "center";
        ctx.fillText("2.0×", state.sx, state.sy + 4);
        ctx.restore();
      },
    }),
  },
  {
    number: 23,
    id: "hover-grow",
    name: "Hover Grow",
    category: "hover",
    renderer: "dom",
    summary: "Solid dot expands into a calm translucent disc over actionable targets.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        const active = Boolean(state.hoverTarget);
        drawDot(ctx, state.sx, state.sy, active ? 28 : 6, state.accentColor, active ? 0.25 : 0.9);
        drawRing(ctx, state.sx, state.sy, active ? 28 : 6, state.accentColor, 1.2, 0.8);
      },
    }),
  },
  {
    number: 24,
    id: "magnetic",
    name: "Magnetic",
    category: "hover",
    renderer: "dom",
    summary: "Pulls cursor anchor smoothly toward hovered button center.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        if (state.hoverTarget) {
          const cx = state.hoverTarget.left + state.hoverTarget.width / 2;
          const cy = state.hoverTarget.top + state.hoverTarget.height / 2;
          const tx = cx + (state.x - cx) * 0.25;
          const ty = cy + (state.y - cy) * 0.25;
          drawRing(ctx, tx, ty, 22, state.accentColor, 2, 0.9);
          drawDot(ctx, tx, ty, 3, state.accentColor, 1);
        } else {
          drawDot(ctx, state.sx, state.sy, 5, state.inkColor, 0.85);
        }
      },
    }),
  },
  {
    number: 25,
    id: "snap-to-button",
    name: "Snap to Button",
    category: "hover",
    renderer: "dom",
    summary: "Locks ring squarely onto button target center inside capture zone.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        if (state.hoverTarget && state.hoverKind === "button") {
          const t = state.hoverTarget;
          ctx.save();
          ctx.strokeStyle = state.accentColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(t.left - 3, t.top - 3, t.width + 6, t.height + 6, 999);
          ctx.stroke();
          ctx.restore();
        } else {
          drawRing(ctx, state.sx, state.sy, 16, state.inkColor, 1.3, 0.8);
        }
      },
    }),
  },
  {
    number: 26,
    id: "view-label",
    name: "View Label",
    category: "hover",
    renderer: "dom",
    summary: "Editorial pill badge (VIEW / OPEN) trailing over hovered media plates.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        if (state.hoverTarget) {
          const label = state.hoverTarget.label ?? "VIEW";
          ctx.save();
          ctx.font = '600 10px "IBM Plex Mono", monospace';
          const pillW = Math.max(58, Math.ceil(ctx.measureText(label).width) + 24);
          ctx.fillStyle = state.inkColor;
          ctx.beginPath();
          ctx.roundRect(state.sx - pillW / 2, state.sy - 14, pillW, 28, 14);
          ctx.fill();
          ctx.fillStyle = "#F5F5F4";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, state.sx, state.sy);
          ctx.restore();
        } else {
          drawDot(ctx, state.sx, state.sy, 5, state.inkColor, 0.85);
        }
      },
    }),
  },

  // D. Feedback & Interaction Effects (27-33)
  {
    number: 27,
    id: "alert-tooltip",
    name: "Alert Tooltip",
    category: "feedback",
    renderer: "dom",
    summary: "Edge-clamped status pill following cursor for discrete contextual hints.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        const msg = state.pressed ? "ACTIVE" : state.hoverTarget ? "CLICK" : "READY";
        const w = 64;
        const h = 24;
        const lx = Math.max(12, Math.min(state.width - w - 12, state.x + 14));
        const ly = Math.max(12, Math.min(state.height - h - 12, state.y + 14));
        ctx.save();
        ctx.fillStyle = state.pressed ? state.accentColor : state.inkColor;
        ctx.beginPath();
        ctx.roundRect(lx, ly, w, h, 6);
        ctx.fill();
        ctx.fillStyle = "#FAFAFA";
        ctx.font = '600 9px "IBM Plex Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(msg, lx + w / 2, ly + h / 2);
        ctx.restore();
      },
    }),
  },
  {
    number: 28,
    id: "text-ring",
    name: "Text Ring",
    category: "feedback",
    renderer: "svg",
    summary: "Slowly orbiting circular micro-typography stamp around pointer.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        const text = "EXPLORE • MOVE • INSPECT • ";
        const radius = 32;
        ctx.save();
        ctx.translate(state.sx, state.sy);
        ctx.rotate(state.time * 0.7);
        ctx.fillStyle = state.inkColor;
        ctx.font = '600 8px "IBM Plex Mono", monospace';
        ctx.textAlign = "center";
        for (let i = 0; i < text.length; i++) {
          ctx.save();
          ctx.rotate((i / text.length) * Math.PI * 2);
          ctx.fillText(text[i] ?? "", 0, -radius);
          ctx.restore();
        }
        ctx.restore();
        drawDot(ctx, state.x, state.y, 2.5, state.accentColor, 1);
      },
    }),
  },
  {
    number: 29,
    id: "click-ripple",
    name: "Click Ripple",
    category: "feedback",
    renderer: "canvas",
    summary: "Expanding concentric hairline wave radiating from click coordinates.",
    createRuntime: () => {
      let ripples: Array<{ x: number; y: number; life: number }> = [];
      return {
        reset() {
          ripples = [];
        },
        onPointerDown(state) {
          ripples.push({ x: state.x, y: state.y, life: 0 });
          if (ripples.length > 24) ripples = ripples.slice(-24);
        },
        render(ctx, state, dt) {
          ripples = ripples.filter((r) => {
            r.life += dt;
            const p = r.life / 0.65;
            if (p >= 1) return false;
            drawRing(ctx, r.x, r.y, 8 + p * 54, state.accentColor, 2 * (1 - p), 1 - p);
            return true;
          });
          if (state.inside) drawDot(ctx, state.x, state.y, 4, state.inkColor, 0.9);
        },
      };
    },
  },
  {
    number: 30,
    id: "click-burst",
    name: "Click Burst",
    category: "feedback",
    renderer: "canvas",
    summary: "Discrete radial burst of 10 crisp tapered dashes on click only.",
    createRuntime: makeParticleRuntime(
      () => {},
      (ctx, p, state) => {
        const a = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.atan2(p.vy, p.vx));
        ctx.globalAlpha = a;
        ctx.fillStyle = state.accentColor;
        ctx.fillRect(-5 * a, -1.2, 10 * a, 2.4);
        ctx.restore();
      },
      (state, out) => {
        for (let i = 0; i < 10; i++) {
          const ang = (i / 10) * Math.PI * 2;
          out.push({
            x: state.x,
            y: state.y,
            vx: Math.cos(ang) * 140,
            vy: Math.sin(ang) * 140,
            life: 0,
            maxLife: 0.4,
            size: 6,
            rot: 0,
            vRot: 0,
          });
        }
      }
    ),
  },
  {
    number: 31,
    id: "hold-to-fill",
    name: "Hold to Fill",
    category: "feedback",
    renderer: "svg",
    summary: "Radial progress arc fills cleanly around pointer during press-and-hold.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        const pct = state.pressed ? Math.min(1, state.holdMs / 900) : 0;
        drawRing(ctx, state.x, state.y, 20, state.inkColor, 1.5, 0.25);
        if (pct > 0) {
          ctx.save();
          ctx.strokeStyle = state.accentColor;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(state.x, state.y, 20, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        drawDot(ctx, state.x, state.y, pct >= 1 ? 6 : 3, pct >= 1 ? state.accentColor : state.inkColor, 1);
      },
    }),
  },
  {
    number: 32,
    id: "drag-select",
    name: "Drag Select",
    category: "feedback",
    renderer: "canvas",
    summary: "Crisp marquee selection box drawn cleanly from pointer-down origin.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (state.pressed) {
          const rx = Math.min(state.downX, state.x);
          const ry = Math.min(state.downY, state.y);
          const rw = Math.abs(state.x - state.downX);
          const rh = Math.abs(state.y - state.downY);
          ctx.save();
          ctx.fillStyle = hexToRgba(state.accentColor, 0.12);
          ctx.strokeStyle = state.accentColor;
          ctx.lineWidth = 1.25;
          ctx.fillRect(rx, ry, rw, rh);
          ctx.strokeRect(rx, ry, rw, rh);
          ctx.restore();
        }
        if (state.inside) drawDot(ctx, state.x, state.y, 3, state.inkColor, 0.85);
      },
    }),
  },
  {
    number: 33,
    id: "text-select",
    name: "Text Select",
    category: "feedback",
    renderer: "dom",
    summary: "Precision vertical I-beam caret adapting subtly over selectable prose.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        ctx.save();
        ctx.strokeStyle = state.inkColor;
        ctx.lineWidth = 2;
        const h = state.hoverKind === "text" ? 26 : 16;
        ctx.beginPath();
        ctx.moveTo(state.x, state.y - h / 2);
        ctx.lineTo(state.x, state.y + h / 2);
        if (state.hoverKind === "text") {
          ctx.moveTo(state.x - 5, state.y - h / 2);
          ctx.lineTo(state.x + 5, state.y - h / 2);
          ctx.moveTo(state.x - 5, state.y + h / 2);
          ctx.lineTo(state.x + 5, state.y + h / 2);
        }
        ctx.stroke();
        ctx.restore();
      },
    }),
  },

  // E. Spatial & Physics Effects (34-38)
  {
    number: 34,
    id: "repel-dots",
    name: "Repel Dots",
    category: "spatial",
    renderer: "canvas",
    summary: "Uniform dot lattice pushed radially away from pointer proximity.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        const gap = 36;
        const radius = 110;
        ctx.save();
        ctx.fillStyle = state.inkColor;
        for (let y = gap / 2; y < state.height; y += gap) {
          for (let x = gap / 2; x < state.width; x += gap) {
            const dx = x - state.x;
            const dy = y - state.y;
            const d = Math.hypot(dx, dy);
            let ox = x;
            let oy = y;
            if (state.inside && d < radius && d > 0.1) {
              const push = (1 - d / radius) * 20;
              ox += (dx / d) * push;
              oy += (dy / d) * push;
            }
            ctx.globalAlpha = 0.42;
            ctx.beginPath();
            ctx.arc(ox, oy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      },
    }),
  },
  {
    number: 35,
    id: "grid-bulge",
    name: "Grid Bulge",
    category: "spatial",
    renderer: "canvas",
    summary: "Architectural hairline grid curving subtly under pointer lens field.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        const step = 44;
        const distort = (px: number, py: number) => {
          if (!state.inside) return [px, py] as const;
          const dx = px - state.x;
          const dy = py - state.y;
          const d = Math.hypot(dx, dy);
          if (d > 125 || d < 0.1) return [px, py] as const;
          const push = Math.sin((1 - d / 125) * Math.PI) * 16;
          return [px + (dx / d) * push, py + (dy / d) * push] as const;
        };
        ctx.save();
        ctx.strokeStyle = state.inkColor;
        ctx.globalAlpha = 0.2;
        ctx.lineWidth = 1;
        for (let x = 0; x <= state.width; x += step) {
          ctx.beginPath();
          for (let y = 0; y <= state.height; y += 16) {
            const [dx, dy] = distort(x, y);
            if (y === 0) ctx.moveTo(dx, dy);
            else ctx.lineTo(dx, dy);
          }
          ctx.stroke();
        }
        for (let y = 0; y <= state.height; y += step) {
          ctx.beginPath();
          for (let x = 0; x <= state.width; x += 16) {
            const [dx, dy] = distort(x, y);
            if (x === 0) ctx.moveTo(dx, dy);
            else ctx.lineTo(dx, dy);
          }
          ctx.stroke();
        }
        ctx.restore();
      },
    }),
  },
  {
    number: 36,
    id: "compass-field",
    name: "Compass Field",
    category: "spatial",
    renderer: "canvas",
    summary: "Field of crisp micro-needles orienting continuously toward the pointer.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        const gap = 42;
        ctx.save();
        ctx.strokeStyle = state.inkColor;
        ctx.lineWidth = 1.4;
        for (let y = gap / 2; y < state.height; y += gap) {
          for (let x = gap / 2; x < state.width; x += gap) {
            const ang = state.inside ? Math.atan2(state.y - y, state.x - x) : 0;
            const d = state.inside ? Math.hypot(state.x - x, state.y - y) : 999;
            ctx.globalAlpha = d < 120 ? 0.85 : 0.28;
            ctx.beginPath();
            ctx.moveTo(x - Math.cos(ang) * 7, y - Math.sin(ang) * 7);
            ctx.lineTo(x + Math.cos(ang) * 7, y + Math.sin(ang) * 7);
            ctx.stroke();
          }
        }
        ctx.restore();
      },
    }),
  },
  {
    number: 37,
    id: "tilt-card",
    name: "Tilt Card",
    category: "spatial",
    renderer: "dom",
    summary: "Perspective-clamped (±8°) spatial card orientation coupled to cursor offset.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        if (!state.inside) return;
        const nx = (state.x / Math.max(1, state.width) - 0.5) * 2;
        const ny = (state.y / Math.max(1, state.height) - 0.5) * 2;
        ctx.save();
        ctx.translate(state.width / 2, state.height / 2);
        ctx.strokeStyle = state.accentColor;
        ctx.lineWidth = 1.5;
        ctx.fillStyle = hexToRgba(state.accentColor, 0.08);
        const w = 130;
        const h = 86;
        ctx.transform(1, ny * 0.08, nx * 0.08, 1, nx * 12, ny * 10);
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeRect(-w / 2, -h / 2, w, h);
        ctx.restore();
      },
    }),
  },
  {
    number: 38,
    id: "rubber-band",
    name: "Rubber Band",
    category: "spatial",
    renderer: "svg",
    summary: "Anchored elastic chord bowing smoothly toward pointer pull.",
    createRuntime: () => ({
      reset() {},
      render(ctx, state) {
        const midY = state.height / 2;
        const pullX = state.inside ? state.sx : state.width / 2;
        const pullY = state.inside ? state.sy : midY;
        ctx.save();
        ctx.strokeStyle = state.accentColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, midY);
        ctx.quadraticCurveTo(pullX, pullY, state.width, midY);
        ctx.stroke();
        ctx.restore();
        if (state.inside) drawDot(ctx, pullX, pullY, 4.5, state.inkColor, 0.9);
      },
    }),
  },
];
