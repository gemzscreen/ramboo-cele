// Energy that a hammer puts into soil in a compaction mold.
//   m  hammer, kg;  H  drop, mm;  n  layers;  N  blows on each layer;  V  mold, cm^3;  V2  larger mold, cm^3;  m2, H2, n2  heavier hammer, kg, its drop, mm, and its layers, with N blows in the first mold
// Pure function. E, kJ/m^3;  N2, blows on each layer of the larger mold for the same energy, not rounded, blows, rounded up;  ratio, energy with the heavier hammer over E.
export function blowEnergy({ m, H, n, N, V, V2, m2, H2, n2 }) {
  if (!([m, H, n, N, V, V2, m2, H2, n2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const E = (n * N * m * 9.81 * (H / 1000)) / (V / 1e6) / 1000; return { E, N2: (N * V2) / V, blows: Math.ceil((N * V2) / V - 1e-9), ratio: (m2 * H2 * n2) / (m * H * n) };
}
