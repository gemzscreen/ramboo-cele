// Buses needed on a route in the peak hour.
//   P  passengers an hour in the busier direction at the busiest point;  c  places in a bus, f  share that may be filled, %;  L  route one way, km;  v  km/h with stops;  t  rest at each end, minutes
// Pure function. T, round trip, minutes;  q, departures an hour;  x, buses before rounding;  N, buses.
export function busFleet({ P, c, f, L, v, t }) {
  if (!([P, c, f, L, v, t].every((x) => Number.isFinite(x) && x > 0) && f <= 100)) throw new RangeError('inputs out of range');
  const T = 2 * ((60 * L) / v + t); const q = (100 * P) / (c * f); const x = (q * T) / 60; return { T, q, x, N: Math.ceil(x - 1e-9) };
}
