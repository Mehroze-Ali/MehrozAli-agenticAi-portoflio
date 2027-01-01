"use client";

import { useState } from "react";
import { experience } from "@/content/experience";
import { DrawerButton } from "./Drawer";
import ExperiencePhone from "./phone/ExperiencePhone";
import { Heading, Rise } from "./Rise";

export default function Experience() {
  const [at, setAt] = useState(0);
  return (
    <section id="experience" className="relative lg:min-h-[960px] lg:scroll-mt-5 lg:overflow-hidden">
      <ExperiencePhone />
      <div aria-hidden="true" className="max-lg:hidden pointer-events-none absolute top-20 left-[calc(max(37.5vw,50vw-180px,424px)-1100px)] size-[1100px] max-lg:-top-[640px] max-lg:left-[calc(50vw-700px)]">
        <i className="absolute -inset-[190px] rounded-full bg-[radial-gradient(closest-side,rgba(47,143,132,0),rgba(77,179,166,.5)_70%,rgba(29,90,84,.32)_76%,rgba(10,22,21,0))]" />
        <i className="absolute inset-0 rounded-full bg-[#050908]" />
        <i style={{ borderRadius: "50%", padding: 2 }} className="edge bg-[linear-gradient(90deg,rgba(168,236,224,0),rgba(168,236,224,.25)_70%,#fff)] max-lg:bg-[linear-gradient(rgba(168,236,224,0),rgba(168,236,224,.25)_70%,#fff)]" />
      </div>
      <div className="wrap relative grid max-lg:hidden! gap-y-24 max-lg:pt-24 lg:grid-cols-[580fr_720fr]">
        <div className="lg:pt-[330px]">
          <Heading text={"Six internships\nand a startup"} className="text-[clamp(38px,10.4vw,52px)] leading-[1.12] tracking-[-.012em] lg:text-[clamp(40px,3.62vw,52px)]" />
          <Rise i={1}><p className="mt-5 max-w-[330px] text-[17px] leading-[26px] text-[#a9bab7]">From Java and frontend work in 2025 to machine learning and agents in 2026.</p></Rise>
          <Rise i={2} className="mt-12 -ml-1 max-lg:mt-8"><DrawerButton tab="cv" label="View my CV" icon="file" /></Rise>
        </div>
        <ol className="lg:pt-[130px]">
          {experience.map((e, k) => {
            const on = k === at;
            return (
              <li key={e.org} className={`relative border-t transition-colors duration-380 ${on ? "border-line/80" : "border-line/20"}`}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`job-${k}`} onClick={() => setAt(k)} className="flex min-h-[71px] w-full items-start justify-between gap-4 pt-[19px] text-left max-sm:flex-col max-sm:gap-0 max-sm:pb-4">
                    <span className={`leading-[1.24] font-light transition-all duration-380 ease-glide ${on ? "text-[28px] text-white" : "text-[21px] text-[#cfe0dd] hover:text-white"}`}>{e.org}</span>
                    <span className="shrink-0 text-[15.5px] leading-[23px] text-mint sm:mt-[5px]">{e.when}</span>
                  </button>
                </h3>
                <div id={`job-${k}`} inert={!on} className={`grid transition-[grid-template-rows,opacity,margin] duration-380 ease-glide ${on ? "grid-rows-[1fr] sm:-mt-2" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <div className="pb-6 sm:min-h-[132px] sm:pb-5">
                      <p className="text-[16.5px] leading-[25px] font-medium text-mint">{e.role}</p>
                      <p className="mt-[7px] max-w-[640px] text-[17px] leading-[26px] text-soft">{e.text}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
