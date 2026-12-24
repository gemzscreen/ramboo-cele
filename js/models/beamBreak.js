// Concrete beams tested with equal loads at the third points: modulus of rupture.
//   b, d  width and depth, mm;  L  span, mm;  P  largest load, kN, first beam, broken in the middle third;  Q  second beam, broken x mm outside the middle third;  fc  cylinder strength, MPa
// Pure function. R, R2, moduli of rupture of the two beams, MPa;  a, distance of the second break from the nearer support, mm;  code, 0.62 root of fc, MPa;  over, R over that value, and pct, how much more, percent.
export function beamBreak({ b, d, L, P, Q, x, fc }) {
  if (!([b, d, L, P, Q, fc].every((x) => Number.isFinite(x) && x > 0) && x >= 0 && x <= 0.05 * L)) throw new RangeError('inputs out of range');
  const a = L / 3 - x; const code = 0.62 * Math.sqrt(fc); const R = (1000 * P * L) / (b * d * d); return { R, a, R2: (3000 * Q * a) / (b * d * d), code, over: R / code, pct: 100 * (R / code - 1) };
}
