"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { links } from "@/content/links";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import LiveCanvas from "@/figures/LiveCanvas";
import Loop from "./phone/Loop";
import PrismButton from "./PrismButton";
import ProjectPanel from "./ProjectPanel";
import { Heading } from "./Rise";
import { startWheel } from "./servicesWheel";
import "./Services.css";

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const [shown, setShown] = useState<string | null>(null);
  const project = projects.find(p => p.id === shown);

  useEffect(() => (root.current ? startWheel(root.current) : undefined), []);

  return (
    <section ref={root} id="services" aria-label="Services" className="services">
      <div className="stage">
        <LiveCanvas kind="beam" className="beam" />
        <Loop name="beam" className="lg:hidden" />
        <div className="grab" />
        <div className="side">
          <Heading text={"What I can\nbuild for you"} />
          <p>Pick a service, or type what you need and I&apos;ll turn to the right one.</p>
          <div className="find">
            <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" /><path d="M13 13L18 18" /></svg>
            <input type="search" autoComplete="off" aria-label="What do you need?" placeholder={'Try "booking" or "reels"'} />
            <div className="found" role="status" />
          </div>
          <ol className="index">{services.map(s => <li key={s.name}><button type="button">{s.name}</button></li>)}</ol>
          <p className="hint">Scroll or drag to turn. Click the front card to open it.</p>
        </div>
        <div className="ring">
          {services.map((s, i) => (
            <article key={s.name} className="card">
              <div className="half upper"><h3>{s.name}</h3><div className="tile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.icon} /></svg><i /></div></div>
              <div className="inside" id={`service-${i}`} inert hidden>
                <div className="pad">
                  <ul className="items">{s.items.map((t, k) => <li key={t} style={{ "--i": k } as CSSProperties}>{t}</li>)}</ul>
                  <div className="meta">
                    <span><b>Tools</b>{s.tools}</span>
                    {s.work && (
                      <span><b>From my work</b>{s.work === "site" ? "This website" : <button type="button" aria-haspopup="dialog" onClick={() => setShown(s.work ?? null)}>{projects.find(p => p.id === s.work)?.name}</button>}</span>
                    )}
                  </div>
                  <PrismButton label="Ask about this" icon="arrow" d={40} z={17} href={`mailto:${links.email}?subject=${encodeURIComponent(s.name)}`} />
                </div>
              </div>
              <div className="half lower"><span>{s.line}</span></div>
              <button type="button" className="cover" aria-expanded="false" aria-controls={`service-${i}`} aria-label={`${s.name}: show services`} />
            </article>
          ))}
        </div>
        <div className="turners">
          <button type="button" aria-label="Previous service"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15L12 8L19 15" /></svg></button>
          <button type="button" aria-label="Next service"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9L12 16L19 9" /></svg></button>
        </div>
      </div>
      {project && <ProjectPanel project={project} onClose={() => setShown(null)} />}
    </section>
  );
}
