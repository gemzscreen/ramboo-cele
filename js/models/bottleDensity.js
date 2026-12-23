// Can weighed empty, full of fresh water and full of brine.
//   W0, Ww, Wb  the three weights, N;  st  specific gravity wanted after dilution
// Pure function. V, volume of the can, liters;  s, specific gravity of the brine;  add, fresh water to add, liters. Volumes add up.
export function bottleDensity({ W0, Ww, Wb, st }) {
  if (!([W0, Ww, Wb, st].every((x) => Number.isFinite(x) && x > 0) && Ww > W0 && st > 1)) throw new RangeError('inputs out of range');
  const V = (Ww - W0) / 9.81; const s = (Wb - W0) / (Ww - W0); if (!(s > st)) throw new RangeError('the brine is already lighter');
  return { V, s, add: (V * (s - st)) / (st - 1) };
}
