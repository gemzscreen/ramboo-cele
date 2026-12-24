// Ring of clay in a consolidation test.
//   D  diameter, H0  height at the start, d1, d2  settlement under the pressures s1 and s2, mm;  m  dry mass, g;  G  specific gravity;  s1, s2  kPa
// Pure function. Hs, height of the solids alone, mm;  e0, e1, e2, void ratios;  Cc, compression index.
export function consolRing({ D, H0, m, G, d1, d2, s1, s2 }) {
  if (!([D, H0, m, G, d1, d2, s1, s2].every((x) => Number.isFinite(x) && x > 0) && d2 > d1 && s2 > s1 && (4000 * m) / (G * Math.PI * D * D) < H0 - d2)) throw new RangeError('inputs out of range');
  const Hs = (4000 * m) / (G * Math.PI * D * D); const e = (d) => (H0 - d) / Hs - 1; return { Hs, e0: e(0), e1: e(d1), e2: e(d2), Cc: (e(d1) - e(d2)) / Math.log10(s2 / s1) };
}
