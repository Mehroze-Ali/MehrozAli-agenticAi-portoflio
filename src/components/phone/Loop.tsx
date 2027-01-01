"use client";

import { type CSSProperties, useEffect, useRef } from "react";

/* A light figure on phones and tablets: a recorded 12 second loop of the same drawing the computer version makes live.
   The phone's video chip plays it, so it costs almost nothing while the page scrolls. The still picture shows until the
   first frame, and stays if the phone will not play (Low Power Mode, reduced motion, data saving). */
export default function Loop({ name, className = "", style }: { name: "hand" | "column" | "beam"; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || saving || matchMedia("(width >= 1024px), (prefers-reduced-motion: reduce)").matches) return;
    const off = new AbortController();
    let seen = false;
    const sync = () => {
      if (!seen || document.hidden) return v.pause();
      if (!v.src) v.src = `/loops/${name}.mp4`;
      v.play().catch(() => {});
    };
    const io = new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; sync(); });
    io.observe(v);
    document.addEventListener("visibilitychange", sync, { signal: off.signal });
    // some phones only allow playing after the first touch
    addEventListener("touchend", sync, { signal: off.signal, once: true, passive: true });
    return () => {
      io.disconnect();
      off.abort();
      v.pause();
      // hand the decoder and its memory back
      v.removeAttribute("src");
      v.load();
    };
  }, [name]);

  return <video ref={ref} poster={`/loops/${name}.webp`} muted loop playsInline disablePictureInPicture disableRemotePlayback preload="none" tabIndex={-1} aria-hidden="true" className={`loop ${className}`} style={style} />;
}
