// Tie bars across the lengthwise joint of a concrete pavement: they drag the slab over the subbase.
//   b  from the joint to the free edge, m;  h  slab, mm;  f  friction;  fs  steel stress, MPa;  d  bar, mm. Concrete 24 kN/m^3.
// Pure function. F, kN a meter;  A, mm^2 a meter;  s, spacing, mm.
export function tieBarArea({ b, h, f, fs, d }) {
  if (!([b, h, f, fs, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const F = (24 * b * h * f) / 1000; const A = (1000 * F) / fs; return { F, A, s: (250 * Math.PI * d * d) / A };
}
