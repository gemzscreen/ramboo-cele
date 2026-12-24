// Block of rock on a sloping crack, with water in the crack and bolts square to it.
//   W  block, T  bolts, kN;  q  slope, f  friction angle, degrees;  A  m^2;  c, u  cohesion and mean water pressure, kPa
// Pure function. S, force down the crack, N, force that presses it, kN (zero when the water lifts the block);  F, safety;  need, bolts for a safety of 1.5, kN.
export function boltedRock({ W, T, q, f, A, c, u }) {
  if (!([W, q, f, A, c].every((x) => Number.isFinite(x) && x > 0) && T >= 0 && u >= 0 && Number.isFinite(T + u) && q < 90 && f < 60)) throw new RangeError('inputs out of range');
  const a = (q * Math.PI) / 180; const t = Math.tan((f * Math.PI) / 180); const S = W * Math.sin(a); const P = W * Math.cos(a) - u * A; const N = Math.max(P + T, 0); return { S, N, F: (c * A + N * t) / S, need: c * A >= 1.5 * S ? 0 : Math.max((1.5 * S - c * A) / t - P, 0) };
}
