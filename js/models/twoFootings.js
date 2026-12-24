// Two square rigid footings on deep saturated clay: immediate settlement S = 0.82 q B (1 - 0.25)/E.
//   P1, P2  loads, kN;  B  width of the first footing, m;  E  MPa
// Pure function. S, settlement of the first, mm;  B2, width of the second for the same settlement, m;  Sp, settlement of the second when it has the same pressure instead, mm.
export function twoFootings({ P1, P2, B, E }) {
  if (!([P1, P2, B, E].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const S = (0.615 * P1) / (B * E); return { S, B2: (B * P2) / P1, Bp: B * Math.sqrt(P2 / P1), Sp: S * Math.sqrt(P2 / P1) };
}
