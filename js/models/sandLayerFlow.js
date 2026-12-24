// Water in a full level sand layer between two clays, seen in two standpipes.
//   h1, h2  water levels, l  between the pipes, b  thickness, x  way still to go, m;  k  m/day;  n  porosity, %
// Pure function. i, gradient;  q, flow through 100 m of the layer, m^3/day;  v, speed of the water between the grains, m/day;  t, days for the way x.
export function sandLayerFlow({ h1, h2, l, b, x, k, n }) {
  if (!([h1, h2, l, b, x, k, n].every((x) => Number.isFinite(x) && x > 0) && h1 > h2 && n < 100)) throw new RangeError('inputs out of range');
  const i = (h1 - h2) / l; const v = (100 * k * i) / n; return { i, q: 100 * k * i * b, v, t: x / v };
}
