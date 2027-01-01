import type { Figure, View } from "./gl";
import { createColumn } from "./column";
import { createBeam, createHand } from "./flow";

export type FigureKind = "hand" | "column" | "beam";
export type FigureMessage =
  | { type: "size"; w: number; h: number; view?: View }
  | { type: "run"; on: boolean }
  | { type: "pointer"; mx: number; my: number; tx?: number; ty?: number }
  | { type: "view"; view: View }
  | { type: "focus"; foc: number };
export type FigureEvent = "ready" | "fail";

/** Draws one figure. Runs in a worker where the browser allows it, otherwise on the page. */
export function createRunner(cv: HTMLCanvasElement | OffscreenCanvas, kind: FigureKind, still: boolean, lite: boolean, emit: (e: FigureEvent) => void) {
  let fig: Figure | null = null;
  try {
    fig = kind === "hand" ? createHand(cv) : kind === "beam" ? createBeam(cv) : createColumn(cv, lite);
  } catch {
    fig = null;
  }
  if (!fig) {
    emit("fail");
    return null;
  }
  const f = fig;
  let on = false, raf = 0, box = { w: 0, h: 0 }, quality = 1, clock = 1, last = 0, slow = 0, count = 0, fits = 0, changed = 0, ready = false, lost = false, goal: View | null = null;

  const fit = () => f.size(Math.max(2, Math.round(box.w * quality)), Math.max(2, Math.round(box.h * quality)));
  const paint = () => {
    f.draw(clock);
    if (!ready) {
      ready = true;
      emit("ready");
    }
  };
  // the camera glides to where it was last sent
  const glide = (dt: number) => {
    if (!goal) return;
    const q = still ? 1 : 1 - Math.exp(-dt / 320);
    for (const n of ["k", "ox", "oy"] as const) f.view[n] += (goal[n] - f.view[n]) * q;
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
      if (++count === 48) {
        const mean = slow / count;
        slow = count = 0;
        // a steady 30 or 60 frames is how fast the screen runs, not slow drawing. Changing the size rebuilds the
        // buffers, so that happens at most once in four seconds, and a step up is tried only a few times
        const step = mean > 38 || (mean > 20 && mean < 31) ? 0.8 : mean < 18 && quality < 1 && fits < 4 ? 1.25 : 1;
        const next = Math.min(1, Math.max(0.5, quality * step));
        if (next !== quality && now - changed > 4000) {
          if (next > quality) fits++;
          quality = next;
          changed = now;
          fit();
        }
      }
    }
    glide(Math.min(dt, 60));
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
      goal = null;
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
    } else if (m.type === "view") {
      goal = m.view;
      wake();
    } else {
      f.st.foc = m.foc;
      wake();
    }
  };
}
