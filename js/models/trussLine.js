// Third panel of a six-panel through truss with parallel chords, diagonals that fall toward the middle, live load on the bottom joints.
//   p  panel, h  height, m;  w  uniform live load of any length, kN/m;  P  one moving load, kN
// Pure function. z, distance from the second joint to the point of zero shear, m;  V, largest shear in the panel, D, tension in its diagonal, C, tension in its bottom chord, kN.
export function trussLine({ p, h, w, P }) {
  if (!([p, h, w, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const z = 0.4 * p; const V = 0.9 * p * w + P / 2; return { z, V, D: (V * Math.hypot(p, h)) / h, C: (4 * p * p * w + (4 / 3) * p * P) / h };
}
