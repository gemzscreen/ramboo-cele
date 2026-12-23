// Integral of K/[(x + a)(x + b)] from 0 to c.
// Pure function. m, multiplier K/(b - a);  A, area.
export function twoFactorIntegral({ K, a, b, c }) {
  if (!([K, a, b, c].every((x) => Number.isFinite(x) && x > 0) && a !== b)) throw new RangeError('inputs out of range');
  const m = K / (b - a); return { m, A: m * Math.log((b * (c + a)) / (a * (c + b))) };
}
