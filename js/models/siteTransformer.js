// Transformer with a loss, load with a power factor (single phase).
//   P  useful power, kW;  c  power factor;  V1, V2  voltages, V;  n  efficiency, %
// Pure function. I2, I1, currents, A (same power factor on both sides).
export function siteTransformer({ P, c, V1, V2, n }) {
  if (!([P, c, V1, V2, n].every((x) => Number.isFinite(x) && x > 0) && c <= 1 && n <= 100)) throw new RangeError('inputs out of range');
  const I2 = (1000 * P) / (V2 * c); return { I2, I1: (100 * 1000 * P) / (n * V1 * c) };
}
