// Base shear spread over a building of three storeys, no extra force at the top (period not over 0.7 s).
//   V  base shear, kN;  w  weight at levels 1 and 2, wr  roof, kN;  h1  first storey, h  each of the others, m
// Pure function. F1, F2, F3, kN;  V2, shear in the second storey, kN;  M, overturning moment at the base, kN.m.
export function storeyForces({ V, w, wr, h1, h }) {
  if (!([V, w, wr, h1, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const H = [h1, h1 + h, h1 + 2 * h]; const q = [w * H[0], w * H[1], wr * H[2]]; const sum = q[0] + q[1] + q[2]; const [F1, F2, F3] = q.map((z) => (V * z) / sum); return { H, sum, F1, F2, F3, V2: F2 + F3, M: F1 * H[0] + F2 * H[1] + F3 * H[2] };
}
