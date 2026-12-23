// Warren truss of three equal bottom panels A-B-C-D on supports at A and D; the top joints E, F, G stand over the middle of the panels.
//   s  panel, m;  h  height, m;  P1, P2  loads at B and C, kN
// Pure function. RA, RD, reactions, kN;  EF, compression in the top chord;  BC, tension in the middle bottom chord;  BF, tension in the diagonal, kN.
export function warrenTruss({ s, h, P1, P2 }) {
  if (!([s, h, P1, P2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const RA = (2 * P1 + P2) / 3; const L = Math.hypot(s / 2, h);
  return { RA, RD: P1 + P2 - RA, L, EF: (RA * s) / h, BC: ((1.5 * RA - 0.5 * P1) * s) / h, BF: ((P1 - RA) * L) / h };
}
