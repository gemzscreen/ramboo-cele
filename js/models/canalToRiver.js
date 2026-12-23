// Water that seeps from a canal to a river through a confined layer of sand.
//   k  m/day;  b  thickness, L  distance, h  difference of the water levels, m;  n  porosity, percent
// Pure function. i;  Q, m^3/day for 100 m of canal;  v, speed of the water between the grains, m/day;  T, days on the way.
export function canalToRiver({ k, b, L, h, n }) {
  if (!([k, b, L, h, n].every((x) => Number.isFinite(x) && x > 0) && n < 100)) throw new RangeError('inputs out of range');
  const i = h / L; const v = (100 * k * i) / n; return { i, Q: 100 * k * i * b, q: k * i, v, T: L / v };
}
