// Hydraulic jack: what a hand on the lever can lift.
//   P  force of the hand, N;  L  hand to the pivot, c  pin of the pump piston to the pivot, d, D  pump and lifting piston, mm;  W  load, kN;  s  stroke of the pump, mm
// Pure function. can, load it can lift, kN;  p, oil pressure under the load W, MPa;  need, hand force for W, N;  up, rise in one stroke, mm.
export function jackLift({ P, L, c, d, D, W, s }) {
  if (!(P >= 0 && L > c && D > d && [L, c, d, D, W, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = (D / d) ** 2; return { k, can: (P * L * k) / c / 1000, p: (4000 * W) / (Math.PI * D * D), need: (1000 * W * c) / (L * k), up: s / k };
}
