// Wheel that runs down against a constant friction torque and a drag that grows with the speed: I dw/dt = -(c + k w).
//   I  kg m^2;  c  N m;  k  N m s;  n  first speed, rpm
// Pure function. w0, first speed, rad/s;  t, time to stop, s.
export function runDown({ I, c, k, n }) {
  if (!([I, c, k, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w0 = (Math.PI * n) / 30; return { w0, t: (I / k) * Math.log(1 + (k * w0) / c) };
}
