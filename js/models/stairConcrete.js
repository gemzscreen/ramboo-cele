// Concrete of one flight of stairs: sloping slab (waist) with steps on top.
//   n  steps;  R  riser, T  tread, t  waist measured square to the slope, mm;  w  width, m
// Pure function. s, slope length of one step, mm;  a, triangle of one step, b, waist under one step, mm^2;  V, m^3.
export function stairConcrete({ n, R, T, t, w }) {
  if (!([n, R, T, t, w].every((x) => Number.isFinite(x) && x > 0) && Number.isInteger(n))) throw new RangeError('inputs out of range');
  const s = Math.hypot(R, T); const a = (R * T) / 2; const b = t * s; return { s, a, b, V: (w * n * (a + b)) / 1e6 };
}
