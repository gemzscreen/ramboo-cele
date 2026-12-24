// Heat lost through the insulation around a hot pipe; the outside of the insulation is at a known temperature.
//   d  pipe, t  insulation, mm;  k  W/(m K);  T1, T2  inside and outside of the insulation, degrees C;  L  length, m
// Pure function. r1, r2, mm;  q, W per m;  Q, kW.
export function laggedPipe({ d, t, k, T1, T2, L }) {
  if (!([d, t, k, T1, T2, L].every((x) => Number.isFinite(x) && x > 0) && T1 > T2)) throw new RangeError('inputs out of range');
  const r1 = d / 2; const r2 = r1 + t; const q = (2 * Math.PI * k * (T1 - T2)) / Math.log(r2 / r1); return { r1, r2, q, Q: (q * L) / 1000 };
}
