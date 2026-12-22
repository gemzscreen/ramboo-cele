// Four-panel Pratt truss: supports at L0 and L4, loads at L1, L2, L3, top chord U1-U2-U3.
// Diagonals U1-L2 and U3-L2, end posts L0-U1 and L4-U3.
//   s  panel length (m)   h  height (m)   P1, P2, P3  loads (kN)
// Pure function. Tension positive.
export function prattTruss4({ s, h, P1, P2, P3 }) {
  if (![s, h].every((x) => Number.isFinite(x) && x > 0) || ![P1, P2, P3].every((x) => Number.isFinite(x) && x >= 0)) throw new RangeError('invalid truss input');
  const R0 = (3 * P1 + 2 * P2 + P3) / 4; const R4 = P1 + P2 + P3 - R0;
  const diag = Math.hypot(s, h); const V12 = R0 - P1;
  const bottom = (R0 * s) / h;                       // L1L2, moments about U1
  const M2 = R0 * 2 * s - P1 * s; const top = -M2 / h;  // U1U2, moments about L2
  return { R0, R4, diag, V12, bottom, M2, top, topC: -top, web: (V12 * diag) / h };
}
