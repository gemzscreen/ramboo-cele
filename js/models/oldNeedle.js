// Walking an old compass reading after the magnetic declination has changed.
//   L  line, m;  c  yearly change, minutes;  n  years
// Pure function. d, change, degrees;  e, distance between the two end points, m.
export function oldNeedle({ L, c, n }) {
  if (!([L, c, n].every((x) => Number.isFinite(x) && x > 0) && c * n < 5400)) throw new RangeError('inputs out of range');
  const d = (c * n) / 60; return { d, e: 2 * L * Math.sin((d * Math.PI) / 360) };
}
