// Pitot-static tube on the axis of a water pipe with a mercury gauge.
//   r  reading, mm;  D  pipe, mm;  k  mean velocity over the velocity on the axis;  Q2  another discharge, L/s
// Pure function. V, velocity on the axis, m/s;  Q, discharge, L/s;  V2, velocity on the axis, m/s, r2, reading, mm, for Q2.
export function pitotPipe({ r, D, k, Q2 }) {
  if (!([r, D, k, Q2].every((x) => Number.isFinite(x) && x > 0) && k <= 1)) throw new RangeError('inputs out of range');
  const c = (19.62 * 12.6) / 1000; const V = Math.sqrt(c * r); const A = (Math.PI * D * D) / 4e6; const V2 = Q2 / 1000 / A / k; return { V, A, Q: 1000 * k * V * A, V2, r2: (V2 * V2) / c };
}
