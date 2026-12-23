// Steel base plate under an axially loaded wide-flange column, on a footing with the same area as the plate.
//   Pu  factored load, kN;  d, bf  column depth and flange width, mm;  N, B  plate sides along d and bf, mm;  fc  concrete, Fy  plate, MPa
// NSCP 2015 Section 510.8 (bearing on concrete, phi = 0.65) and plate bending with phi = 0.90 on projections m and n.
// Pure function. A1 in mm^2, fp in MPa, lengths in mm.
export function columnBasePlate({ Pu, d, bf, N, B, fc, Fy = 248 }) {
  if (![Pu, d, bf, N, B, fc, Fy].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const A1 = (Pu * 1000) / (0.65 * 0.85 * fc); const fp = (Pu * 1000) / (N * B); const m = (N - 0.95 * d) / 2; const n = (B - 0.8 * bf) / 2;
  if (!(m > 0 && n > 0)) throw new RangeError('the plate is smaller than the column'); const l = Math.max(m, n);
  return { A1, fp, m, n, l, t: l * Math.sqrt((2 * fp) / (0.9 * Fy)) };
}
