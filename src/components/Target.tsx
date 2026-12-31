/* Measuring circles with a slowly turning ring of ticks. */
const round = (n: number) => +n.toFixed(2);

export default function Target({ r, className = "" }: { r: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={r * 2} height={r * 2} viewBox={`0 0 ${r * 2} ${r * 2}`} fill="none" className={`pointer-events-none overflow-visible ${className}`}>
      {[[1, 0.34], [0.78, 0.22], [0.5, 0.3]].map(([k, a]) => <circle key={k} cx={r} cy={r} r={r * k - 0.5} stroke="#c6efe8" strokeOpacity={a} />)}
      <path d={`M0 ${r + 0.5}H${r * 2}M${r + 0.5} 0V${r * 2}`} stroke="#c6efe8" strokeOpacity=".22" />
      <g className="spin" style={{ transformOrigin: `${r}px ${r}px` }}>
        {[0, 1, 2, 3].map(i => { const a = (i * Math.PI) / 2 + 0.6; return <circle key={i} cx={round(r + Math.cos(a) * r)} cy={round(r + Math.sin(a) * r)} r="3" fill="#fff" />; })}
        {Array.from({ length: 40 }, (_, i) => { const a = (i * Math.PI) / 20, q = r * 0.78; return <circle key={i} cx={round(r + Math.cos(a) * q)} cy={round(r + Math.sin(a) * q)} r="1" fill="#fff" fillOpacity=".5" />; })}
      </g>
    </svg>
  );
}
