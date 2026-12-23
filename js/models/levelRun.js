// Differential leveling over two setups of the instrument.
//   BM  elevation of the benchmark;  b1, b2  backsights;  f1, f2  foresights, all in m
// Pure function. H1, H2 heights of instrument, TP turning point, E elevation of the last point, m.
export function levelRun({ BM, b1, f1, b2, f2 }) {
  if (![BM, b1, f1, b2, f2].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const H1 = BM + b1; const TP = H1 - f1; const H2 = TP + b2; return { H1, TP, H2, E: H2 - f2 };
}
