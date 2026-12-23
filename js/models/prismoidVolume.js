// Volume of a cut by the prismoidal formula.
//   A1, Am, A2  end, middle and end areas, m^2;  L  m
// Pure function. V;  ends, by the mean of the end areas;  middle, by the middle area, m^3.
export function prismoidVolume({ A1, Am, A2, L }) {
  if (!([A1, Am, A2, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { V: (L * (A1 + 4 * Am + A2)) / 6, ends: (L * (A1 + A2)) / 2, middle: L * Am };
}
