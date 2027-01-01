"use client";

import { type CSSProperties, useState } from "react";
import { links, projectLinks } from "@/content/links";
import type { Project } from "@/content/projects";
import Dialog, { closeDialog } from "./Dialog";
import PrismButton from "./PrismButton";
import Visual from "./Visual";

/** n design pixels; the panel scales with the window on large screens */
const u = (n: number) => `calc(${n} * var(--u))`;
const vars = (o: Record<string, string>) => o as CSSProperties;

export default function ProjectPanel({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const [playing, setPlaying] = useState(false);
  const { github, demo, video } = projectLinks[p.id] ?? {};
  return (
    <Dialog className="panel" label={p.name} onClose={onClose}>
        <div data-outside className="relative flex min-h-full items-center justify-center p-4 lg:p-0">
          <i className="pointer-events-none absolute top-0 left-1/2 h-[45vh] w-full -translate-x-1/2 lg:top-[calc(50%-580*var(--u))] lg:h-[calc(520*var(--u))] lg:w-[calc(920*var(--u))] bg-[radial-gradient(closest-side,rgba(58,165,152,.4),rgba(58,165,152,.168)_45%,rgba(58,165,152,0))]" />
          <div className="relative w-full max-w-[640px] rounded-[12px] bg-[linear-gradient(#0f1b1a,#0a100f)] p-5 pt-7 shadow-[inset_0_6px_22px_rgba(58,165,152,.38)] sm:p-9 lg:h-[calc(640*var(--u))] lg:w-[calc(1100*var(--u))] lg:max-w-none lg:p-[calc(56*var(--u))]">
            <i className="edge" style={{ background: "linear-gradient(rgba(58,165,152,.95),rgba(44,93,88,.75) 50%,#26302f)" }} />
            <div className="lg:flex lg:h-[calc(316*var(--u))] lg:justify-between">
              <div className="lg:w-[calc(520*var(--u))]">
                <h2 className="text-[30px] leading-[1.24] font-light text-pale lg:text-[length:calc(38*var(--u))]">{p.name}</h2>
                <p className="mt-3 text-[17px] leading-[1.5] text-[#a9bab7] lg:mt-[calc(16*var(--u))] lg:max-w-[calc(480*var(--u))] lg:text-[length:calc(19*var(--u))]">{p.description}</p>
                <h3 className="mt-6 text-[15px] leading-[1.5] font-medium text-mint-3 lg:mt-[calc(34*var(--u))] lg:text-[length:calc(15*var(--u))]">Built with</h3>
                <ul className="mt-2 flex flex-wrap gap-2 lg:mt-[calc(9*var(--u))] lg:gap-[calc(8*var(--u))]">
                  {p.stack.map(s => (
                    <li key={s} className="relative rounded-full bg-[linear-gradient(rgba(20,33,31,.92),rgba(11,17,16,.92))] px-4 py-[9px] text-[13.5px] leading-[20px] font-medium text-white lg:px-[calc(16*var(--u))] lg:py-[calc(9*var(--u))] lg:text-[length:calc(13.5*var(--u))] lg:leading-[calc(20*var(--u))]">{s}<i className="edge" style={{ background: "linear-gradient(rgba(127,184,176,.9),#27312f)" }} /></li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-7 flex h-[240px] items-center justify-center overflow-hidden rounded-[8px] bg-[linear-gradient(#12312e,#0a1211)] shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)] lg:mt-0 lg:h-full lg:w-[calc(424*var(--u))]">
                {playing ? (
                  <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1&rel=0`} title={`Demo video: ${p.name}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
                ) : (
                  <>
                    <i className="absolute -top-[80%] left-0 h-[127%] w-full bg-[radial-gradient(closest-side,rgba(58,165,152,.5),rgba(58,165,152,.21)_45%,rgba(58,165,152,0))] lg:-top-[63%] lg:-left-[21%] lg:w-[142%]" />
                    <Visual id={p.id} className="scale-[.86] sm:scale-100 lg:scale-[calc(tan(atan2(var(--u),1px)))]" />
                    {video && <div className="absolute top-3 left-3 max-lg:hidden lg:top-auto lg:bottom-[calc(12*var(--u))] lg:left-[calc(12*var(--u))]"><PrismButton label="Watch the demo" icon="play" d={30} z={14} onClick={() => setPlaying(true)} /></div>}
                  </>
                )}
              </div>
              {video && !playing && <div className="mt-3 -ml-1 lg:hidden"><PrismButton label="Watch the demo" icon="play" d={34} z={15} onClick={() => setPlaying(true)} /></div>}
            </div>
            <div className="relative mt-9 lg:mt-[calc(62*var(--u))]">
              <h3 className="sr-only">How it works</h3>
              <i className="absolute max-lg:top-2 max-lg:bottom-4 max-lg:left-[6px] max-lg:w-px max-lg:bg-teal/60 lg:inset-x-0 lg:top-[calc(6*var(--u))] lg:h-[1.2px] lg:bg-[linear-gradient(90deg,#3aa598,rgba(58,165,152,.15))]" />
              <ol className="relative flex flex-col gap-5 lg:grid lg:h-[calc(94*var(--u))] lg:grid-cols-[repeat(4,calc(252*var(--u)))] lg:gap-0">
                {p.steps.map((s, i) => (
                  <li key={s} className="relative pl-8 text-[17px] leading-[1.4] font-medium text-white lg:pt-[calc(30*var(--u))] lg:pl-0 lg:text-[length:calc(18*var(--u))]">
                    <i className={`absolute top-[5px] left-0 size-[13px] rounded-full lg:top-0 lg:size-[calc(13*var(--u))] ${i === 3 ? "bg-white" : "bg-mint-3"}`} />
                    <span className="block lg:w-[calc(216*var(--u))]">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-[calc(20*var(--u))] lg:-ml-[calc(4*var(--u))] lg:gap-[calc(14*var(--u))]" style={vars({ "--d": u(44), "--z": u(16.5), "--s": "var(--u)" })}>
              <PrismButton label="Close" icon="close" d="var(--d)" z="var(--z)" onClick={closeDialog} />
              <PrismButton label="See it on GitHub" icon="code" d="var(--d)" z="var(--z)" href={github ?? links.github} external />
              {demo && <PrismButton label="Live demo" icon="arrow" d="var(--d)" z="var(--z)" href={demo} external />}
            </div>
          </div>
        </div>
    </Dialog>
  );
}
