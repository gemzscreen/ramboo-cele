// Water to add at the mixer when the aggregates are not saturated surface-dry.
//   W  effective (free) mixing water, kg     S, G  oven-dry sand and gravel, kg
//   ms, mg  total moisture, % of oven-dry    as, ag  absorption, % of oven-dry
// Pure function. Free moisture is positive for wet and negative for thirsty aggregate.
export function batchWater({ W, S, G, ms, as, mg, ag }) {
  if (![W, S, G].every((x) => Number.isFinite(x) && x > 0) || ![ms, as, mg, ag].every((x) => Number.isFinite(x) && x >= 0)) throw new RangeError('invalid moisture input');
  const freeSand = (S * (ms - as)) / 100;
  const freeGravel = (G * (mg - ag)) / 100;
  return { freeSand, freeGravel, add: W - freeSand - freeGravel };
}
