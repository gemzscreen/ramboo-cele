// Body that sinks from rest with a drag in proportion to its speed; vt is the steady speed.
//   a  acceleration at the start, m/s^2;  vt  steady speed, m/s;  t  time, s
// Pure function. v, speed after t, m/s;  x, way made, m.
export function slowFall({ a, vt, t }) {
  if (!([a, vt, t].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const T = vt / a; const e = Math.exp(-t / T); return { T, v: vt * (1 - e), x: vt * (t - T * (1 - e)) };
}
