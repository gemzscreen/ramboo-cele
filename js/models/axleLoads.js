// Standard axle loads on the design lane over the life of a pavement.
//   T  trucks a day in the design lane in the first year;  F  standard axles for each truck;  g  growth, %;  n  years
// Pure function. first, axles in the first year;  factor;  W, million axles.
export function axleLoads({ T, F, g, n }) {
  if (!([T, F, g, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = g / 100; const factor = ((1 + q) ** n - 1) / q; const first = 365 * T * F; return { first, factor, W: (first * factor) / 1e6 };
}
