import type { Figure, View } from "./gl";
import { createColumn } from "./column";
import { createBeam, createHand } from "./flow";

export type FigureKind = "hand" | "column" | "beam";
export type FigureMessage =
  | { type: "size"; w: number; h: number; view?: View }
  | { type: "run"; on: boolean }
  | { type: "pointer"; mx: number; my: number; tx?: number; ty?: number }
  | { type: "focus"; foc: number };
export type FigureEvent = "ready" | "fail";

/** Draws one figure. Runs in a worker where the browser allows it, otherwise on the page. */
export function createRunner(cv: HTMLCanvasElement | OffscreenCanvas, kind: FigureKind, still: boolean, emit: (e: FigureEvent) => void) {
  let fig: Figure | null = null;
  try {
    fig = kind === "hand" ? createHand(cv) : kind === "beam" ? createBeam(cv) : createColumn(cv);
  } catch {
    fig = null;
  }
  if (!fig) {
    emit("fail");
    return null;
  }
  const f = fig;
  let on = false, raf = 0, box = { w: 0, h: 0 }, quality = 1, clock = 1, last = 0, slow = 0, count = 0, ready = false, lost = false;

  const fit = () => f.size(Math.max(2, Math.round(box.w * quality)), Math.max(2, Math.round(box.h * quality)));
  const paint = () => {
    f.draw(clock);
    if (!ready) {
      ready = true;
      emit("ready");
    }
  };
  const frame = (now: number) => {
    raf = 0;
    if (!on || lost || !box.w) return;
    const dt = last ? now - last : 0;
    last = now;
    // ignore long gaps, which are pauses and not slow drawing
    if (dt > 0 && dt < 1000) {
      clock += dt / 1000;
      slow += dt;
      if (++count === 24) {
        if (slow / count > 20 && quality > 0.45) {
          quality *= 0.8;
          fit();
        }
        slow = count = 0;
      }
    }
    paint();
    if (!still) raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    if (!raf && on && !lost) raf = requestAnimationFrame(frame);
  };
  cv.addEventListener("webglcontextlost", () => {
    lost = true;
    emit("fail");
  });

  return (m: FigureMessage) => {
    if (m.type === "size") {
      box = { w: m.w, h: m.h };
      if (m.view) Object.assign(f.view, m.view);
      fit();
      wake();
    } else if (m.type === "run") {
      on = m.on;
      last = 0;
      wake();
    } else if (m.type === "pointer") {
      if (still) return;
      f.st.mx = m.mx;
      f.st.my = m.my;
      if (m.tx !== undefined) f.st.tx = m.tx;
      if (m.ty !== undefined) f.st.ty = m.ty;
    } else {
      f.st.foc = m.foc;
      wake();
    }
  };
}
