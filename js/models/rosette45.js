// Three strain gauges at 0, 45 and 90 degrees on the free surface of a metal part.
//   a, b, c  strains, millionths;  E  MPa;  n  Poisson's ratio
// Pure function. g, shear strain;  e1, e2, principal strains, millionths;  s1, s2, principal stresses, MPa.
export function rosette45({ a, b, c, E, n }) {
  if (!([a, b, c].every(Number.isFinite) && E > 0 && n >= 0 && n < 0.5)) throw new RangeError('inputs out of range');
  const g = 2 * b - a - c; const m = (a + c) / 2; const R = Math.hypot((a - c) / 2, g / 2); const e1 = m + R; const e2 = m - R; const k = E / (1 - n * n) / 1e6; return { g, m, R, e1, e2, s1: k * (e1 + n * e2), s2: k * (e2 + n * e1) };
}
