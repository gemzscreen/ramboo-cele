// Breathing apparatus with an air cylinder.
//   V  size of the cylinder, L;  p  pressure at the start, r  pressure at which the wearer must be outside, bar;  c  air breathed, L/min;  o  minutes for the way out
// Pure function. A, air that may be used, L;  t, minutes of use, w, minutes until the way out must begin.
export function airCylinder({ V, p, r, c, o }) {
  if (!([V, p, r, c, o].every((x) => Number.isFinite(x) && x > 0) && r < p)) throw new RangeError('inputs out of range');
  const A = V * (p - r); const t = A / c; if (t <= o) throw new RangeError('way out too long'); return { A, t, w: t - o };
}
