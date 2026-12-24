// Round rod with an even taper under a pull.
//   d1, d2  end diameters, mm;  L  length, m;  P  pull, kN;  E  GPa
// Pure function. s, largest stress, MPa;  d, stretch, mm;  du, diameter of an even rod of the same length with the same stretch, mm.
export function taperedRod({ d1, d2, L, P, E }) {
  if (!([d1, d2, L, P, E].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { s: (4000 * P) / (Math.PI * Math.min(d1, d2) ** 2), d: (4000 * P * L) / (Math.PI * E * d1 * d2), du: Math.sqrt(d1 * d2) };
}
