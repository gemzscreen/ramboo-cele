// Angle with equal legs, welded along the two edges of one leg. Steel with Fy = 248 and Fu = 400 MPa.
//   b  leg, t  thickness, L  length of each weld, mm;  Pu  factored pull, kN
// Pure function. A, area, mm^2;  x, distance of its center from the back of the leg, mm;  U, shear lag;  R, design strength in rupture, Y, in yielding, kN;  Lm, weld length for which rupture just carries Pu, mm.
export function weldedAngle({ b, t, L, Pu }) {
  if (!([b, t, L, Pu].every((x) => Number.isFinite(x) && x > 0) && t < b)) throw new RangeError('inputs out of range');
  const A = t * (2 * b - t); const x = (b * b + b * t - t * t) / (2 * (2 * b - t)); if (x >= L) throw new RangeError('weld too short'); const U = 1 - x / L; const u = (1000 * Pu) / (0.75 * 400 * A); if (u >= 1) throw new RangeError('pull too large'); return { A, x, U, R: (0.75 * 400 * A * U) / 1000, Y: (0.9 * 248 * A) / 1000, u, Lm: x / (1 - u) };
}
