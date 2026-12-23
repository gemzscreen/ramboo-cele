// Beam bar with a standard hook in a column, Grade 420, normal weight concrete, uncoated.
//   db  bar, mm;  fc  MPa;  c  concrete behind the hook, mm
// Pure function. sq, root of f'c;  base, development length of the hook without the cover factor, mm;  ldh, with 0.7 and the least values 8db and 150 mm;  h, least depth of the column;  ld, straight bar, short equation, factor 1.7 from 22 mm up and 2.1 below;  ldt, the same for a top bar.
export function hookedBar({ db, fc, c }) {
  if (!([db, fc, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const sq = Math.sqrt(fc); const base = ((0.24 * 420) / sq) * db; const ldh = Math.max(0.7 * base, 8 * db, 150); const k = db >= 22 ? 1.7 : 2.1; return { sq, base, ldh, h: ldh + c, k, ld: Math.max(300, (420 * db) / (k * sq)), ldt: Math.max(300, (1.3 * 420 * db) / (k * sq)) };
}
