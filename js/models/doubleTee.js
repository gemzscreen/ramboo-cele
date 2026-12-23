// Precast floor unit: a flange with two equal ribs under it.
//   B, t  flange, b, h  one rib, mm
// Pure function. A, mm^2;  y, centroid from the top, mm;  I, 10^6 mm^4;  Sb, section modulus at the bottom, 10^6 mm^3.
export function doubleTee({ B, t, b, h }) {
  if (!([B, t, b, h].every((x) => Number.isFinite(x) && x > 0) && 2 * b < B)) throw new RangeError('inputs out of range');
  const A1 = B * t; const A2 = 2 * b * h; const y = (A1 * t / 2 + A2 * (t + h / 2)) / (A1 + A2); const I = ((B * t ** 3) / 12 + A1 * (y - t / 2) ** 2 + (2 * b * h ** 3) / 12 + A2 * (t + h / 2 - y) ** 2) / 1e6; return { A: A1 + A2, A1, A2, y, I, Sb: I / (t + h - y) };
}
