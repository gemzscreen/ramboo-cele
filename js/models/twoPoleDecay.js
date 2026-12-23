// Inverse Laplace transform of K/[(s + a)(s + b)], read at a time t.
// Pure function. y = K(e^-at - e^-bt)/(b - a).
export function twoPoleDecay({ K, a, b, t }) {
  if (!([K, a, b, t].every((x) => Number.isFinite(x) && x > 0) && b > a)) throw new RangeError('inputs out of range');
  const ea = Math.exp(-a * t); const eb = Math.exp(-b * t); return { ea, eb, A: K / (b - a), y: (K * (ea - eb)) / (b - a) };
}
