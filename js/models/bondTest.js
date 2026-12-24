// Deformed bar pulled out of a concrete block, bonded over a short length.
//   db  bar, lb  bonded length, mm;  P  pull at which the bar slips, kN;  fy  MPa
// Pure function. fs, stress in the bar, u, average bond stress, MPa;  Ly, bonded length at which the bar would just yield, mm.
export function bondTest({ db, lb, P, fy }) {
  if (!([db, lb, P, fy].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const fs = (4000 * P) / (Math.PI * db * db); const u = (1000 * P) / (Math.PI * db * lb); return { fs, u, Ly: (db * fy) / (4 * u) };
}
