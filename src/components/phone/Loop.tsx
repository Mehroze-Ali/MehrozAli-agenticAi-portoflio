"use client";

import { type CSSProperties, useEffect, useRef } from "react";

const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

/* A light figure on phones and tablets: a recorded 12 second loop of the same drawing the computer version makes live.
   The phone's video chip plays it, so it costs almost nothing while the page scrolls. The sharp still picture lies under it
   and is all there is when the phone will not play (Low Power Mode), on weak phones, with data saving or reduced motion. */
export default function Loop({ name, className = "", style }: { name: "hand" | "column" | "beam"; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box || "weak" in document.documentElement.dataset || matchMedia("(width >= 1024px), (prefers-reduced-motion: reduce)").matches) return;
    const off = new AbortController();
    let v: HTMLVideoElement | null = null, seen = false, timer = 0;
    const drop = () => {
      if (!v) return;
      v.pause();
      // hand the decoder and its memory back
      v.removeAttribute("src");
      v.load();
      v.remove();
      v = null;
    };
    const make = () => {
      const el = document.createElement("video");
      el.muted = el.loop = el.playsInline = el.disableRemotePlayback = el.disablePictureInPicture = true;
      el.tabIndex = -1;
      el.addEventListener("playing", () => el.classList.add("is-on"), { once: true });
      el.src = `/loops/${name}.mp4`;
      box.append(el);
      return el;
    };
    const sync = () => {
      clearTimeout(timer);
      if (!seen || document.hidden) {
        v?.pause();
        // far away for a while: let it go completely
        timer = window.setTimeout(drop, 4000);
        return;
      }
      if (document.readyState !== "complete") return;
      v ??= make();
      v.play().catch(() => {});
    };
    const io = new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; sync(); }, { rootMargin: "-10% 0px" });
    io.observe(box);
    document.addEventListener("visibilitychange", sync, { signal: off.signal });
    addEventListener("load", () => { timer = window.setTimeout(sync, 300); }, { signal: off.signal, once: true });
    // some phones only allow playing after the first touch
    addEventListener("touchend", sync, { signal: off.signal, once: true, passive: true });
    return () => {
      io.disconnect();
      off.abort();
      clearTimeout(timer);
      drop();
    };
  }, [name]);

  return (
    <div ref={ref} aria-hidden="true" className={`loop ${className}`} style={style}>
      <picture>
        <source media="(width < 1024px)" srcSet={`/loops/${name}.webp`} />
        <img src={BLANK} alt="" decoding="async" {...(name === "hand" ? { fetchPriority: "high" } : { loading: "lazy" })} />
      </picture>
    </div>
  );
}
