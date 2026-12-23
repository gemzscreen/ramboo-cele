// Tension test of a steel without a clear yield point: straight up to the proportional limit, then a straight line between two readings.
//   sp, ep  stress, MPa, and strain, 10^-3, at the proportional limit;  s2, e2  the later reading
// Pure function. E, GPa;  k, slope between the readings, GPa;  ey, strain, 10^-3, and sy, stress, MPa, where the line offset by 0.002 meets the curve;  U, modulus of resilience up to the proportional limit, kJ/m^3.
export function offsetYield({ sp, ep, s2, e2 }) {
  if (!([sp, ep, s2, e2].every((x) => Number.isFinite(x) && x > 0) && e2 > ep && s2 > sp)) throw new RangeError('inputs out of range');
  const E = sp / ep; const k = (s2 - sp) / (e2 - ep); const ey = (2 * E + sp - k * ep) / (E - k); return { E, k, ey, sy: E * (ey - 2), U: (sp * ep) / 2 };
}
