// K-truss of six equal panels with a load at each of the five inner lower joints: forces in panel 2.
//   p  panel, H  height, m;  P  load at a joint, kN
// Pure function. R, reaction, V, shear in panel 2, D, force in each of its two diagonals, B, force in its lower (and upper) chord, kN;  l, length of a diagonal, m.
export function kTruss({ p, H, P }) {
  if (!([p, H, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const R = 2.5 * P; const V = R - P; const l = Math.hypot(p, H / 2); return { R, V, l, D: (V * l) / H, B: (R * p) / H };
}
