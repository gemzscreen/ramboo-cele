// Length of a water wave in depth d by repeated substitution: L = L0 tanh(2 pi d/L), started with L0.
//   T  period, s;  d  depth, m
// Pure function. L0, length in deep water;  L1, L2, first and second new value, m.
export function waveSteps({ T, d }) {
  if (!([T, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const L0 = (9.81 * T * T) / (2 * Math.PI); const f = (L) => L0 * Math.tanh((2 * Math.PI * d) / L); const L1 = f(L0); return { L0, L1, L2: f(L1) };
}
