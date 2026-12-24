// Train between two stations: speeds up evenly, runs at its top speed, brakes evenly, then waits.
//   d  distance, km;  V  top speed, km/h;  a  speeding up, b  braking, m/s^2;  w  wait, s
// Pure function. T, time from one start to the next, s;  Vm, mean speed with the wait, km/h.
export function stationHop({ d, V, a, b, w }) {
  if (!([d, V, a, b, w].every((x) => Number.isFinite(x) && x > 0) && (V / 3.6) ** 2 * (0.5 / a + 0.5 / b) <= 1000 * d)) throw new RangeError('inputs out of range');
  const u = V / 3.6; const T = (1000 * d) / u + u / (2 * a) + u / (2 * b) + w; return { u, T, Vm: (3600 * d) / T, run: T - w };
}
