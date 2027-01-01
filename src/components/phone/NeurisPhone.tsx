"use client";

import { useEffect, useRef, useState } from "react";
import { links } from "@/content/links";
import type { View } from "@/figures/gl";
import PrismButton from "../PrismButton";
import Loop from "./Loop";

const SIGNALS = [
  ["Answers", "Standard questionnaires such as WHO-5 and PHQ-9."],
  ["Voice", "Pitch, energy and rhythm, measured as acoustic features."],
  ["Face", "Small movements of the brow, eyes and mouth."],
];
/** One camera position per step. For the signals it brings that part of the column to the node, a third of the way down. */
const VIEWS: View[] = [{ k: 0.8, ox: 0, oy: 0.14 }, { k: 1.12, ox: 0.02, oy: -0.19 }, { k: 1.12, ox: 0.02, oy: 0.195 }, { k: 1.12, ox: 0, oy: 0.545 }, { k: 0.8, ox: 0, oy: 0.16 }];
/** Where each step begins and ends, in screens. The scene is pinned for four short scrolls. */
const EDGES = [0, 0.85, 1.55, 2.25, 2.95, 3.8];

export default function NeurisPhone() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const signal = step >= 1 && step <= 3, v = VIEWS[step];

  useEffect(() => {
    const marks = [...(root.current?.querySelectorAll<HTMLElement>("[data-step]") ?? [])];
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step)); }), { rootMargin: "-50% 0px -50% 0px" });
    marks.forEach(m => io.observe(m));
    return () => io.disconnect();
  }, []);

  const go = (n: number) => {
    const el = root.current;
    if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY + ((el.offsetHeight - innerHeight) * n) / 4, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <div ref={root} className="relative h-[380svh] lg:hidden">
      {EDGES.slice(1).map((end, n) => <i key={end} data-step={n} className="absolute inset-x-0 -z-10" style={{ top: `${EDGES[n] * 100}svh`, height: `${(end - EDGES[n]) * 100}svh` }} />)}
      <div className="neuris sticky top-0 h-svh overflow-clip">
        <Loop name="column" style={{ transform: `translate(calc(-50% + ${v.ox * 100}%), ${-v.oy * 100}%) scale(${v.k / 0.92})` }} />
        <i className="dim" data-on={signal} />
        <i className="veil" />
        <span aria-hidden="true" className={`lead ${signal ? "on" : ""}`}><i /></span>

        <div className="steps">
          <div data-on={step === 0} className="step low">
            <h2 className="text-[clamp(56px,17vw,96px)] leading-none font-light tracking-[-.02em] text-white">NEURIS</h2>
            <p className="mt-3 text-[clamp(24px,6.7vw,34px)] leading-[1.2] font-light text-white">A clearer picture for psychologists</p>
            <p className="mt-4 text-[16px] leading-[24px] text-pale">I am co-founding NEURIS, an early-stage startup from SSBC Batch 1 at COMSATS Wah.</p>
            <p className="mt-2 text-[16px] leading-[24px] text-pale [@media(height<700px)]:hidden">It is designed to read three signals together, so a psychologist starts with more than a form.</p>
          </div>
          {SIGNALS.map(([title, text], n) => (
            <div key={title} data-on={step === n + 1} className="step">
              <h3 className="text-[clamp(44px,12.5vw,68px)] leading-[1.05] font-light tracking-[-.02em] text-white">{title}</h3>
              <p className="mt-2 max-w-[330px] text-[17px] leading-[25px] text-pale">{text}</p>
            </div>
          ))}
          <div data-on={step === 4} className="step low">
            <h3 className="text-[clamp(26px,7.2vw,38px)] leading-[1.18] font-light text-white">Read together, then cross-checked before the psychologist sees them.</h3>
            <dl className="mt-6 grid grid-cols-2 gap-5 border-t border-white/30 pt-4 text-[14.5px] leading-[21px]">
              <div><dt className="text-[15.5px] font-medium text-white">The psychologist decides</dt><dd className="mt-1 text-pale">It supports a judgement, it never makes one.</dd></div>
              <div><dt className="text-[15.5px] font-medium text-white">Private by design</dt><dd className="mt-1 text-pale">Recordings become vectors. The original audio and video are to be deleted.</dd></div>
            </dl>
            {links.neuris && step === 4 && <div className="mt-4"><PrismButton label="Visit NEURIS" icon="arrow" d={36} z={15} href={links.neuris} external /></div>}
          </div>
        </div>

        <div role="group" aria-label="The three signals" className="tabs">
          {SIGNALS.map(([title], n) => <button key={title} type="button" aria-pressed={step === n + 1} onClick={() => go(step === n + 1 ? 4 : n + 1)}>{title}</button>)}
        </div>
      </div>
    </div>
  );
}
