// Machine on springs with a damper, shaken by a force F sin(2 pi f t): steady movement.
//   m  kg;  k  kN/m;  z  damping, percent of critical;  F  N;  f  Hz;  t  s
// Pure function. fn, natural frequency, Hz;  r, f/fn;  st, F/k, mm;  D, magnification;  X, amplitude, mm;  lag, degrees;  y, place at t, mm;  G, largest force on the ground, N;  at(f), magnification for another frequency.
export function shakenMachine({ m, k, z, F, f, t }) {
  if (!([m, k, z, F].every((x) => Number.isFinite(x) && x > 0) && f >= 0 && t >= 0)) throw new RangeError('inputs out of range');
  const fn = Math.sqrt((1000 * k) / m) / (2 * Math.PI); const c = z / 100; const at = (q) => 1 / Math.hypot(1 - (q / fn) ** 2, (2 * c * q) / fn);
  const r = f / fn; const D = at(f); const st = F / k; const lag = Math.atan2(2 * c * r, 1 - r * r); return { fn, r, st, D, X: D * st, lag: (lag * 180) / Math.PI, y: D * st * Math.sin(2 * Math.PI * f * t - lag), G: F * D * Math.hypot(1, 2 * c * r), at };
}
