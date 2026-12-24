// Load test of a square concrete pile, failure by the offset method: settlement = PL/(AE) + 4 mm + b/120.
//   b  mm;  L  m;  E  GPa;  P1, P2  loads, kN;  s1, s2  settlements, mm
// Pure function. d1, shortening at P1, o1, settlement of the offset line at P1, o2, at P2, mm;  Pf, failure load by a straight line between the readings, kN.
export function pileTest({ b, L, E, P1, P2, s1, s2 }) {
  if (!([b, L, E, P1, P2, s1, s2].every((x) => Number.isFinite(x) && x > 0) && P2 > P1)) throw new RangeError('inputs out of range');
  const c = (1000 * L) / (b * b * E); const o = 4 + b / 120; const d1 = c * P1; const k = (s2 - s1) / (P2 - P1); const o1 = d1 + o; const o2 = c * P2 + o; if (s1 >= o1 || s2 <= o2) throw new RangeError('the lines do not cross between the readings'); return { c, o, d1, o1, o2, k, Pf: P1 + (o1 - s1) / (k - c) };
}
