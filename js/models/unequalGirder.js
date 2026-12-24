// Girder welded from three plates, with a top flange that differs from the bottom flange.
//   b1, t1  top flange, b2, t2  bottom flange, h, w  web height and thickness, mm
// Pure function. A, mm^2;  y, centroid above the bottom edge, mm;  I, about the level centroidal axis, 10^6 mm^4;  S, smaller section modulus, 10^3 mm^3;  H, whole height, mm.
export function unequalGirder({ b1, t1, b2, t2, h, w }) {
  if (!([b1, t1, b2, t2, h, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const p = [[b1, t1, t2 + h + t1 / 2], [w, h, t2 + h / 2], [b2, t2, t2 / 2]]; const A = p.reduce((s, [b, d]) => s + b * d, 0); const y = p.reduce((s, [b, d, c]) => s + b * d * c, 0) / A; const I = p.reduce((s, [b, d, c]) => s + (b * d ** 3) / 12 + b * d * (c - y) ** 2, 0); const H = t1 + t2 + h;
  return { A, y, H, I: I / 1e6, S: I / Math.max(y, H - y) / 1e3 };
}
