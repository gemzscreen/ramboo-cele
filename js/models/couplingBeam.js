// Short beam between two walls with two crossed groups of diagonal bars (NSCP 2015, Section 418.10.7), phi = 0.85.
//   ln  clear span, b  width, h  depth, c  from the edge to the middle of a group at the wall, mm;  Vu  kN;  fc, fy  MPa
// Pure function. q, angle of the bars, degrees;  Vm, largest design shear allowed, kN;  Avd, area of each group, mm^2.
export function couplingBeam({ ln, b, h, c, Vu, fc, fy }) {
  if (!([ln, b, h, c, Vu, fc, fy].every((x) => Number.isFinite(x) && x > 0) && 2 * c < h)) throw new RangeError('inputs out of range');
  const al = Math.atan((h - 2 * c) / ln); return { q: (al * 180) / Math.PI, sin: Math.sin(al), Vm: (0.85 * 0.83 * Math.sqrt(fc) * b * h) / 1000, Avd: (1000 * Vu) / (2 * 0.85 * fy * Math.sin(al)) };
}
