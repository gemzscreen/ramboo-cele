// Safe distance from a gamma source used to test welds, behind a concrete wall.
//   D  dose rate at 1 m with no wall, mSv/h;  t  wall, hv  thickness that halves the rays, mm;  a  allowed dose rate, microsievert/h
// Pure function. D1, dose rate at 1 m behind the wall, microsievert/h;  d, distance, d0, distance with no wall, m.
export function gammaSafe({ D, t, hv, a }) {
  if (!([D, t, hv, a].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = 0.5 ** (t / hv); const D1 = 1000 * D * k; return { k, D1, d: Math.sqrt(D1 / a), d0: Math.sqrt((1000 * D) / a) };
}
