// Round plate that turns on a thin film of oil.
//   D  diameter, t  film, mm;  m  viscosity, Pa s;  N  turns per minute
// Pure function. q, shear stress at the edge, Pa;  T, torque, N m;  P, power, W.
export function oilDisc({ D, t, m, N }) {
  if (!([D, t, m, N].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w = (2 * Math.PI * N) / 60; const R = D / 2000; const q = (m * w * R) / (t / 1000); const T = (Math.PI * q * R ** 3) / 2; return { w, q, T, P: T * w };
}
