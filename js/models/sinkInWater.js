// Body that sinks from rest against a drag in proportion to its speed.
//   W  weight in water, N;  m  mass, kg;  k  drag, N.s/m;  t  s
// Pure function. vt, final speed, v, speed at t, m/s;  tau, s.
export function sinkInWater({ W, m, k, t }) {
  if (!([W, m, k, t].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { vt: W / k, v: (W / k) * (1 - Math.exp((-k * t) / m)), tau: m / k };
}
