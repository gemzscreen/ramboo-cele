// Square column in a braced frame, bent in single curvature: when may slenderness be left out?
//   h  side, mm;  k  effective length factor;  Pu  kN;  M1, M2  smaller and larger end moments, kN.m
// Pure function. limit, of k lu / r;  lu, longest unsupported length for it, m;  emin, mm, and Mmin, kN.m, least design moment for a slender column.
export function slenderLimit({ h, k, Pu, M1, M2 }) {
  if (!([h, k, Pu, M1, M2].every((x) => Number.isFinite(x) && x > 0) && M1 <= M2)) throw new RangeError('inputs out of range');
  const limit = Math.min(40, 34 - (12 * M1) / M2); const emin = 15 + 0.03 * h; return { limit, lu: (limit * 0.3 * h) / 1000 / k, emin, Mmin: (Pu * emin) / 1000 };
}
