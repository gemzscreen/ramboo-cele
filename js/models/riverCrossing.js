// Boat that lands at the point straight across a river.
//   v  speed in still water, c  current, m/s;  B  width, m
// Pure function. u, speed straight across, m/s;  t, time, s;  q, heading upstream of the straight line, degrees.
export function riverCrossing({ v, c, B }) {
  if (!([v, c, B].every((x) => Number.isFinite(x) && x > 0) && c < v)) throw new RangeError('inputs out of range');
  const u = Math.sqrt(v * v - c * c); return { u, t: B / u, q: (Math.asin(c / v) * 180) / Math.PI };
}
