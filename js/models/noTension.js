// Rectangular prestressed beam with just enough force for no tension at the bottom of midspan.
//   b, h  section, e  eccentricity, mm;  L  span, m;  w  added load, kN/m;  g  concrete, kN/m^3
// Pure function. wo, own weight, kN/m;  M, kN m;  P, effective force, kN;  f, stress at the top, MPa.
export function noTension({ b, h, e, L, w, g }) {
  if (!([b, h, e, L, w, g].every((x) => Number.isFinite(x) && x > 0) && e < h / 2)) throw new RangeError('inputs out of range');
  const wo = (b * h * g) / 1e6; const M = ((w + wo) * L * L) / 8; const P = (1000 * M) / (h / 6 + e); return { wo, M, P, f: (2000 * P) / (b * h) };
}
