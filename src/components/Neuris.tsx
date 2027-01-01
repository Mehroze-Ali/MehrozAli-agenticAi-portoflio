"use client";

import { useState } from "react";
import { links } from "@/content/links";
import LiveCanvas from "@/figures/LiveCanvas";
import NeurisPhone from "./phone/NeurisPhone";
import PrismButton from "./PrismButton";
import { Heading, Rise } from "./Rise";

const FACTS = [
  ["The psychologist decides", "It supports a judgement, it never makes one."],
  ["Private by design", "Recordings become vectors. The original audio and video are to be deleted."],
];
const SIGNALS = [
  { title: "Answers", text: "Standard questionnaires such as WHO-5 and PHQ-9.", top: "xl:top-[230px]", lead: "xl:-left-[148px] xl:w-[134px]" },
  { title: "Voice", text: "Pitch, energy and rhythm, measured as acoustic features.", top: "xl:top-[530px]", lead: "xl:-left-[294px] xl:w-[280px]" },
  { title: "Face", text: "Small movements of the brow, eyes and mouth.", top: "xl:top-[830px]", lead: "xl:-left-[98px] xl:w-[84px]" },
];

export default function Neuris() {
  const [sel, setSel] = useState(3);
  return (
    <section id="neuris" className="relative lg:overflow-hidden xl:h-[1120px]">
      <NeurisPhone />
      <div className="max-lg:hidden xl:contents">
      {/* eslint-disable-next-line @next/next/no-img-element -- still picture behind the canvas, already sized */}
      <img src="/column.webp" alt="" loading="lazy" decoding="async" className="pointer-events-none absolute top-0 left-1/2 h-[clamp(430px,115vw,640px)] w-auto max-w-none -translate-x-1/2 xl:h-full" />
      <LiveCanvas kind="column" focus={sel} className="relative h-[clamp(430px,115vw,640px)] xl:absolute xl:inset-0 xl:h-auto" />
      <div className="wrap pointer-events-none relative grid gap-x-12 gap-y-10 pt-4 pb-20 *:pointer-events-auto md:grid-cols-2 xl:block xl:h-full xl:py-0">
        <div className="xl:w-[330px] xl:pt-[196px]">
          <Heading text="NEURIS" className="text-[clamp(56px,16vw,84px)] leading-[1.05] tracking-[-.02em]" />
          <Rise i={1}><p className="mt-4 text-[clamp(26px,7.4vw,34px)] leading-[1.2] font-light text-white [text-shadow:0_0_16px_rgba(5,28,26,.6)] xl:w-max">A clearer picture<br />for psychologists</p></Rise>
          <Rise i={2}><p className="mt-[26px] text-[17px] leading-[26px] text-white [text-shadow:0_0_14px_rgba(5,28,26,.5)]">I am co-founding NEURIS, an early-stage startup from SSBC Batch 1 at COMSATS Wah.</p></Rise>
          <Rise i={3}><p className="mt-2 text-[17px] leading-[26px] text-white [text-shadow:0_0_14px_rgba(5,28,26,.5)]">It is designed to read three signals together, so a psychologist starts with more than a form.</p></Rise>
          <div className="mt-10 xl:mt-[68px] xl:w-[300px]">
            {FACTS.map(([a, b], i) => (
              <Rise key={a} i={i + 4} className="border-t border-white/30 pt-[15px] pb-6 xl:h-[116px] xl:pb-0">
                <h3 className="text-[18px] leading-[27px] font-medium text-white">{a}</h3>
                <p className="mt-px text-[15.5px] leading-[23px] text-[#c3d6d2]">{b}</p>
              </Rise>
            ))}
          </div>
          {links.neuris && <Rise i={6} className="xl:absolute xl:top-[904px] xl:-ml-1"><PrismButton label="Visit NEURIS" icon="arrow" href={links.neuris} external /></Rise>}
          <p className="text-[14.5px] leading-[22px] text-[#a9c4bf] max-xl:hidden xl:absolute xl:top-[1000px]">Drag the figure to turn it</p>
        </div>

        <div role="group" aria-label="The three signals" className="flex flex-col gap-3 xl:contents">
          {SIGNALS.map((s, n) => {
            const on = sel === 3 || sel === n;
            return (
              <button key={s.title} type="button" aria-pressed={sel === n} onClick={() => setSel(sel === n ? 3 : n)} className={`group relative w-full rounded-[4px] border p-5 text-left transition-colors duration-400 xl:absolute xl:left-[calc(50%+340px)] xl:w-[min(290px,calc(50vw-400px))] xl:border-0 xl:bg-transparent xl:p-0 ${s.top} ${sel === n ? "border-line/50 bg-[#173a36]/60" : "border-line/15 bg-white/[.018]"}`}>
                <span className={`absolute top-[31px] h-px bg-[#c6efe8]/80 transition-opacity duration-400 max-xl:hidden ${s.lead} ${on ? "" : "opacity-32"}`}>
                  <i className="absolute -top-[5px] -left-[5px] size-[11px] rounded-full bg-white" />
                  <i className="absolute -top-[14px] -left-[14px] size-[29px] rounded-full border border-[#c6efe8]/60 transition-transform duration-300 group-hover:scale-125" />
                </span>
                <span className={`block font-light text-white transition-all duration-400 ease-glide ${sel === n ? "text-[34px] leading-[1.2] xl:text-[46px]" : "text-[28px] leading-[1.2] xl:text-[34px]"} ${on ? "" : "opacity-65"}`}>{s.title}</span>
                <span className={`mt-[7px] block text-[16.5px] leading-[25px] text-soft transition-opacity duration-400 ${on ? "" : "opacity-65"}`}>{s.text.split(/((?:WHO|PHQ)-\d)/).map((q, i) => (i % 2 ? <span key={q} className="whitespace-nowrap">{q}</span> : q))}</span>
              </button>
            );
          })}
          <p aria-live="polite" className="text-[15.5px] leading-[23px] text-mint xl:absolute xl:top-[1000px] xl:left-[calc(50%+340px)] xl:w-[min(300px,calc(50vw-390px))]">
            {sel === 3 ? "Read together, then cross-checked before the psychologist sees them." : "Click again to see all three together."}
          </p>
        </div>
      </div>
      </div>
    </section>
  );
}
