// Two footings joined by a strap beam: the outer column stands at the lot line.
//   P1  outer, P2  inner column load, kN;  S  between columns, m;  c  width of the outer column, m;  B  width of the outer footing along the strap, m;  q  net allowable pressure, kPa
// Pure function. e, m;  R1, R2, soil forces, kN;  L1, length of the outer footing, side, of the inner square one, m;  M, moment from the outer load, kN.m.
export function strapFooting({ P1, P2, S, c, B, q }) {
  if (!([P1, P2, S, c, B, q].every((x) => Number.isFinite(x) && x > 0) && c < B && B < S)) throw new RangeError('inputs out of range');
  const e = (B - c) / 2; const R1 = (P1 * S) / (S - e); const R2 = P1 + P2 - R1; if (!(R2 > 0)) throw new RangeError('the inner footing lifts'); return { e, R1, R2, L1: R1 / (q * B), side: Math.sqrt(R2 / q), M: P1 * e };
}
