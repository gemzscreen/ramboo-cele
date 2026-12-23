// Hydrometer that floats upright, with a round stem of constant diameter.
//   m  mass, g;  d  stem diameter, mm;  h  how much more of the stem shows in a heavier liquid than in water, mm;  s  specific gravity of a lighter liquid
// Pure function. V, volume below the surface in the heavier liquid, cm^3;  SG of that liquid;  sink, how much deeper it floats in the lighter one than in water, mm.
export function hydrometerStem({ m, d, h, s }) {
  if (!([m, d, h, s].every((x) => Number.isFinite(x) && x > 0) && s < 1)) throw new RangeError('inputs out of range');
  const A = (Math.PI * d * d) / 400; const V = m - (A * h) / 10; if (V <= 0) throw new RangeError('the stem is too thick'); return { A, V, SG: m / V, sink: (10 * (m / s - m)) / A };
}
