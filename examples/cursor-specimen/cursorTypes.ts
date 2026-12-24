export type CursorCategory =
  | "trail"
  | "focus"
  | "hover"
  | "feedback"
  | "spatial";

export type CursorRendererKind = "canvas" | "dom" | "svg";

export interface TrailPoint {
  x: number;
  y: number;
  t: number;
  speed: number;
}

export interface TargetRect {
  left: number;
  top: number;
  width: number;
  height: number;
  label?: string | undefined;
}

export interface CursorEngineState {
  x: number;
  y: number;
  sx: number;
  sy: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  speed: number;
  angle: number;
  pressed: boolean;
  holdMs: number;
  downX: number;
  downY: number;
  inside: boolean;
  width: number;
  height: number;
  time: number;
  trail: TrailPoint[];
  hoverTarget: TargetRect | null;
  hoverKind: "button" | "media" | "text" | null;
  accentColor: string;
  inkColor: string;
}

export interface CursorEffectRuntime {
  reset(): void;
  onPointerDown?(state: CursorEngineState): void;
  onPointerUp?(state: CursorEngineState): void;
  render(
    ctx: CanvasRenderingContext2D,
    state: CursorEngineState,
    dt: number
  ): void;
}

export interface CursorEffectSpec {
  number: number;
  id: string;
  name: string;
  category: CursorCategory;
  /** Recommended production renderer (specimen previews all 38 inside one unified Canvas 2D stage) */
  renderer: CursorRendererKind;
  summary: string;
  createRuntime: () => CursorEffectRuntime;
}
