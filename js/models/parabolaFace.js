// Water on a dam face that is a parabola, level at its foot O.
//   h  depth of the water, b  level distance from O to the waterline, m
// Pure function, per metre of dam. X, level push, W, weight on the face, F, resultant, kN;  t, its angle below the horizontal, degrees;  M, moment about O, kN m.
export function parabolaFace({ h, b }) {
  if (!([h, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const X = (9.81 * h * h) / 2; const W = (9.81 * 2 * b * h) / 3; return { X, W, F: Math.hypot(X, W), t: (Math.atan2(W, X) * 180) / Math.PI, M: (X * h) / 3 + (W * 3 * b) / 8 };
}
