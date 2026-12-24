// Steel beam that acts with a solid slab, full composite action, neutral axis in the slab.
//   As  mm^2, Fy  MPa, d  depth, mm;  t, b  thickness and effective width of the slab, mm;  fc  MPa;  n  studs on the whole span
// Pure function. T, tension of the beam, kN;  a, stress block, mm;  M, design moment with 0.90, kN m;  Q, force on each stud, kN.
export function studBeam({ As, Fy, d, t, b, fc, n }) {
  if (!([As, Fy, d, t, b, fc, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const T = (As * Fy) / 1000; const a = (1000 * T) / (0.85 * fc * b); if (a > t) throw new RangeError('block leaves the slab'); return { T, a, M: (0.9 * T * (d / 2 + t - a / 2)) / 1000, Q: (2 * T) / n };
}
