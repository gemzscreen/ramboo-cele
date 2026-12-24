// Probable error of a height h = D tan(q) from the errors of the distance and of the angle.
//   D  m;  q  degrees;  eD  mm;  eq  seconds
// Pure function. h, m;  a, part from the distance, b, part from the angle, E, both, mm.
export function towerHeightError({ D, q, eD, eq }) {
  if (!([D, q, eD, eq].every((x) => Number.isFinite(x) && x > 0) && q < 90)) throw new RangeError('inputs out of range');
  const f = (q * Math.PI) / 180; const a = eD * Math.tan(f); const w = (eq * Math.PI) / 648000; const b = (1000 * D * w) / Math.cos(f) ** 2; return { h: D * Math.tan(f), a, b, w, E: Math.hypot(a, b) };
}
