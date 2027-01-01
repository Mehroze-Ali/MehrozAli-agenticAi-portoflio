"use client";

import { type KeyboardEvent, type ReactNode, createContext, useContext, useState } from "react";
import { type Certificate, certificates, moreCertificates } from "@/content/certificates";
import { cvs } from "@/content/links";
import Dialog, { closeDialog } from "./Dialog";
import type { IconName } from "./icons";
import PrismButton from "./PrismButton";
import Target from "./Target";

type Tab = "certificates" | "cv";
const TABS: [Tab, string][] = [["certificates", "Certificates"], ["cv", "CV"]];
const Open = createContext<(tab: Tab) => void>(() => {});

/** Holds the certificates and CV drawer, so any button on the page can open it. */
export function DrawerProvider({ children }: { children: ReactNode }) {
  const [tab, setTab] = useState<Tab | null>(null);
  return (
    <Open value={setTab}>
      {children}
      {tab && <Drawer tab={tab} setTab={setTab} onClose={() => setTab(null)} />}
    </Open>
  );
}

export function DrawerButton({ tab, label, icon, d, z }: { tab: Tab; label: string; icon: IconName; d?: number; z?: number }) {
  const open = useContext(Open);
  return <PrismButton label={label} icon={icon} d={d} z={z} onClick={() => open(tab)} aria-haspopup="dialog" />;
}

/** Arrow keys move between tabs, as screen reader users expect. */
const arrows = (e: KeyboardEvent<HTMLElement>) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  const all = [...e.currentTarget.querySelectorAll<HTMLElement>("[role=tab],[role=radio]")];
  const next = all[(all.indexOf(document.activeElement as HTMLElement) + step + all.length) % all.length];
  next?.focus();
  next?.click();
};

function Drawer({ tab, setTab, onClose }: { tab: Tab; setTab: (t: Tab) => void; onClose: () => void }) {
  return (
    <Dialog className="drawer" label="Certificates and CV" onClose={onClose} leave={280}>
        <div className="flex h-full flex-col">
          <i className="pointer-events-none absolute -top-40 right-0 h-[380px] w-full bg-[radial-gradient(closest-side,rgba(58,165,152,.4),rgba(58,165,152,.168)_45%,rgba(58,165,152,0))]" />
          <div className="relative flex items-center justify-between gap-4 border-b border-line/20 px-5 pt-4 pb-0 sm:px-9 sm:pt-7">
            <div role="tablist" aria-label="Certificates and CV" onKeyDown={arrows} className="flex gap-7 self-end">
              {TABS.map(([id, label]) => (
                <button key={id} type="button" role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls="drawer-body" tabIndex={tab === id ? 0 : -1} onClick={() => setTab(id)} className="relative min-h-11 pb-3 text-[clamp(22px,6vw,30px)] leading-[1.24] font-light text-quiet transition-colors duration-300 hover:text-white aria-selected:text-white">
                  {label}
                  <i className={`absolute inset-x-0 -bottom-px h-[2px] bg-white transition duration-300 ${tab === id ? "" : "scale-x-0 opacity-0"}`} />
                </button>
              ))}
            </div>
            <div className="mb-3"><PrismButton label="Close" icon="close" variant="round" d={34} onClick={closeDialog} /></div>
          </div>
          <div key={tab} id="drawer-body" role="tabpanel" aria-labelledby={`tab-${tab}`} tabIndex={0} className="swap relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 -outline-offset-4! sm:px-9 sm:py-8">
            {tab === "cv" ? <CvTab /> : <CertificatesTab />}
          </div>
        </div>
    </Dialog>
  );
}

function CertificatesTab() {
  return (
    <ul className="grid gap-[14px] sm:grid-cols-2">
      {[...moreCertificates, ...certificates].map((c, i) => <CertificateCard key={c.name} c={c} i={i} />)}
    </ul>
  );
}

function CertificateCard({ c, i }: { c: Certificate; i: number }) {
  const [preview, setPreview] = useState(false);
  return (
    <li className="rise relative flex min-h-[214px] flex-col overflow-hidden rounded-[4px] border border-line/12 bg-[#0a1312] p-6 transition-colors duration-300 hover:border-line/50" style={{ "--i": Math.min(i, 7) } as React.CSSProperties}>
      <i className="absolute -top-[150px] -left-[100px] h-[330px] w-[420px] bg-[radial-gradient(closest-side,rgba(63,130,122,.55),rgba(63,130,122,.2)_50%,rgba(12,31,29,0))]" />
      <Target r={90} className="absolute -right-10 -bottom-12 opacity-50" />
      <p className="relative flex items-center gap-3 text-[14.5px] leading-[22px] text-mint"><i className="size-2 bg-mint-3" />{c.when}</p>
      <h3 className="relative mt-3 text-[20px] leading-[1.3] text-white">{c.name}</h3>
      <p className="relative mt-1 text-[15.5px] leading-[23px] text-[#a9bab7]">{c.by}</p>
      {preview && c.embed && <iframe src={c.embed} title={`Preview: ${c.name}`} className="relative mt-4 aspect-[4/3] w-full rounded-[4px] border border-line/20" />}
      {c.link && (
        <div className="relative mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4">
          <PrismButton label="Verify" icon="arrow" variant="bare" d={30} z={15} href={c.link} external />
          {c.embed && !preview && <PrismButton label="Preview" icon="file" variant="bare" d={30} z={15} onClick={() => setPreview(true)} />}
        </div>
      )}
    </li>
  );
}

function CvTab() {
  const [at, setAt] = useState(0);
  const cv = cvs[at], path = `/cv/${cv.file}`;
  return (
    <>
      <div role="radiogroup" aria-label="Choose a CV" onKeyDown={arrows} className="flex flex-wrap gap-2">
        {cvs.map((c, k) => (
          <button key={c.file} type="button" role="radio" aria-checked={k === at} tabIndex={k === at ? 0 : -1} onClick={() => setAt(k)} className="min-h-11 rounded-full border border-line/25 bg-white/[.018] px-5 text-[15px] text-[#d3e4e1] transition-colors duration-300 hover:border-line/50 aria-checked:border-mint/70 aria-checked:bg-[linear-gradient(#2a7d74,#173a36)] aria-checked:text-white">{c.label}</button>
        ))}
      </div>
      <div className="mt-5 -ml-1 flex flex-wrap gap-3">
        <PrismButton label={`Download ${cv.label} CV`} icon="download" href={`${path}.pdf`} download />
      </div>
      <div key={cv.file} className="swap mt-6 flex flex-col gap-4">
        {Array.from({ length: cv.pages }, (_, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- fixed-size previews, loaded only when the drawer opens
          <img key={i} src={`${path}-${i + 1}.webp`} width={cv.width} height={cv.height} loading={i ? "lazy" : "eager"} alt={`${cv.label} CV, page ${i + 1} of ${cv.pages}`} className="h-auto w-full rounded-[4px] bg-white" />
        ))}
      </div>
    </>
  );
}
