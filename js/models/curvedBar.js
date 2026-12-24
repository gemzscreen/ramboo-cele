// Strongly curved bar of rectangular section, pulled open by a load through its center of curvature (Winkler).
//   b  width, h  depth, ri  inside radius, mm;  P  load, kN
// Pure function. rn, radius of the neutral axis of bending, e, its distance from the centroid, mm;  si, tension at the inside, so, compression at the outside, MPa.
export function curvedBar({ b, h, ri, P }) {
  if (!([b, h, ri, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = b * h; const ro = ri + h; const R = ri + h / 2; const rn = h / Math.log(ro / ri); const e = R - rn; const M = 1000 * P * R; const f = (r) => (1000 * P) / A + (M * (rn - r)) / (A * e * r); return { A, ro, R, rn, e, M, si: f(ri), so: -f(ro) };
}
