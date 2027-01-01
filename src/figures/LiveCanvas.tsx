"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import type { View } from "./gl";
import type { FigureEvent, FigureKind, FigureMessage } from "./runner";

type Props = {
  kind: FigureKind;
  /** NEURIS column only: 0 Answers, 1 Voice, 2 Face, 3 all */
  focus?: number;
  /** where the camera should be; it glides there when this changes */
  view?: View;
  className?: string;
};

const MAX_WIDTH = 2000;

/** Position of the hand. On phones it is placed inside the element marked data-figure-slot. */
function handView(host: HTMLElement, w: number, h: number): View {
  const slot = host.parentElement?.querySelector<HTMLElement>("[data-figure-slot]");
  if (slot && slot.offsetHeight) {
    const a = host.getBoundingClientRect(), b = slot.getBoundingClientRect();
    // hand and network, whole; the light behind the wrist runs off the right edge. Hero.tsx places the still picture the same way
    const k = Math.min(b.width / 0.525, b.height / 0.64) / h;
    return { k, ox: (b.left + b.width / 2 - a.left - w / 2) / h + 0.1225 * k, oy: (h / 2 - (b.top + b.height / 2 - a.top)) / h - 0.22 * k };
  }
  const k = Math.min(1, w / h / 1.6);
  return { k, ox: 0.185 * k, oy: -0.165 * k };
}

/** Position of the services beam: behind the cards, which sit right of the middle on wide screens. */
const beamView = (w: number, h: number): View => ({ k: 1, ox: w > 1120 ? 50 / h : -0.12 * w / h, oy: 0 });

const WIDE = "(width >= 1024px)";
const watchWidth = (f: () => void) => { const m = matchMedia(WIDE); m.addEventListener("change", f); return () => m.removeEventListener("change", f); };

/** Draws only from 1024px up. Phones and tablets play a recorded loop instead (phone/Loop.tsx). */
export default function LiveCanvas({ kind, focus = 3, view, className = "" }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const sendRef = useRef<((m: FigureMessage) => void) | null>(null);
  const focusRef = useRef(focus);
  const viewRef = useRef(view);
  const wide = useSyncExternalStore(watchWidth, () => matchMedia(WIDE).matches, () => false);

  useEffect(() => {
    focusRef.current = focus;
    sendRef.current?.({ type: "focus", foc: focus });
  }, [focus]);

  useEffect(() => {
    viewRef.current = view;
    if (view) sendRef.current?.({ type: "view", view });
  }, [view]);

  useEffect(() => {
    const el = host.current;
    if (!el || !wide) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches, phone = innerWidth < 1024;
    let gone = false, worker: Worker | null = null, canvas: HTMLCanvasElement | null = null;
    let seen = false, base = 0, tx = 0, drag: { x: number; tx: number } | null = null;

    const measure = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2), k = dpr * Math.min(1, MAX_WIDTH / (w * dpr));
      sendRef.current?.({ type: "size", w: w * k, h: h * k, view: kind === "hand" ? handView(el, w, h) : kind === "beam" ? beamView(w, h) : viewRef.current });
    };
    const run = () => sendRef.current?.({ type: "run", on: seen && !document.hidden });
    const addCanvas = () => {
      canvas?.remove();
      canvas = document.createElement("canvas");
      canvas.className = "live-canvas";
      el.append(canvas);
      return canvas;
    };
    const begin = () => {
      sendRef.current?.({ type: "focus", foc: focusRef.current });
      measure();
      run();
    };
    const onPage = async () => {
      const { createRunner } = await import("./runner");
      if (gone) return;
      sendRef.current = createRunner(addCanvas(), kind, still, phone, onEvent(true));
      begin();
    };
    // the still picture stays visible until the first frame, and comes back if drawing fails
    const onEvent = (last: boolean) => (e: FigureEvent) => {
      if (gone) return;
      if (e === "ready") canvas?.classList.add("is-ready");
      else {
        sendRef.current = null;
        worker?.terminate();
        worker = null;
        canvas?.remove();
        canvas = null;
        if (!last) void onPage();
      }
    };
    const start = () => {
      if (gone) return;
      if (!("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return void onPage();
      const w = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
      worker = w;
      const handle = onEvent(false);
      w.onmessage = (e: MessageEvent<FigureEvent>) => handle(e.data);
      w.onerror = () => handle("fail");
      const off = addCanvas().transferControlToOffscreen();
      w.postMessage({ type: "start", canvas: off, kind, still, lite: phone }, [off]);
      sendRef.current = m => w.postMessage(m);
      begin();
    };

    const move = (e: PointerEvent) => {
      if (!seen || still) return;
      const b = el.getBoundingClientRect();
      const x = ((e.clientX - b.left) / b.width) * 2 - 1, y = 1 - ((e.clientY - b.top) / b.height) * 2;
      if (Math.abs(y) > 1.1) return sendRef.current?.({ type: "pointer", mx: 9, my: y });
      if (kind === "beam") return sendRef.current?.({ type: "pointer", mx: x, my: y });
      if (drag) tx = drag.tx + (e.clientX - drag.x) * 0.008;
      else if (e.pointerType !== "touch") tx = base + x * (kind === "column" ? 0.45 : 0.16);
      sendRef.current?.({ type: "pointer", mx: x, my: y, tx, ty: -y * 0.1 });
    };
    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, tx };
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const up = (e: PointerEvent) => {
      if (!drag) return;
      drag = null;
      const b = el.getBoundingClientRect();
      base = tx - (((e.clientX - b.left) / b.width) * 2 - 1) * 0.45;
      el.style.cursor = "";
      if (e.pointerType === "touch") sendRef.current?.({ type: "pointer", mx: 9, my: 9 });
    };

    // begin after the first paint, once the browser is free and the figure is on the screen (its still picture shows until then)
    let booted = false;
    const boot = () => {
      if (booted) return;
      booted = true;
      const idle = () => {
        if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 1500 });
        else setTimeout(start, 200);
      };
      if (document.readyState === "complete") idle();
      else addEventListener("load", () => setTimeout(idle, 500), { once: true });
    };
    const near = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { near.disconnect(); boot(); } }, { rootMargin: kind === "hand" ? "0px" : "-60px" });
    const io = new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; run(); }, { rootMargin: phone ? "-8% 0px" : "0px" });
    const ro = new ResizeObserver(measure);
    near.observe(el);
    io.observe(el);
    ro.observe(el);
    // the hand follows its slot, which changes height when the fonts arrive
    const slot = el.parentElement?.querySelector("[data-figure-slot]");
    if (slot) ro.observe(slot);
    document.addEventListener("visibilitychange", run);
    addEventListener("pointermove", move, { passive: true });
    if (kind === "column") {
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
    }
    return () => {
      gone = true;
      near.disconnect();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", run);
      removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      sendRef.current?.({ type: "run", on: false });
      sendRef.current = null;
      worker?.terminate();
      canvas?.remove();
    };
  }, [kind, wide]);

  return <div ref={host} aria-hidden="true" className={`${className} ${kind === "column" ? "cursor-grab touch-pan-y" : ""}`} />;
}
