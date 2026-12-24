// Drivers who choose between two roads until both take the same time.
//   q  all cars, hundreds per hour;  a, c  free travel times, min;  b, d  extra minutes for each hundred cars per hour
// Pure function. x, y, cars on each road, hundreds per hour;  cars, on the first road per hour;  t, common time, min;  free, share by free times only.
export function twoRoutes({ q, a, b, c, d }) {
  if (!([q, a, b, c, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const x = (c - a + d * q) / (b + d); if (!(x > 0 && x < q)) throw new RangeError('one road stays empty'); return { x, cars: 100 * x, y: q - x, t: a + b * x, free: (q * c) / (a + c) };
}
