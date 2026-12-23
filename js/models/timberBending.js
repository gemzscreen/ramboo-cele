// Bending test of a small clear timber specimen with a load at midspan.
//   b, h  width and depth, mm;  L  span, mm;  Pm  largest load, kN;  P1, y1  a load in the straight part, kN, and its deflection, mm
// Pure function. mor and shear in MPa, moe in GPa. Deflection from shear is neglected.
export function timberBending({ b = 50, h = 50, L = 710, Pm, P1, y1 }) {
  if (!([b, h, L, Pm, P1, y1].every((x) => Number.isFinite(x) && x > 0) && P1 <= Pm)) throw new RangeError('inputs out of range');
  const mor = (1.5 * 1000 * Pm * L) / (b * h * h); return { mor, moe: (P1 * L ** 3) / (4 * b * h ** 3 * y1), shear: (0.75 * 1000 * Pm) / (b * h), I: (b * h ** 3) / 12 };
}
