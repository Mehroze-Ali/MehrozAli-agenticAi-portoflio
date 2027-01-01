"use client";

import { useEffect, useRef } from "react";
import Target from "../Target";

/* The lit room behind the whole page on phones and tablets. It stays in place while the page scrolls over it,
   and its light, circles and dust glide somewhere new as each section arrives (see .air in phone.css). */
const at = (n: number, k: number) => +(((n * k) % 1) * 100).toFixed(2);
const dust = (seed: number, count: number) => Array.from({ length: count }, (_, i) => (
  <i key={i} style={{ left: `${at(i + seed, 0.618034)}%`, top: `${at(i + seed, 0.754878)}%`, opacity: 0.16 + ((i * 7) % 5) * 0.09, scale: 0.6 + ((i * 3) % 4) * 0.4 }} />
));

export default function Backdrop() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const main = document.getElementById("main"), sections = document.querySelectorAll("main > section");
    const phone = matchMedia("(width < 1024px)").matches, skips = phone && CSS.supports("content-visibility", "auto");
    // two frames after everything has its final size, sections off the screen may be skipped
    let timer = 0;
    const settle = () => { timer = window.setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() => main?.toggleAttribute("data-skip", true))), 200); };
    if (skips) void document.fonts.ready.then(settle);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) el.dataset.at = e.target.id; }), { rootMargin: "-50% 0px -50% 0px" });
    // animations outside the screen stand still (see [data-away] in globals.css)
    const near = new IntersectionObserver(es => es.forEach(e => e.target.toggleAttribute("data-away", !e.isIntersecting)), { rootMargin: "80px" });
    sections.forEach(s => { if (phone) io.observe(s); if (!skips) near.observe(s); });
    return () => { clearTimeout(timer); io.disconnect(); near.disconnect(); };
  }, []);
  return (
    <div ref={ref} data-at="home" aria-hidden="true" className="air">
      <div className="circles"><Target r={300} /></div>
      <div className="dust">{dust(3, 22)}</div>
      <div className="dust near">{dust(40, 7)}</div>
    </div>
  );
}
