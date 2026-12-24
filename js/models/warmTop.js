// Two equal continuous spans whose top gets warmer than the bottom, evenly through the depth. Expansion 10 x 10^-6 per degree. Section with its centroid at mid-depth.
//   L  span, h  depth, m;  q  difference, degrees C;  E  GPa;  I  10^9 mm^4
// Pure function. d, rise at the middle if the middle support were not there, mm;  R, pull down at the middle support, kN;  M, moment there, kN m;  f, stress at the bottom there, MPa.
export function warmTop({ L, h, q, E, I }) {
  if (!([L, h, q, E, I].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = (1e-5 * q) / h; const EI = 1000 * E * I; const M = 1.5 * EI * k; return { k, EI, d: 500 * k * L * L, M, R: (2 * M) / L, f: (M * h) / 2 / I };
}
