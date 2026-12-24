// Train between two stations, also when it never reaches its top speed.
//   d  distance, km;  V  top speed, km/h;  a  speeding up, b  braking, m/s^2;  w  wait, s
// Pure function. full, whether the top speed is reached;  u, highest speed, m/s;  t1, t2, times of the end of speeding up and the start of braking, run, time of the ride, s;  Vm, mean speed with the wait, km/h;  lost, time more than at top speed all the way without a stop, s.
export function trainHop({ d, V, a, b, w }) {
  if (!([d, V, a, b].every((x) => Number.isFinite(x) && x > 0) && Number.isFinite(w) && w >= 0)) throw new RangeError('inputs out of range');
  const D = 1000 * d; const top = V / 3.6; const peak = Math.sqrt((2 * D * a * b) / (a + b)); const full = peak >= top; const u = Math.min(top, peak);
  const t1 = u / a; const t2 = t1 + (full ? (D - (u * u) / (2 * a) - (u * u) / (2 * b)) / u : 0); const run = t2 + u / b; return { full, u, t1, t2, run, T: run + w, Vm: (3.6 * D) / (run + w), lost: run + w - D / top };
}
