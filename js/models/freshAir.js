// Air content of fresh concrete from its measured density.
//   C, W, S, G  batch masses (kg)   D  measured density (kg/m3); specific gravities 3.15 and 2.65
// Pure function. T is the density without air.
export function freshAir({ C, W, S, G, D }) {
  if (![C, W, S, G, D].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const M = C + W + S + G; const V = C / 3150 + W / 1000 + (S + G) / 2650; const T = M / V;
  if (D > T) throw new RangeError('denser than the air-free concrete');
  return { M, V, T, air: (100 * (T - D)) / T };
}
