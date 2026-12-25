// Timber beam and steel beam side by side with the same deflection under an even load, simple spans.
//   E  modulus of the timber, GPa;  b, h  its section, mm;  I  inertia of the steel beam, 10^6 mm^4;  L  span, m;  w  load on both, kN/m
// Pure function. J, inertia of the timber, 10^6 mm^4;  A, B, stiffness EI of steel and timber, kN m^2;  k, share of the steel, %;  d, deflection, mm;  s, stress in the timber, MPa.
export function sideBeams({ E, b, h, I, L, w }) {
  if (!([E, b, h, I, L, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const J = (b * h ** 3) / 12e6; const B = E * J; const A = 200 * I; const k = (100 * A) / (A + B); return { J, A, B, k, d: (5000 * w * L ** 4) / (384 * (A + B)), s: (6e6 * w * (1 - k / 100) * L * L) / (8 * b * h * h) };
}
