// Electrodes for fillet welds along both edges of a plate.
//   w  leg, mm;  L  length of the plate edge, m;  e  part of the electrode that ends up in the weld, %
// Pure function. V, weld metal, cm^3;  m, weld metal, M, electrodes, kg.
export function weldRods({ w, L, e }) {
  if (!([w, L, e].every((x) => Number.isFinite(x) && x > 0) && e <= 100)) throw new RangeError('inputs out of range');
  const V = w * w * L; const m = (V * 7.85) / 1000; return { V, m, M: (100 * m) / e };
}
