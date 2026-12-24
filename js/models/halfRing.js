// Half ring of rectangular section pulled at its ends along the line through its center of curvature (curved beam, Winkler).
//   P  kN;  ri  inner radius, h  depth, b  width, mm
// Pure function. rn, radius of the neutral axis, e, its distance from the centroid, mm;  M, N mm;  si, tension inside, so, compression outside, MPa.
export function halfRing({ P, ri, h, b }) {
  if (!([P, ri, h, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const ro = ri + h; const R = ri + h / 2; const rn = h / Math.log(ro / ri); const e = R - rn; const A = b * h; const M = 1000 * P * R; const d = (1000 * P) / A;
  return { ro, R, rn, e, A, M, d, si: d + (M * (rn - ri)) / (A * e * ri), so: (M * (ro - rn)) / (A * e * ro) - d };
}
