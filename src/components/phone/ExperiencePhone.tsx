"use client";

import { useState } from "react";
import { experience } from "@/content/experience";
import { DrawerButton } from "../Drawer";
import { Heading, Rise } from "../Rise";

const FIRST = 4;

export default function ExperiencePhone() {
  const [at, setAt] = useState(0);
  const [all, setAll] = useState(false);
  return (
    <div className="relative overflow-clip pt-[84px] pb-9 lg:hidden">
      <div className="wrap relative z-[1]">
        <Heading text={"Six internships\nand a startup"} className="text-[clamp(38px,10.4vw,56px)] leading-[1.1] tracking-[-.012em]" />
        <Rise i={1}><p className="mt-3 max-w-[330px] text-[16px] leading-[24px] text-pale">From Java and frontend work in 2025 to machine learning and agents in 2026.</p></Rise>
      </div>
      <div aria-hidden="true" className="horizon"><i /></div>
      <ol className="wrap jobs">
        {(all ? experience : experience.slice(0, FIRST)).map((e, k) => {
          const on = k === at;
          return (
            <li key={e.org} data-on={on} className={k >= FIRST ? "rise" : ""}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`phone-job-${k}`} onClick={() => setAt(on ? -1 : k)}>
                  <span>{e.org}</span><span>{e.when}</span>
                </button>
              </h3>
              <div id={`phone-job-${k}`} inert={!on} className="more">
                <div className="overflow-hidden">
                  <p className="text-[15.5px] leading-[22px] font-medium text-mint">{e.role}</p>
                  <p className="mt-1 max-w-[600px] pb-5 text-[16px] leading-[24px] text-body">{e.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="wrap relative mt-4 flex items-center justify-between gap-4">
        <div className="-ml-1"><DrawerButton tab="cv" label="View my CV" icon="file" d={38} z={15.5} /></div>
        <button type="button" aria-expanded={all} onClick={() => { setAll(!all); if (all && at >= FIRST) setAt(0); }} className="textlink">{all ? "Show fewer" : `Show all ${experience.length}`}</button>
      </div>
    </div>
  );
}
