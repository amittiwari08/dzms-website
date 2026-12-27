/* Fine interlaced rosette, the line pattern used on banknotes and bonds. */
const LINES = Array.from({ length: 22 }, (_, k) => {
  const phase = (k / 22) * Math.PI * 2;
  let d = "";
  for (let i = 0; i <= 540; i++) {
    const t = (i / 540) * Math.PI * 2;
    const r = 265 + 95 * Math.sin(9 * t + phase) + 38 * Math.cos(18 * t - phase);
    d += `${i ? "L" : "M"}${(400 + r * Math.cos(t)).toFixed(1)} ${(400 + r * Math.sin(t)).toFixed(1)}`;
  }
  return d;
});

export default function Guilloche({ className }) {
  return (
    <svg viewBox="0 0 800 800" aria-hidden="true" className={`pointer-events-none absolute ${className}`} fill="none" stroke="currentColor" strokeWidth="0.8">
      {LINES.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}
