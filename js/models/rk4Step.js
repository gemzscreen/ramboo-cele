// One step of the fourth-order Runge-Kutta method for dv/dt = 9.81 - c v, from rest.
//   c  drag factor, 1/s;  h  step, s
// Pure function. k1 to k4, slopes, m/s^2;  v, m/s;  exact, m/s.
export function rk4Step({ c, h }) {
  if (!([c, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f = (v) => 9.81 - c * v; const k1 = f(0); const k2 = f((h * k1) / 2); const k3 = f((h * k2) / 2); const k4 = f(h * k3); return { k1, k2, k3, k4, v: (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6, exact: (9.81 / c) * (1 - Math.exp(-c * h)) };
}
