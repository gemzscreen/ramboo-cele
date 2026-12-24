// Square footing with a pedestal, pulled up; only the soil straight above the footing helps. Concrete 24 kN/m^3.
//   T  pull, kN;  b  footing, t  its thickness, c  pedestal, D  depth of its bottom, m;  g  soil, kN/m^3;  F0  wanted safety
// Pure function. C, weight of the concrete, S, of the soil, kN;  F, safety;  D2, depth for F0, m.
export function upliftFooting({ T, b, t, c, D, g, F0 }) {
  if (!([T, b, t, c, D, g, F0].every((x) => Number.isFinite(x) && x > 0) && t < D && c < b)) throw new RangeError('inputs out of range');
  const C = 24 * (b * b * t + c * c * (D - t)); const S = g * (b * b - c * c) * (D - t); return { C, S, F: (C + S) / T, D2: t + (F0 * T - 24 * b * b * t) / (24 * c * c + g * (b * b - c * c)) };
}
