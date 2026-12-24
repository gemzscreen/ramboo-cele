// Bags of cement set out in rows on a road base that is stabilized in place.
//   t  finished base, mm;  g  dry density of the soil in it, kg/m^3;  c  cement, % of the dry soil by mass;  w  road, m;  n  bags in a row;  b  bag, kg
// Pure function. a, cement for a square metre, kg;  d, distance between rows, m.
export function cementBase({ t, g, c, w, n, b }) {
  if (!([t, g, c, w, n, b].every((x) => Number.isFinite(x) && x > 0) && Number.isInteger(n))) throw new RangeError('inputs out of range');
  const a = ((t / 1000) * g * c) / 100; return { a, d: (n * b) / (a * w) };
}
