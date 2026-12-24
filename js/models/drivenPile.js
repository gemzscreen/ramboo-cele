// Driven pile by the modified Engineering News formula, C = 2.54 mm.
//   W  hammer, Wp  pile with its cap, kN;  h  drop, m;  e  efficiency of the hammer;  n  rebound factor;  s  penetration for each blow, mm;  F  safety
// Pure function. k, share of the energy left after the impact, %;  Pu, ultimate, Pa, allowable load, kN.
export function drivenPile({ W, Wp, h, e, n, s, F }) {
  if (!([W, Wp, h, e, n, s, F].every((x) => Number.isFinite(x) && x > 0) && n < 1 && e <= 1)) throw new RangeError('inputs out of range');
  const k = (W + n * n * Wp) / (W + Wp); const Pu = (1000 * e * W * h * k) / (s + 2.54); return { k: 100 * k, Pu, Pa: Pu / F };
}
