// Water that enters a pond while the inflow is a + b t - c t^2 (m^3 per minute, t in minutes), from t1 to t2.
// Pure function. V in m^3;  at(t) is the inflow.
export function inflowVolume({ a, b, c, t1, t2 }) {
  if (!([a, b, c, t2].every((x) => Number.isFinite(x) && x > 0) && t1 >= 0 && t2 > t1)) throw new RangeError('inputs out of range');
  const at = (t) => a + b * t - c * t * t; const F = (t) => a * t + (b * t * t) / 2 - (c * t ** 3) / 3; if (!(at(t2) > 0)) throw new RangeError('the inflow stops'); return { at, F2: F(t2), F1: F(t1), V: F(t2) - F(t1) };
}
