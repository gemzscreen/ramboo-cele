// Pit with a rectangular level bottom and four sloping sides: volume by the prismoidal formula and loose volume to haul.
//   a, b  bottom, m;  d  depth, m;  s  horizontal to one vertical;  w  swell, percent
// Pure function. A0, Am, A1, areas at the bottom, middle and top, m^2;  V, in the ground, m^3;  loose, m^3.
export function pitHaul({ a, b, d, s, w }) {
  if (!([a, b, d, s, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const at = (z) => (a + 2 * s * z) * (b + 2 * s * z); const A0 = at(0); const Am = at(d / 2); const A1 = at(d); const V = (d * (A0 + 4 * Am + A1)) / 6; return { A0, Am, A1, V, loose: V * (1 + w / 100) };
}
