// Steel tube, both ends pinned, load off its center by the same amount at both ends. Secant formula, E = 200 GPa.
//   A  mm^2;  I  1e6 mm^4;  c  half depth, mm;  L  m;  P  kN;  e  mm
// Pure function. Pe, Euler load, kN;  y, sideways bend at the middle, mm;  M, moment there, kN.m;  f, largest stress, MPa.
export function eccentricStrut({ A, I, c, L, P, e }) {
  if (!([A, I, c, L, P, e].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Pe = (Math.PI ** 2 * 200 * I) / (L * L); if (P >= Pe) throw new RangeError('it buckles'); const y = e * (1 / Math.cos((Math.PI / 2) * Math.sqrt(P / Pe)) - 1); const M = (P * (e + y)) / 1000; return { Pe, y, M, f: (1000 * P) / A + (M * c) / I };
}
