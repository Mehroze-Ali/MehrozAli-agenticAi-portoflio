/* The small project pictures, drawn on a 340 by 200 board. */
import type { CSSProperties, ReactNode } from "react";

const abs = (x: number, y: number, w?: number, h?: number, more?: CSSProperties): CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h, ...more });
const EDGE = "linear-gradient(rgba(127,184,176,.9),#27312f)";

function Bubble({ x, y, on, children, align }: { x: number; y: number; on?: boolean; children: string; align?: "right" | "mid" }) {
  const shift = align === "right" ? "translateX(-100%)" : align === "mid" ? "translateX(-50%)" : undefined;
  return (
    <span className="rounded-full px-4 py-[9px] text-[14px] leading-[21px] font-medium whitespace-nowrap text-white" style={abs(x, y, undefined, undefined, { transform: shift, background: on ? "linear-gradient(#6cd0c1,#2a7d74)" : "linear-gradient(rgba(20,33,31,.92),rgba(11,17,16,.92))" })}>
      {children}
      <i className="edge" style={{ background: EDGE }} />
    </span>
  );
}

function Wave({ x, y, n, w, h, color, hot }: { x: number; y: number; n: number; w: number; h: number; color: string; hot?: [number, number] }) {
  return Array.from({ length: n }, (_, i) => {
    const k = Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37 + 0.6)) * 0.85 + 0.15, hh = +(h * k).toFixed(2), on = hot && i >= hot[0] && i <= hot[1];
    return <i key={i} style={abs(+(x + (i * w) / n).toFixed(2), +(y + (h - hh) / 2).toFixed(2), +((w / n) * 0.45).toFixed(2), hh, { borderRadius: 3, background: on ? "#fff" : color, opacity: on ? 1 : 0.75 })} />;
  });
}

const fade = (from: string, to: string) => `linear-gradient(${from},${to})`;

const BOARDS: Record<string, () => ReactNode> = {
  "shopify-store-agent": () => (
    <>
      <Bubble x={324} y={14} on align="right">How is revenue this week?</Bubble>
      <Bubble x={16} y={66}>Up on last week.</Bubble>
      {[30, 46, 40, 62, 74, 58, 84].map((h, i) => <i key={i} style={abs(170 + i * 22, 186 - h, 14, h, { borderRadius: 4, background: fade("#3aa598", "rgba(58,165,152,.15)") })} />)}
      <i style={abs(166, 187, 158, 1.5, { background: "rgba(147,165,162,.3)" })} />
    </>
  ),
  "whatsapp-booking-agent": () => (
    <>
      {Array.from({ length: 28 }, (_, i) => (
        <i key={i} style={abs(18 + (i % 7) * 44, 12 + Math.floor(i / 7) * 44, 38, 38, { borderRadius: 9, background: i === 17 ? fade("#8fe3d5", "#2a7d74") : "rgba(255,255,255,.07)", boxShadow: `inset 0 0 0 1.2px rgba(255,255,255,${i === 17 ? 0.7 : 0.16})` })} />
      ))}
      <Bubble x={150} y={146} on>Thu, 4 pm</Bubble>
    </>
  ),
  "support-voice-agent": () => (
    <>
      <Wave x={30} y={20} n={34} w={280} h={90} color="#e3f4f1" />
      <Bubble x={34} y={142} on>Answered</Bubble>
      <Bubble x={156} y={142}>Sent to a person</Bubble>
    </>
  ),
  "tickettriage-ai": () =>
    [["Refund", "upset"], ["Question", "calm"], ["Bug", "worried"]].map(([a, b], i) => (
      <div key={a} className="text-[14px] leading-[21px]" style={abs(20 + i * 10, 16 + i * 58, 280, 48, { borderRadius: 10, background: "#13211f", boxShadow: "inset 0 0 0 1.2px rgba(255,255,255,.14)" })}>
        <i style={abs(16, 18, 96 - i * 14, 5, { borderRadius: 3, background: "rgba(147,165,162,.7)" })} />
        <i style={abs(16, 28, 64, 5, { borderRadius: 3, background: "rgba(147,165,162,.35)" })} />
        <span className="font-medium text-pale" style={abs(134, 14)}>{a}</span>
        <span className="text-mint" style={abs(214, 14)}>{b}</span>
      </div>
    )),
  "audiotracer-ai": () => (
    <>
      <Wave x={20} y={20} n={42} w={304} h={84} color="#3aa598" hot={[17, 24]} />
      <i style={abs(139, 12, 62, 100, { borderRadius: 10, background: "rgba(58,165,152,.14)", boxShadow: "inset 0 0 0 1.2px rgba(227,244,241,.9)" })} />
      <i style={abs(169, 112, 1.5, 28, { background: "#e3f4f1" })} />
      <Bubble x={170} y={140} on align="mid">Closest in meaning</Bubble>
    </>
  ),
  "urban-issues-classifier": () => (
    <>
      <div style={abs(80, 8, 150, 240, { borderRadius: 22, overflow: "hidden", background: fade("#1c3532", "#0b1312") })}>
        <i style={abs(0, 96, 150, 150, { background: "rgba(255,255,255,.05)" })} />
        <i style={abs(44, 98, 62, 28, { borderRadius: "50%", background: "#050508", boxShadow: "inset 0 0 0 1.2px rgba(147,165,162,.5)" })} />
        <i style={abs(30, 72, 90, 76, { borderRadius: 8, boxShadow: "inset 0 0 0 2px #8fe3d5" })} />
        <i style={abs(0, 150, 150, 45, { background: fade("rgba(15,26,25,0)", "#0f1a19") })} />
        <i style={abs(0, 193, 150, 50, { background: "#0f1a19" })} />
        <i className="edge" style={{ background: "rgba(227,244,241,.5)" }} />
      </div>
      <Bubble x={196} y={40} on>Pothole</Bubble>
    </>
  ),
  "enterprise-erp-system": () => (
    <>
      {[80, 104, 70, 92].map((w, i) => (
        <span key={i}>
          <i style={abs(20, 26 + i * 40, 8, 8, { borderRadius: "50%", background: i === 1 ? "#3aa598" : "#93a5a2" })} />
          <i style={abs(40, 27 + i * 40, w, 6, { borderRadius: 3, background: "#e3f4f1", opacity: i === 1 ? 1 : 0.4 })} />
        </span>
      ))}
      {[50, 86, 66, 120, 98, 140].map((h, i) => <i key={h} style={abs(180 + i * 25, 178 - h, 15, h, { borderRadius: 4, background: fade(i === 5 ? "#fff" : "#3aa598", "rgba(58,165,152,.1)") })} />)}
      <i style={abs(176, 180, 150, 1.5, { background: "rgba(147,165,162,.4)" })} />
    </>
  ),
  "venture-car-renting": () => (
    <>
      <i style={abs(0, 0, 340, 200, { background: "repeating-linear-gradient(rgba(255,255,255,.05) 0 1px,transparent 1px 40px),repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 1px,transparent 1px 42px)" })} />
      <svg width="260" height="114" viewBox="0 0 260 114" fill="none" style={abs(30, 40, undefined, undefined, { overflow: "visible" })}>
        <linearGradient id="route" gradientUnits="userSpaceOnUse" x2="260"><stop stopColor="#3aa598" /><stop offset="1" stopColor="#fff" /></linearGradient>
        <path d="M0 110C60 110 50 30 120 40C190 50 170 120 260 0" stroke="url(#route)" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <i style={abs(21, 141, 18, 18, { borderRadius: "50%", background: "#070b0b", boxShadow: "inset 0 0 0 4px #3aa598" })} />
      <i style={abs(280, 30, 20, 20, { borderRadius: "50%", background: "#fff" })} />
      <Bubble x={218} y={144} on>Reserve</Bubble>
    </>
  ),
};

export default function Visual({ id, className = "", style }: { id: string; className?: string; style?: CSSProperties }) {
  return (
    <div aria-hidden="true" className={`relative h-[200px] w-[340px] shrink-0 overflow-hidden ${className}`} style={style}>
      {BOARDS[id]?.()}
    </div>
  );
}
