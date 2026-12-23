// Tension development length of uncoated deformed bars larger than 20 mm, and the Class B lap splice.
//   db  bar diameter, mm;  cover  from the bar center to the nearest face, spacing  center to center, mm;  fc, fy  MPa
//   top  true for bars with more than 300 mm of fresh concrete below them
// NSCP 2015 Section 425.4.2.3 (normal-weight concrete, no credit for ties: Ktr = 0) and Section 425.5.2.
// Pure function. Lengths in mm, not less than 300.
export function developmentLength({ db, cover, spacing, fc, fy = 420, top = true }) {
  if (![db, cover, spacing, fc, fy].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(db > 20)) throw new RangeError('bars of 20 mm or less use another size factor');
  const cb = Math.min(cover, spacing / 2); const ratio = cb / db; const used = Math.min(2.5, ratio); const psi = top ? 1.3 : 1;
  const base = (fy * psi * db) / (1.1 * Math.sqrt(fc) * used);
  return { cb, ratio, used, psi, ld: Math.max(300, base), lap: Math.max(300, 1.3 * base) };
}
