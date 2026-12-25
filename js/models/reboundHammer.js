// Rebound hammer with the curve f = pR - q, corrected with two cores.
//   p, q  constants of the curve;  R, f  reading and core strength (MPa) at the first place, Q, e  at the second;  X  reading at another place;  F  wanted strength, MPa
// Pure function. k, correction factor;  s, corrected strength at X, MPa;  r, reading for F.
export function reboundHammer({ p, q, R, f, Q, e, X, F }) {
  if (!([p, q, R, f, Q, e, X, F].every((x) => Number.isFinite(x) && x > 0) && p * Math.min(R, Q, X) > q)) throw new RangeError('inputs out of range');
  const k = (f / (p * R - q) + e / (p * Q - q)) / 2; return { k, s: k * (p * X - q), r: (F / k + q) / p };
}
