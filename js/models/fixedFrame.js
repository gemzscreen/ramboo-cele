// Frame of one bay, the same on both sides, feet fixed, uniform load on the beam. No sidesway.
//   w  kN/m;  L  span, h  height, m;  n  inertia of the beam over that of a column
// Pure function. F, fixed-end moment, M, moment at a knee, B, moment at a foot, P, moment at the middle of the beam, kN m;  H, thrust, kN.
export function fixedFrame({ w, L, h, n }) {
  if (!([w, L, h, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const F = (w * L * L) / 12; const kc = 4 / h; const kb = (2 * n) / L; const M = (F * kc) / (kc + kb); return { F, kc, kb, M, B: M / 2, P: (w * L * L) / 8 - M, H: (1.5 * M) / h };
}
