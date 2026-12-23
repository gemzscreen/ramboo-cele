// Shares of sand and clay in the part of a soil finer than 2 mm, and the activity of the clay.
//   p2, p05, p002  percent finer than 2, 0.05 and 0.002 mm;  LL, PL  liquid and plastic limits, percent
// Pure function. sand, silt, clay, percent of the part finer than 2 mm;  PI;  act, activity.
export function soilTexture({ p2, p05, p002, LL, PL }) {
  if (!([p2, p05, p002, LL, PL].every((x) => Number.isFinite(x) && x > 0) && p2 <= 100 && p2 > p05 && p05 > p002 && LL > PL)) throw new RangeError('inputs out of range');
  const clay = (100 * p002) / p2; const PI = LL - PL; return { sand: (100 * (p2 - p05)) / p2, silt: (100 * (p05 - p002)) / p2, clay, PI, act: PI / clay };
}
