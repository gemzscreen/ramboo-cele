// Beam with a uniform load and equal elastic connections at both ends.
//   L  m;  w  kN/m;  I  10^6 mm^4;  k  stiffness of a connection, MN m/rad;  E = 200 GPa
// Pure function. Me, end moment, Mm, moment in the middle, kN m;  y, deflection in the middle, mm.
export function semiRigidBeam({ L, w, I, k }) {
  if (!([L, w, I, k].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const EI = 200 * I; const q = (2 * EI) / (1000 * k * L); const F = (w * L * L) / 12; const Me = F / (1 + q); const y0 = (5 * w * L ** 4) / (384 * EI); const y1 = (Me * L * L) / (8 * EI); return { EI, q, F, Me, Mm: (w * L * L) / 8 - Me, y0: 1000 * y0, y1: 1000 * y1, y: 1000 * (y0 - y1) };
}
