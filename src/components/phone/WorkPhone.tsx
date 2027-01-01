"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/projects";
import PrismButton from "../PrismButton";
import ProjectPanel from "../ProjectPanel";
import { Heading, Rise } from "../Rise";
import Target from "../Target";
import Visual from "../Visual";

/** Where the light falls on each card, so no two look the same. */
const LIGHT = ["18% 8%", "85% 16%", "50% -4%", "8% 34%", "92% 4%", "36% 12%", "74% 30%", "10% 2%"];

/** distance from one card to the next */
const pitch = (row: HTMLElement) => { const [a, b] = row.children as HTMLCollectionOf<HTMLElement>; return b.offsetLeft - a.offsetLeft || 1; };

export default function WorkPhone() {
  const row = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    // a card counts as chosen when it covers the middle of its resting place
    const cards = [...el.children], io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setAt(cards.indexOf(e.target)); }), { root: el, threshold: 0.6 });
    if (el.clientWidth < 700) cards.forEach(c => io.observe(c));
    const read = () => setAt(Math.round(el.scrollLeft / pitch(el)));
    if (el.clientWidth >= 700) el.addEventListener("scrollend", read);
    return () => { io.disconnect(); el.removeEventListener("scrollend", read); };
  }, []);

  const go = (k: number) => {
    const el = row.current;
    if (el) el.scrollTo({ left: k * pitch(el), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <div className="pt-[84px] pb-9 lg:hidden">
      <div className="wrap flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <Heading text={"Eight things\nI have built"} className="text-[clamp(40px,11vw,60px)] leading-[1.08] tracking-[-.014em]" />
        <Rise i={1}><p className="max-w-[330px] text-[16px] leading-[24px] text-body md:mb-2">Agents, language and vision models, mobile and desktop apps.</p></Rise>
      </div>

      <ul ref={row} aria-label="Projects" className="cards">
        {projects.map((p, k) => (
          <li key={p.id} data-on={k === at} className="project">
            <i className="absolute inset-0" style={{ background: `radial-gradient(120% 75% at ${LIGHT[k]},#6fb0a6 0,#3a7d75 26%,#16413d 56%,#0a1615 100%)` }} />
            <Target r={185} className="absolute top-[37%] left-1/2 -translate-1/2 opacity-80" />
            <div className="flex min-h-0 flex-1 items-center"><div className="glass"><Visual id={p.id} className="scale-[.8] sm:scale-100" /><i className="edge" style={{ background: "linear-gradient(rgba(214,255,247,.75),rgba(214,255,247,.12))" }} /></div></div>
            <i className="absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(rgba(5,14,13,0),rgba(5,14,13,.88)_52%)]" />
            <div className="relative">
              <p className="flex justify-between text-[14px] leading-[20px] text-mint"><span>{p.kind}</span><span>{k + 1} of {projects.length}</span></p>
              <h3 className="mt-1 text-[clamp(27px,7.6vw,34px)] leading-[1.12] font-light tracking-[-.01em] text-white">{p.name}</h3>
              <p className="mt-2 sm:min-h-[66px] text-[15.5px] leading-[22px] text-pale">{p.description}</p>
              <div className="mt-4 -ml-1"><PrismButton label="How it works" icon="arrow" d={36} z={15.5} onClick={() => setOpen(k)} aria-haspopup="dialog" /></div>
            </div>
            <i className="edge" style={{ background: "linear-gradient(160deg,rgba(214,255,247,.55),rgba(168,236,224,.1) 45%,rgba(168,236,224,.22))" }} />
          </li>
        ))}
      </ul>

      <ul className="wrap mt-4 grid grid-cols-2 gap-x-5 md:grid-cols-4">
        {projects.map((p, k) => (
          <li key={p.id}>
            <button type="button" aria-current={k === at ? "true" : undefined} onClick={() => go(k)} className="jump"><i />{p.name}</button>
          </li>
        ))}
      </ul>
      {open !== null && <ProjectPanel project={projects[open]} onClose={() => setOpen(null)} />}
    </div>
  );
}
