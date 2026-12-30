// Stresses in the web of a symmetrical I-section just below the flange.
//   b  flange width, t  its thickness, h  full depth, w  web, mm;  M  moment, kN m;  V  shear, kN
// Pure function. I, mm^4;  s, bending stress, q, shear stress, p, largest principal stress, MPa;  o, bending stress at the edge, MPa.
export function webJunction({ b, t, h, w, M, V }) {
  if (!([b, t, h, w, M, V].every((x) => Number.isFinite(x) && x > 0) && 2 * t < h && w < b)) throw new RangeError('inputs out of range');
  const e = h - 2 * t; const I = (b * h ** 3 - (b - w) * e ** 3) / 12; const y = e / 2; const Q = (b * t * (h - t)) / 2; const s = (1e6 * M * y) / I; const q = (1000 * V * Q) / (I * w); return { I, y, Q, s, q, o: (1e6 * M * h) / (2 * I), R: Math.hypot(s / 2, q), p: s / 2 + Math.hypot(s / 2, q) };
}
