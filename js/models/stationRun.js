// Train between two stations: steady pickup to a top speed, level speed, steady braking to a stop.
//   V  top speed, km/h;  a, b  pickup and braking, m/s^2;  D  distance between stations, m
// Pure function. Distances in m, times in s, average speed in km/h.
export function stationRun({ V, a, b, D }) {
  if (!([V, a, b, D].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const v = V / 3.6; const s1 = v ** 2 / (2 * a); const s3 = v ** 2 / (2 * b); const s2 = D - s1 - s3; if (!(s2 > 0)) throw new RangeError('the stations are too close');
  const t1 = v / a; const t2 = s2 / v; const t3 = v / b; const time = t1 + t2 + t3; return { v, s1, s2, s3, t1, t2, t3, time, avg: (3.6 * D) / time };
}
