// Crank and connecting rod.
//   r  crank, l  rod, mm;  q  angle of the crank from the outermost position of the piston, degrees;  N  turns per minute
// Pure function. u, speed of the crank pin, m/s;  x, travel of the piston from its outermost position, mm;  v, speed of the piston, m/s;  f, angle of the rod, degrees.
export function crankPiston({ r, l, q, N }) {
  if (!([r, l, q, N].every((x) => Number.isFinite(x) && x > 0) && r < l && q < 180)) throw new RangeError('inputs out of range');
  const a = (q * Math.PI) / 180; const s = (r * Math.sin(a)) / l; const f = Math.asin(s); const w = (Math.PI * N) / 30; const u = (r * w) / 1000; return { w, u, f: (f * 180) / Math.PI, x: r * (1 - Math.cos(a)) + l * (1 - Math.cos(f)), v: u * (Math.sin(a) + Math.cos(a) * Math.tan(f)) };
}
