// Cantilever method for a frame of one story and two bays, columns of equal area, fixed at the base.
//   H  side force at the roof, kN;  h  height, a, b  bays, m
// Pure function. x, centroid of the columns from the left one, m;  N1, N2, N3, axial forces, kN (first positive toward the force);  V1, V2, V3, column shears, kN;  M1, moment at the foot of the left column, kN m.
export function cantileverFrame({ H, h, a, b }) {
  if (!([H, h, a, b].every((x) => Number.isFinite(x) && x > 0) && b < 2 * a && a < 2 * b)) throw new RangeError('inputs out of range');
  const x = (2 * a + b) / 3; const d = [x, a - x, a + b - x]; const k = (H * h) / 2 / d.reduce((s, y) => s + y * y, 0); const [N1, N2, N3] = d.map((y) => k * y);
  const V1 = (N1 * a) / h; const V3 = (N3 * b) / h; return { x, N1, N2, N3, V1, V2: H - V1 - V3, V3, M1: (V1 * h) / 2 };
}
