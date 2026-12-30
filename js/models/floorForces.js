// Base shear spread over equal floors, NSCP 2015 Section 208.5.2.3, concrete moment frame.
//   n  floors, h  height of each, m;  w  weight of each floor, kN;  q  base shear, % of the whole weight;  B  width of the building, m
// Pure function. T, period, s;  V, kN;  Ft, extra force at the top;  F, forces from the first floor up (Ft in the last), kN;  M, overturning moment, kN m;  safe, half of the weight times the width over M.
export function floorForces({ n, h, w, q, B }) {
  if (!(Number.isInteger(n) && [n, h, w, q, B].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const T = 0.0731 * (n * h) ** 0.75; const V = (n * w * q) / 100; const Ft = T <= 0.7 ? 0 : Math.min(0.07 * T, 0.25) * V; const sum = (n * (n + 1)) / 2; const F = Array.from({ length: n }, (_, i) => ((V - Ft) * (i + 1)) / sum + (i === n - 1 ? Ft : 0)); const M = F.reduce((t, f, i) => t + f * (i + 1) * h, 0); return { T, V, Ft, F, M, safe: (n * w * B) / 2 / M };
}
