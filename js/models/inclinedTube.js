// Well with an inclined tube that measures a small air pressure.
//   q  slope of the tube, degrees;  L  reading along the tube, mm;  d  tube, D  well, mm;  s  specific gravity of the oil;  u  pressure wanted for 1 mm, Pa
// Pure function. p, pressure, Pa;  er, part of it that comes from the fall in the well, percent;  qn, slope for u, degrees.
export function inclinedTube({ q, L, d, D, s, u }) {
  if (!([q, L, d, D, s, u].every((x) => Number.isFinite(x) && x > 0) && q < 90 && d < D)) throw new RangeError('inputs out of range');
  const g = 9.81 * s; const a = (d / D) ** 2; const S = Math.sin((q * Math.PI) / 180); const x = u / g - a; if (x <= 0 || x >= 1) throw new RangeError('no such slope'); return { g, a, S, p: g * L * (S + a), er: (100 * a) / (S + a), xn: x, qn: (Math.asin(x) * 180) / Math.PI };
}
