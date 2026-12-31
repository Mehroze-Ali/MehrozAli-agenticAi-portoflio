"use client";

import type { MouseEventHandler, PointerEvent, ReactNode } from "react";
import { ICON, type IconName } from "./icons";
import Magnet from "./reactbits/Magnet";

type Props = {
  label: string;
  icon: IconName;
  /** pill shows the label on glass, round is the icon alone, bare has no glass */
  variant?: "pill" | "round" | "bare";
  /** lens diameter and text size in px */
  d?: number | string;
  z?: number | string;
  magnet?: boolean;
  className?: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  onClick?: MouseEventHandler;
  "aria-haspopup"?: "dialog";
};

export default function PrismButton({ label, icon, variant = "pill", d = 44, z = 16.5, magnet, className = "", href, external, download, onClick, ...aria }: Props) {
  const inner: ReactNode = (
    <>
      <i className="rim" />
      <span className="lens" style={{ width: d, height: d }} aria-hidden="true">
        <i className="fire glow" /><i className="fire" /><i className="fire two" /><i className="cap" />
        <svg viewBox="0 0 24 24"><path d={ICON[icon]} /></svg>
      </span>
      {variant !== "round" && <b>{label}</b>}
    </>
  );
  const shared = {
    className: `prism ${variant === "pill" ? "" : variant} ${className}`,
    style: { fontSize: z },
    "aria-label": variant === "round" ? label : undefined,
    onClick,
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const b = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--px", ((e.clientX - b.left) / b.width) * 100 + "%");
    },
    ...aria,
  };
  const el = href ? (
    <a {...shared} href={href} download={download} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>{inner}</a>
  ) : (
    <button type="button" {...shared}>{inner}</button>
  );
  return magnet ? <Magnet padding={24} magnetStrength={14} maxOffset={5}>{el}</Magnet> : el;
}
