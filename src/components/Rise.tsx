"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";

/* Things that rise into place once, when they come on screen. One observer serves the whole page and the movement is
   plain CSS (.up in globals.css), so nothing runs while the page scrolls and hidden copies never start. */
let io: IntersectionObserver | null = null;
const watch = (el: HTMLElement): (() => void) => {
  // the copy for the other screen width waits until the window grows or shrinks to it
  if (!el.offsetParent && getComputedStyle(el).position !== "fixed") {
    const m = matchMedia("(width >= 1024px)");
    let off: (() => void) | undefined;
    const again = () => { off = watch(el); };
    m.addEventListener("change", again, { once: true });
    return () => { m.removeEventListener("change", again); off?.(); };
  }
  io ??= new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.setAttribute("data-in", "");
    io?.unobserve(e.target);
  }), { rootMargin: "0px 0px -8% 0px" });
  io.observe(el);
  return () => io?.unobserve(el);
};
const order = (n: number) => ({ "--n": n }) as CSSProperties;

/** Rises 34px into place once, each item 90ms after the last. */
export function Rise({ i = 0, className = "", children }: { i?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? watch(ref.current) : undefined), []);
  return <div ref={ref} className={`up ${className}`} style={order(i)}>{children}</div>;
}

/** Section heading: words rise in once. */
export function Heading({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => (ref.current ? watch(ref.current) : undefined), []);
  return (
    <h2 ref={ref} className={`words inline-block text-left whitespace-pre-line! font-light text-white ${className}`}>
      {text.split(/(\s)/).map((w, k) => (k % 2 ? w : <span key={k} style={order(k / 2)}>{w}</span>))}
    </h2>
  );
}
