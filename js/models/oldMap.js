// Area from an old paper map that has shrunk evenly.
//   A  area measured on the paper, cm^2;  M  scale 1 to M as printed;  s  shrinkage of lengths, %
// Pure function. H, true area, ha;  M2, true scale now.
export function oldMap({ A, M, s }) {
  if (!([A, M, s].every((x) => Number.isFinite(x) && x > 0) && s < 50)) throw new RangeError('inputs out of range');
  const k = 1 - s / 100; return { H: (A * M * M) / (1e8 * k * k), M2: M / k, plain: (A * M * M) / 1e8 };
}
