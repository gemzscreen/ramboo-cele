// Mean force on a worker who is stopped by a lanyard with a shock absorber.
//   m  kg;  h  free fall, d  distance in which the worker is stopped, m;  g = 9.81
// Pure function. W, weight, F, force, kN;  v, speed at the end of the free fall, m/s.
export function fallForce({ m, h, d }) {
  if (!([m, h, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const W = (m * 9.81) / 1000; return { W, F: (W * (h + d)) / d, v: Math.sqrt(2 * 9.81 * h) };
}
