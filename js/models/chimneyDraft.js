// Draft of a chimney: the lighter hot gas inside against the air outside, at 101.3 kPa, both taken as dry air (R = 287 J/(kg K)).
//   h  height, m;  a  air outside, b  gas inside, degrees C
// Pure function. ro, ri, densities, kg/m^3;  p, draft, Pa.
export function chimneyDraft({ h, a, b }) {
  if (!([h, a, b].every((x) => Number.isFinite(x)) && h > 0 && a > -273 && b > a)) throw new RangeError('inputs out of range');
  const d = (t) => 101300 / (287 * (t + 273)); return { ro: d(a), ri: d(b), p: 9.81 * h * (d(a) - d(b)) };
}
