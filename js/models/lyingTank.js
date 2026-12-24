// Liquid in a round tank that lies level, with flat ends.
//   D  diameter, L  length, h  depth of the liquid, m
// Pure function. A, wetted part of the end, m^2;  V, volume, L.
export function lyingTank({ D, L, h }) {
  if (!([D, L, h].every((x) => Number.isFinite(x) && x > 0) && h < D)) throw new RangeError('inputs out of range');
  const r = D / 2; const A = r * r * Math.acos((r - h) / r) - (r - h) * Math.sqrt(2 * r * h - h * h); return { A, V: 1000 * A * L };
}
