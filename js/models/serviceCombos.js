// Service loads of a column under allowable stress design, with a square footing.
//   D  dead, L  floor live, Lr  roof live load, W  wind uplift, kN;  q  net allowable soil pressure, kPa
// Pure function. c1 = D + L, c2 = D + Lr, c3 = D + 0.75(L + Lr), P, the largest, kN;  side, m;  T = 0.6W - 0.6D, net uplift, kN.
export function serviceCombos({ D, L, Lr, W, q }) {
  if (!([D, L, Lr, W, q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const c1 = D + L; const c2 = D + Lr; const c3 = D + 0.75 * (L + Lr); const P = Math.max(c1, c2, c3); return { c1, c2, c3, P, side: Math.sqrt(P / q), T: 0.6 * W - 0.6 * D };
}
