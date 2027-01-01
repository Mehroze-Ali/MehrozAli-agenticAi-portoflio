"use client";

import { useState } from "react";
import { projects } from "@/content/projects";
import { LogoMark } from "./Logo";
import PrismButton from "./PrismButton";
import WorkPhone from "./phone/WorkPhone";
import ProjectPanel from "./ProjectPanel";
import { Heading, Rise } from "./Rise";
import Target from "./Target";
import Visual from "./Visual";

export default function Work() {
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const p = projects[at], n = projects.length;

  return (
    <section id="work" className="relative lg:scroll-mt-6">
      <WorkPhone />
      <div className="wrap relative pt-[92px] pb-[98px] max-lg:hidden">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading text={"Eight things\nI have built"} className="text-[clamp(42px,11.5vw,60px)] leading-[1.1] tracking-[-.014em]" />
        <Rise i={1} className="relative max-w-[358px] pl-7 text-[17px] leading-[26px] text-[#a9bab7] lg:mb-[22px]"><i className="absolute top-[10px] left-0 size-3 bg-mint-2" />Agents, language and vision models, mobile and desktop apps.</Rise>
      </div>

      <div className="relative mt-[38px] overflow-hidden rounded-[4px] bg-stage max-xl:p-5 max-xl:pb-6 md:max-xl:p-8 xl:h-[660px]">
        <i className="absolute -top-[420px] -left-[300px] h-[1000px] w-[1300px] bg-[radial-gradient(closest-side,rgba(127,189,180,.85),rgba(63,130,122,.6)_40%,rgba(10,22,21,0))] max-md:-left-[420px] max-md:h-[860px] max-md:w-[900px]" />
        <i className="absolute inset-x-0 bottom-0 h-[260px] bg-[linear-gradient(rgba(5,11,10,0),rgba(5,11,10,.75))]" />
        <div className="relative flex items-center justify-between text-[14.5px] leading-[22px] text-[#dcebe8] xl:absolute xl:inset-x-[34px] xl:top-7">
          <span className="xl:w-[180px]"><LogoMark scale={0.62} className="mt-0.5" /></span>
          <span className="text-white">Project {at + 1} of {n}</span>
          <span className="xl:w-[180px] xl:text-right">{p.kind}</span>
        </div>

        <div className="xl:contents" aria-live="polite">
          <h3 key={p.id} className="swap relative mt-7 text-[clamp(34px,9.6vw,50px)] leading-[1.1] font-light tracking-[-.01em] text-white xl:absolute xl:top-[236px] xl:left-[34px] xl:mt-0 xl:w-[320px]">{p.name}</h3>
        </div>

        <div className="relative my-8 flex h-[230px] items-center justify-center sm:h-[330px] xl:absolute xl:inset-0 xl:my-0 xl:h-auto xl:pointer-events-none">
          <Target r={262} className="absolute top-1/2 left-1/2 -translate-1/2 max-xl:scale-[.7] max-sm:scale-[.5]!" />
          <i className="absolute top-1/2 left-1/2 h-[400px] w-[480px] -translate-1/2 bg-[radial-gradient(closest-side,rgba(191,245,234,.26),rgba(191,245,234,.109)_45%,rgba(191,245,234,0))]" />
          <div className="float relative flex h-[212px] w-full max-w-[460px] items-center justify-center overflow-hidden rounded-[22px] bg-[linear-gradient(rgba(13,36,34,.82),rgba(7,16,15,.9))] backdrop-blur-[14px] sm:h-[272px]">
            <Visual key={p.id} id={p.id} className="swap mb-[-.1px] scale-[.8] min-[390px]:scale-[.92] sm:scale-120" />
            <i className="edge" style={{ background: "linear-gradient(rgba(214,255,247,.75),rgba(214,255,247,.12))" }} />
          </div>
        </div>

        <div className="xl:absolute xl:top-[330px] xl:right-9 xl:left-[calc(50%+262px)]">
          <i className="absolute top-0 left-0 h-px w-[62px] bg-white/80 max-xl:hidden" />
          <i className="absolute top-0 left-[62px] h-[60px] w-px bg-white/50 max-xl:hidden" />
          <i className="absolute top-[58px] left-[56px] size-[13px] rounded-full bg-white max-xl:hidden" />
          <div className="relative xl:mt-[90px] xl:pl-[56px]">
            <h4 className="text-[20px] leading-[30px] font-medium text-white">What it does</h4>
            <p key={p.id} className="swap mt-[2px] text-[16px] leading-[24px] text-[#c3d6d2] xl:max-w-[296px]">{p.description.split(". ").pop()}</p>
          </div>
        </div>

        <div className="relative mt-7 flex flex-wrap items-center justify-between gap-2 [--bd:36px] [--bz:15px] sm:[--bd:44px] sm:[--bz:16.5px] xl:absolute xl:inset-x-8 xl:top-[568px] xl:mt-0 xl:ml-[2px]">
          <PrismButton label="How it works" icon="arrow" d="var(--bd)" z="var(--bz)" magnet onClick={() => setOpen(true)} aria-haspopup="dialog" />
          <div className="flex gap-1.5 sm:gap-2">
            <PrismButton label="Previous project" icon="left" variant="round" d="var(--bd)" onClick={() => setAt((at + n - 1) % n)} />
            <PrismButton label="Next project" icon="arrow" variant="round" d="var(--bd)" onClick={() => setAt((at + 1) % n)} />
          </div>
        </div>
      </div>

      <ul className="mt-6 flex flex-col gap-1">
        {projects.map((q, k) => {
          const on = k === at;
          return (
            <li key={q.id}>
              <button type="button" aria-pressed={on} onClick={() => setAt(k)} className={`relative grid w-full grid-cols-[1fr_auto] items-center gap-x-4 overflow-hidden rounded-[4px] border bg-white/[.018] py-3 pr-4 pl-12 text-left transition-colors duration-600 hover:border-line/30 md:h-14 md:grid-cols-[404fr_590fr_210fr] md:gap-x-0 md:py-0 md:pr-[29px] md:pl-[65px] ${on ? "border-line/50" : "border-line/[.07]"}`}>
                <i className={`absolute inset-0 bg-[linear-gradient(90deg,rgba(23,58,54,.95),rgba(13,27,26,.6))] transition-opacity duration-600 ${on ? "" : "opacity-0"}`} />
                <i className={`absolute top-1/2 left-5 -mt-1 size-2 transition-colors duration-600 md:left-[25px] ${on ? "bg-white" : "bg-mint-3/80"}`} />
                <span className={`relative text-[17px] leading-[26px] ${on ? "text-white" : "text-[#d3e4e1]"}`}>{q.name}</span>
                <span className="relative -mt-px text-[15.5px] leading-[23px] text-quiet max-md:col-span-2 max-md:row-start-2 max-md:text-[14.5px]">{q.stack.join(", ")}</span>
                <span className={`relative text-right text-[15.5px] leading-[23px] max-md:text-[13.5px] ${on ? "text-mint" : "text-quiet"}`}>{q.kind}</span>
              </button>
            </li>
          );
        })}
      </ul>
      </div>
      {open && <ProjectPanel project={p} onClose={() => setOpen(false)} />}
    </section>
  );
}
