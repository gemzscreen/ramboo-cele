// Crank and connecting rod through a whole turn.
//   r  crank, l  rod, mm;  q  angle from the outermost position of the piston, degrees;  N  turns per minute
// Pure function. u, speed of the crank pin, m/s;  x, travel, mm;  v, speed of the piston, m/s, positive toward the crank;  f, angle of the rod, degrees;  mean, mean speed of the piston, m/s;  top, its largest speed, m/s.
export function crankTurn({ r, l, q, N }) {
  if (!([r, l, N].every((x) => Number.isFinite(x) && x > 0) && r < l && Number.isFinite(q))) throw new RangeError('inputs out of range');
  const u = (r * Math.PI * N) / 30000; const speed = (a) => { const f = Math.asin((r * Math.sin(a)) / l); return u * (Math.sin(a) + Math.cos(a) * Math.tan(f)); };
  const a = (q * Math.PI) / 180; const f = Math.asin((r * Math.sin(a)) / l); let top = 0; for (let i = 0; i <= 720; i++) top = Math.max(top, speed((i * Math.PI) / 720));
  return { u, f: (f * 180) / Math.PI, x: r * (1 - Math.cos(a)) + l * (1 - Math.cos(f)), v: speed(a), mean: (4 * r * N) / 60000, top };
}
