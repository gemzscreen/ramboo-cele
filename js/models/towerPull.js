// Square footing of a tower leg that is pulled up: weight of the footing and of the soil right above it, and friction on the four vertical sides of this soil.
//   B  width, Hs  soil above, t  thickness of the footing, m;  g  soil, kN/m^3;  q  friction angle, degrees;  F  safety
// Pure function. Concrete 24 kN/m^3, side pressure with K = 1 - sin q. W, weight, S, friction, Pa, allowable pull, kN.
export function towerPull({ B, Hs, t, g, q, F }) {
  if (!([B, Hs, t, g, q, F].every((x) => Number.isFinite(x) && x > 0) && q < 60)) throw new RangeError('inputs out of range');
  const a = (q * Math.PI) / 180; const K = 1 - Math.sin(a); const W = B * B * (24 * t + g * Hs); const S = 2 * B * K * g * Hs * Hs * Math.tan(a); return { K, W, S, Pa: (W + S) / F };
}
