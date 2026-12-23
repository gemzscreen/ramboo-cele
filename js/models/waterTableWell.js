// Steady flow to a well that reaches the bottom of an unconfined aquifer (Dupuit). The well is 300 mm in diameter.
//   H  water in the aquifer before pumping, m;  Q  L/s;  r1, s1 and r2, s2  distance and drawdown of the nearer and the farther observation well, m
// Pure function. h1, h2, m;  K, m/day;  hw and sw, water depth and drawdown at the face of the well, m;  R, distance at which the drawdown is zero, m.
export function waterTableWell({ H, Q, r1, s1, r2, s2 }) {
  if (!([H, Q, r1, s1, r2, s2].every((x) => Number.isFinite(x) && x > 0) && r2 > r1 && r1 > 0.15 && s1 > s2 && s1 < H)) throw new RangeError('inputs out of range');
  const h1 = H - s1; const h2 = H - s2; const k = (h2 * h2 - h1 * h1) / Math.log(r2 / r1); const K = (86.4 * Q) / (Math.PI * k); const w2 = h1 * h1 - k * Math.log(r1 / 0.15); if (w2 <= 0) throw new RangeError('the well would run dry'); const hw = Math.sqrt(w2);
  return { h1, h2, k, K, hw, sw: H - hw, R: r2 * Math.exp((H * H - h2 * h2) / k) };
}
