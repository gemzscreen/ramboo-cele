// Deflection of a concrete beam with time, multiplier 2.0/(1 + 50 p') for five years or more.
//   D  immediate deflection from dead load, V  from live load, mm;  s  share of the live load that stays, percent;  As  compression steel, mm^2;  b, d  mm
// Pure function. p, compression steel ratio;  k, multiplier;  add, added with time, mm;  after, added with time and the immediate live load part, mm.
export function creepDeflection({ D, V, s, As, b, d }) {
  if (!([D, V, b, d].every((x) => Number.isFinite(x) && x > 0) && As >= 0 && s >= 0 && s <= 100)) throw new RangeError('inputs out of range');
  const p = As / (b * d); const k = 2 / (1 + 50 * p); const add = k * (D + (s / 100) * V); return { p, k, add, after: add + V };
}
