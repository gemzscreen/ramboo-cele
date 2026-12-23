// Book value of a machine written off by the hours it works.
//   C, S  cost and salvage value, thousand pesos;  H  total hours;  h  hours worked so far
// Pure function. perHour, thousand pesos;  D, written off;  BV, thousand pesos.
export function outputDepreciation({ C, S, H, h }) {
  if (!([C, S, H, h].every((x) => Number.isFinite(x) && x > 0) && C > S && h <= H)) throw new RangeError('inputs out of range');
  const perHour = (C - S) / H; const D = perHour * h; return { perHour, D, BV: C - D };
}
