// Simple beam with a tendon at the centroid at both ends and bent down at midspan, under its weight and one load at midspan.
//   L  span, m;  P  effective prestress, kN, taken as level;  e  eccentricity at midspan, mm;  w  weight, kN/m;  Q  load at midspan, kN
// Pure function. lift, upward push at the bend, kN;  M, moment of the loads at midspan, kN.m;  net, less the part that is balanced;  Vload, V, shear beside the support from the loads and net, kN;  e0, eccentricity that leaves no net moment at midspan, mm.
export function harpedTendon({ L, P, e, w, Q }) {
  if (!([L, P, e, w, Q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const lift = (4 * P * e) / 1000 / L; const M = (w * L * L) / 8 + (Q * L) / 4; const Vload = (w * L + Q) / 2; return { lift, M, net: M - (P * e) / 1000, Vload, V: Vload - lift / 2, e0: (1000 * M) / P };
}
