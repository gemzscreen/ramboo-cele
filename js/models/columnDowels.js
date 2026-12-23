// Column bars that carry compression into a footing (NSCP 2015 section 425, metric).
//   db  bar, mm;  fc, fy  MPa, fy up to 420;  dm  bars of the footing mat, mm;  cc  cover, mm
// Pure function. a = 0.24 fy db/sqrt(fc'), b = 0.043 fy db, ldc = larger, at least 200;  lap, compression lap splice, 0.071 fy db, at least 300;  T, least footing depth: ldc + bend + 2dm + cover;  bend, depth of the 90 degree bend in bar diameters: inside radius 3db up to 25 mm, 4db above, and the bar itself.
export function columnDowels({ db, fc, fy, dm, cc }) {
  if (!([db, fc, fy, dm, cc].every((x) => Number.isFinite(x) && x > 0) && fy <= 420 && fc >= 21)) throw new RangeError('inputs out of range');
  const a = (0.24 * fy * db) / Math.min(Math.sqrt(fc), 8.3); const b = 0.043 * fy * db; const ldc = Math.max(a, b, 200); const lap = Math.max(0.071 * fy * db, 300); const bend = db <= 25 ? 4 : 5; return { a, b, ldc, lap, bend, T: ldc + bend * db + 2 * dm + cc };
}
