import { useId } from "react";

const LETTERS: Record<string, [number, string]> = {
  M: [15, "M0 14L0 0L7.5 10L15 0L15 14"],
  E: [11, "M0 0L11 0M0 7L9.5 7M0 14L11 14"],
  H: [13, "M0 0L0 14M13 0L13 14M0 7L13 7"],
  R: [12, "M0 14L0 0L7 0C12.6 0 12.6 8 7 8L3 8M7 8L12 14"],
  O: [15, "M7.5 0C17.5 0 17.5 14 7.5 14C-2.5 14 -2.5 0 7.5 0Z"],
  S: [11, "M11 1.4C9 0 7 0 5.4 0C-1.4 0 -1.4 6 5.4 7C12.6 8 12.6 14 5.4 14C3.4 14 1.6 13.8 0 12.4"],
};
const WORD = [..."MEHROSE"].reduce<{ x: number; d: string }[]>((all, c, i, w) => {
  const x = i ? all[i - 1].x + LETTERS[w[i - 1]][0] + 11 : 52;
  return [...all, { x, d: LETTERS[c][1] }];
}, []);

function Strands() {
  const id = useId();
  return (
    <>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x2="0" y2="28">
        <stop stopColor="#fff" /><stop offset="1" stopColor="#7fd9cb" />
      </linearGradient>
      <path d="M2 27C3 8 9 -4 14.5 15C16 20 17 20 18.5 15C22 2 28 4 30 22" stroke={`url(#${id})`} strokeWidth="3.1" />
      <path d="M8 27C9 18 11 14 13.5 21C15.5 27 18 27 20 21C22 15 24 17 25 25" stroke="#7fd9cb" strokeOpacity=".55" strokeWidth="1.3" />
      <circle cx="29.8" cy="3.3" r="2.3" fill="#fff" />
    </>
  );
}

export function LogoMark({ scale = 1, className = "" }: { scale?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={34 * scale} height={30 * scale} viewBox="0 0 34 30" fill="none" strokeLinecap="round" strokeLinejoin="round" className={`overflow-visible ${className}`}>
      <Strands />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="214" height="30" viewBox="0 0 214 30" fill="none" strokeLinecap="round" strokeLinejoin="round" className={`overflow-visible ${className}`}>
      <Strands />
      {WORD.map(({ x, d }) => <path key={x} d={d} transform={`translate(${x} 8)`} stroke="#f2fbf9" strokeWidth="1.55" />)}
    </svg>
  );
}
