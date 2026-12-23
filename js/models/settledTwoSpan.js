// Beam on three supports with two equal spans and a uniform load, after the middle support B settles.
//   L  each span, m;  w  load, kN/m;  I  moment of inertia, 10^6 mm^4 (E = 200 GPa);  drop  settlement of B, mm
// Pure function. Reactions in kN; MB, the size of the hogging moment over B, and its change dM in kN.m.
export function settledTwoSpan({ L, w, I, drop }) {
  if (![L, w, I].every((x) => Number.isFinite(x) && x > 0) || !(drop >= 0)) throw new RangeError('inputs must be positive');
  const EI = 200 * I; const lost = (6 * EI * (drop / 1000)) / L ** 3; const RB = 1.25 * w * L - lost; const RA = (2 * w * L - RB) / 2;
  return { EI, lost, RB, RA, MB: (w * L * L) / 2 - RA * L, M0: (w * L * L) / 8, dM: (lost * L) / 2 };
}
