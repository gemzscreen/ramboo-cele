// Upright triangular plate with its point up and its base level, hinged along the base, fresh water on one side.
//   b  base, h  height, y  depth of the point below the surface, m
// Pure function. c, depth of the centroid, m;  F, kN;  hp, depth of the center of pressure, m;  R, force at the point that keeps the plate shut, kN.
export function triangleGate({ b, h, y }) {
  if (!([b, h].every((x) => Number.isFinite(x) && x > 0) && y >= 0)) throw new RangeError('inputs out of range');
  const c = y + (2 * h) / 3; const F = (9.81 * c * b * h) / 2; const hp = c + (h * h) / 18 / c; return { c, F, hp, R: (F * (y + h - hp)) / h };
}
