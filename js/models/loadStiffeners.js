// Pair of stiffeners under a load on a girder, Fy = 248 MPa. NSCP 2015 Sections 510.7 and 510.10.8.
//   b, t  one stiffener, w  web, h  height of the web, mm. The inner corners are cut off by 25 mm.
// Pure function. B, design bearing strength at the flange, kN;  A, area of the cross (stiffeners and 25w of web), mm^2;  r, its radius of gyration about the web, mm;  k, slenderness;  P, design compression strength for k <= 25, kN.
export function loadStiffeners({ b, t, w, h }) {
  if (!([b, t, w, h].every((x) => Number.isFinite(x) && x > 0) && b > 25)) throw new RangeError('inputs out of range');
  const A = 2 * b * t + 25 * w * w; const r = Math.sqrt((t * (2 * b + w) ** 3) / 12 / A); const k = (0.75 * h) / r; if (k > 25) throw new RangeError('buckling counts'); return { B: (0.75 * 1.8 * 248 * 2 * (b - 25) * t) / 1000, A, r, k, P: (0.9 * 248 * A) / 1000 };
}
