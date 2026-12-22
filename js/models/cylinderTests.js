// Compression and splitting tension tests on cylinders of diameter d and length 2d.
//   d  diameter (mm)   Pc  crushing load (kN)   Ps  splitting load (kN)
// Pure function. Ec = 4700 sqrt(fc), NSCP 2015 Section 419.2.2.1(b), normal-weight concrete.
export function cylinderTests({ d, Pc, Ps }) {
  if (![d, Pc, Ps].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const L = 2 * d; const area = (Math.PI / 4) * d * d;
  const fc = (Pc * 1000) / area;
  return { L, area, fc, fct: (2 * Ps * 1000) / (Math.PI * L * d), Ec: 4700 * Math.sqrt(fc) };
}
