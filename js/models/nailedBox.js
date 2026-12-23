// Timber box beam: top and bottom planks b x t over two webs t thick, nailed through the planks into each web.
//   b, h  outside width and depth, mm;  t  thickness of all planks, mm;  V  shear, kN;  F  allowable load on a nail, N
// Pure function. I, 10^6 mm^4;  Q, 10^3 mm^3;  q, shear flow at one plank, N/mm;  s, nail spacing in each of the two rows, mm.
export function nailedBox({ b, h, t, V, F }) {
  if (!([b, h, t, V, F].every((x) => Number.isFinite(x) && x > 0) && b > 2 * t && h > 2 * t)) throw new RangeError('inputs out of range');
  const I = (b * h ** 3 - (b - 2 * t) * (h - 2 * t) ** 3) / 12e6; const Q = (b * t * (h - t)) / 2000; const q = (V * Q) / I; return { I, Q, q, s: (2 * F) / q };
}
