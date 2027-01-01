"use client";

import { useEffect, useState } from "react";
import { links } from "@/content/links";
import Dialog, { closeDialog } from "./Dialog";
import { Logo } from "./Logo";
import PrismButton from "./PrismButton";
import Target from "./Target";

const ITEMS = [["Home", "home"], ["NEURIS", "neuris"], ["Work", "work"], ["Experience", "experience"], ["Services", "services"], ["Contact", "contact"]] as const;

export default function Nav() {
  const [current, setCurrent] = useState<string>("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // the section that crosses a line a third of the way down is the current one, and Contact once its end is on the screen
    let line = "home", end = false;
    const show = () => setCurrent(end ? "contact" : line);
    const mid = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) line = e.target.id === "education" ? "services" : e.target.id;
      show();
    }, { rootMargin: "-33% 0px -66.9% 0px" });
    document.querySelectorAll("main > section").forEach(s => mid.observe(s));
    const foot = new IntersectionObserver(es => { end = es[es.length - 1].isIntersecting; show(); });
    const last = document.querySelector("#contact > .page-end");
    if (last) foot.observe(last);
    return () => { mid.disconnect(); foot.disconnect(); };
  }, []);

  const touch = links.booking ? { href: links.booking, external: true } : { href: "#contact" };

  return (
    <header className="pointer-events-none fixed top-0 right-[var(--bar,0px)] left-0 z-10 h-[84px] max-lg:pt-[env(safe-area-inset-top)] lg:h-[108px]">
      <div className="absolute inset-0 max-lg:bg-[linear-gradient(rgba(8,24,22,.97)_58%,rgba(8,24,22,.72)_76%,rgba(8,24,22,.25)_90%,rgba(8,24,22,0))] lg:bg-[linear-gradient(rgba(5,9,9,.9),rgba(5,9,9,.72)_60%,rgba(5,9,9,0))] lg:[mask-image:linear-gradient(#000_62%,#0000)] lg:backdrop-blur-[14px]" />
      <div className="relative mx-auto flex max-w-[1440px] items-start justify-between px-[clamp(16px,4.3vw,62px)] *:pointer-events-auto">
        <a href="#home" aria-label="Mehrose, back to the top" className="mt-3 flex h-11 items-center lg:mt-[25px]"><Logo className="origin-left max-lg:scale-[.82]" /></a>
        <nav aria-label="Main" className="mt-[26px] flex gap-[clamp(18px,2.806vw,40.4px)] max-lg:hidden xl:-translate-x-[11px]">
          {ITEMS.map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined} className="group relative flex h-11 items-center text-[15.5px] before:absolute before:-inset-x-2 before:inset-y-0 leading-[23px] text-[#eaf6f3]">
              <span className="-mt-[3px]">{label}</span>
              <i className="absolute inset-x-0 top-10 h-[2px] scale-x-0 bg-white opacity-0 transition duration-300 group-hover:scale-x-100 group-hover:opacity-40 group-aria-[current]:scale-x-100 group-aria-[current]:opacity-100" />
            </a>
          ))}
        </nav>
        <div className="mt-5 max-lg:hidden"><PrismButton label="Get in touch" icon="arrow" d={36} z={15} magnet {...touch} /></div>
        <div className="mt-3 lg:hidden"><PrismButton label="Open menu" icon="menu" variant="round" d={32} onClick={() => setOpen(true)} aria-haspopup="dialog" /></div>
      </div>
      {open && (
        <Dialog className="menu pointer-events-auto h-full w-full overflow-y-auto bg-[radial-gradient(120%_70%_at_90%_0,#1f5f59,#070b0b_70%)] open:animate-[swap_.3s_ease-out]" label="Menu" onClose={() => setOpen(false)}>
            <div aria-hidden="true" className="pointer-events-none fixed top-[16svh] -right-[190px] opacity-60"><Target r={230} /></div>
            <div className="relative flex min-h-full flex-col px-5 pt-[env(safe-area-inset-top)] pb-[calc(28px+env(safe-area-inset-bottom))]">
              <div className="flex items-start justify-between pt-3">
                <span className="flex h-11 items-center"><Logo className="origin-left scale-[.82]" /></span>
                <PrismButton label="Close menu" icon="close" variant="round" d={32} onClick={closeDialog} />
              </div>
              <nav aria-label="Main" className="my-auto flex flex-col py-8">
                {ITEMS.map(([label, id], i) => (
                  <a key={id} href={`#${id}`} onClick={closeDialog} aria-current={current === id ? "true" : undefined} style={{ "--i": i } as React.CSSProperties} className="rise border-t border-line/20 py-3 text-[clamp(30px,9vw,44px)] leading-tight font-light text-white aria-[current]:text-mint">{label}</a>
                ))}
              </nav>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="-ml-1" onClick={closeDialog}><PrismButton label="Get in touch" icon="arrow" d={40} z={16} {...touch} /></div>
                <a href={`mailto:${links.email}`} className="flex min-h-11 items-center text-[15.5px] text-pale">{links.email}</a>
              </div>
            </div>
        </Dialog>
      )}
    </header>
  );
}
