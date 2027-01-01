import type { CSSProperties } from "react";
import LiveCanvas from "@/figures/LiveCanvas";
import PrismButton from "./PrismButton";
import SplitText from "./reactbits/SplitText";

const i = (n: number) => ({ "--i": n }) as CSSProperties;
const ITEMS = [
  ["AI agents", "M12 2.5L14 10L21.5 12L14 14L12 21.5L10 14L2.5 12L10 10Z"],
  ["Machine learning", "M12 3L21 8L12 13L3 8ZM3 12.5L12 17.5L21 12.5M3 17L12 22L21 17"],
  ["Mobile and web apps", "M13.5 2L5 13.5H11L10 22L19 10H12.5Z"],
];

export default function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="relative overflow-hidden max-lg:h-[max(100svh,560px)] lg:h-[clamp(900px,100svh,1080px)]">
      <picture className="pointer-events-none max-lg:hidden">
        <source media="(width >= 1024px)" srcSet="/hand.webp" />
        <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="" decoding="async" fetchPriority="low" className="absolute top-1/2 left-1/2 h-full w-auto max-w-none -translate-1/2 max-[1440px]:h-[62.5vw]" />
      </picture>
      <LiveCanvas kind="hand" className="absolute inset-0" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[calc(50%+40px)] bg-[linear-gradient(90deg,rgba(5,9,9,.55),rgba(5,9,9,.25)_60%,rgba(5,9,9,0))] max-lg:hidden" />
      <div className="pointer-events-none absolute top-[120px] left-[calc(50%+290px)] h-[440px] w-[620px] bg-[radial-gradient(closest-side,rgba(4,16,15,.78),rgba(4,16,15,.6)_55%,rgba(4,16,15,0))] max-lg:hidden" />

      <i className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-[linear-gradient(rgba(5,15,14,0),rgba(5,15,14,.8)_42%,rgba(5,15,14,.62))] lg:hidden" />

      <div className="wrap pointer-events-none relative flex h-full flex-col *:pointer-events-auto max-lg:pt-[calc(66px+env(safe-area-inset-top))] max-lg:pb-[calc(18px+env(safe-area-inset-bottom))]">
        <div className="lg:pt-[222px]">
          <p className="rise flex items-center gap-4 text-[clamp(11px,3vw,13.5px)] leading-5 tracking-[.16em] text-[#b9d8d3]"><i className="h-[1.5px] w-[38px] shrink-0 bg-line/80 max-sm:w-6" />AI ENGINEER, CO-FOUNDER OF NEURIS</p>
          <h1 aria-label="Mehrose Ali" className="mt-2 -ml-2 max-lg:mt-1 max-lg:flex max-lg:gap-[.24em] max-lg:whitespace-nowrap text-[clamp(50px,14.6vw,104px)] leading-[1.06] font-light tracking-[-.032em] max-lg:-ml-1 lg:text-[clamp(94px,9.167vw,132px)]">
            <span aria-hidden="true" className="contents">
            <SplitText tag="span" text="Mehrose" splitType="chars" effect="wave" ease="power3.out" duration={0.9} delay={45} trigger="load" textAlign="left" className="name-gradient block! pb-[.08em] tracking-[-.0345em] text-white" />{" "}
            <span className="rise -mt-[.125em] max-lg:mt-[-.02em] block w-fit bg-[linear-gradient(90deg,#5cc4b5,#d6fff7)] bg-clip-text pr-[.05em] leading-[1.1] text-transparent" style={i(4)}>Ali</span>
            </span>
          </h1>
          <p className="mt-[21px] max-w-[400px] max-lg:text-[#dcebe8] max-lg:mt-1 max-lg:md:max-w-[460px] lg:max-xl:max-w-[340px] text-[clamp(16px,4.3vw,22px)] lg:text-[20px] leading-[1.5]">I build AI agents and machine learning systems that read, listen and take action.</p>
          <div className="rise mt-[38px] -ml-1 flex flex-wrap items-center gap-x-[26px] gap-y-3 max-lg:mt-5 max-lg:flex-nowrap max-lg:gap-x-2.5 max-lg:[--bd:clamp(32px,9.2vw,44px)] max-lg:[--bz:clamp(13.5px,3.85vw,17px)] max-lg:[--s:.8px]" style={i(5)}>
            <PrismButton label="See my work" icon="arrow" d="var(--bd,44px)" z="var(--bz,16.5px)" href="#work" magnet />
            <PrismButton label="How NEURIS works" icon="play" variant="bare" d="var(--bd,44px)" z="var(--bz,16.5px)" href="#neuris" />
          </div>
        </div>

        <div data-figure-slot aria-hidden="true" className="slot -order-1 -mx-[clamp(20px,4.861vw,70px)] mb-1 min-h-0 flex-1 lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element -- still picture behind the canvas, already sized */}
          <img src="/hand.webp" alt="" width={2000} height={900} decoding="async" />
        </div>

        <ul className="top-[262px] right-[clamp(20px,2.78vw,40px)] flex max-lg:mt-5 max-lg:grid max-lg:grid-cols-[1fr_1.35fr_1.55fr] max-lg:border-t max-lg:border-line/30 lg:absolute lg:w-[220px] lg:flex-col">
          {ITEMS.map(([label, d], n) => (
            <li key={label} className="rise relative flex h-[50px] items-start gap-4 text-[15.5px] leading-[23px] text-[#eaf6f3] max-lg:h-auto max-lg:pt-2.5 max-lg:text-[clamp(12px,3.35vw,16px)] lg:h-[72px]" style={i(n + 6)}>
              <svg aria-hidden="true" className="max-lg:hidden" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dff7f2" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
              {/* a small tick on the measuring line above */}
              <i className="absolute -top-[4px] left-0 size-[7px] rounded-full bg-white lg:hidden" />
              <span className="mt-px whitespace-nowrap">{label}</span>
              {n < 2 && <i className="absolute top-12 left-0 h-px w-[130px] bg-[linear-gradient(90deg,rgba(168,236,224,.55),rgba(168,236,224,0))] max-lg:hidden" />}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between text-[12.5px] leading-[19px] tracking-[.18em] text-[#b9d8d3] max-lg:hidden lg:mt-auto lg:mb-16">
          <a href="#neuris" className="flex h-11 items-center gap-[18px]">
            <span className="relative h-9 w-[22px] rounded-[11px] border-[1.4px] border-white/75"><i className="wheel absolute top-[6.6px] left-[8.6px] h-2 w-[2px] rounded-[1px] bg-white" /></span>
            SCROLL DOWN
            <i className="-ml-[5px] h-px w-[34px] bg-white/50" />
          </a>
          <p className="flex items-center gap-4 lg:-mr-[2px]">WAH CANTT, PAKISTAN<i className="h-px w-[34px] bg-white/50" /></p>
        </div>
      </div>
    </section>
  );
}
