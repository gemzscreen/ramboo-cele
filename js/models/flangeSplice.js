// Beam splice with flat bars bolted to the flanges, which carry the whole moment.
//   M  kN m;  d  depth of the beam, mm;  n  bolts of D mm in single shear on one side of the joint in each flange;  b, t  bar, mm;  e  hole, mm (two in a row)
// Pure function. F, pull in the bar, kN;  v, shear stress in the bolts, s, tension on the net area, MPa;  net, mm^2.
export function flangeSplice({ M, d, n, D, b, t, e }) {
  if (!([M, d, n, D, b, t, e].every((x) => Number.isFinite(x) && x > 0) && b > 2 * e)) throw new RangeError('inputs out of range');
  const F = (1000 * M) / d; const net = (b - 2 * e) * t; return { F, v: (4000 * F) / (n * Math.PI * D * D), net, s: (1000 * F) / net };
}
