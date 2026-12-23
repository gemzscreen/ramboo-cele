// Labor cost of a cubic meter of concrete poured by a crew.
//   f, m, l  foremen are one, masons, laborers;  wf, wm, wl  daily wages, pesos;  b  added benefits, percent of the wages;  q  output, m^3 a day
// Pure function. wages, pesos a day;  cost, pesos per m^3.
export function crewRate({ m, l, wf, wm, wl, b, q }) {
  if (!([m, l, wf, wm, wl, q].every((x) => Number.isFinite(x) && x > 0) && b >= 0)) throw new RangeError('inputs out of range');
  const wages = wf + m * wm + l * wl; return { wages, cost: (wages * (1 + b / 100)) / q };
}
