// Simple beam turned by a moment at its left support.
//   M  kN m;  L  m;  EI  MN m^2
// Pure function. qA, qB, slopes at the supports, 10^-3 rad;  x, place of the largest deflection from A, m;  y, that deflection, mm;  R, reaction, kN.
export function endMomentBeam({ M, L, EI }) {
  if (!([M, L, EI].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const x = L * (1 - 1 / Math.sqrt(3)); const at = (s) => (M * s * (L - s) * (2 * L - s)) / (6 * L * EI); return { qA: (M * L) / (3 * EI), qB: (M * L) / (6 * EI), x, y: at(x), mid: at(L / 2), R: M / L };
}
