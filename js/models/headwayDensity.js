// Flow and density of a traffic stream.
//   h  average time headway (s)   u  space mean speed (km/h)
// Pure function. q = 3600/h, k = q/u.
export function headwayDensity({ h, u }) {
  if (![h, u].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const q = 3600 / h; const k = q / u;
  return { q, k, spacing: 1000 / k };
}
