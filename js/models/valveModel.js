// Small copy of a valve, tested in the same Reynolds number as the real one.
//   n  scale, real size over model size;  V  speed in the real pipe, m/s;  D  real pipe, mm;  a, b  kinematic viscosity of the real liquid and of the model liquid, 10^-6 m^2/s;  s  specific gravity of the real liquid (the model runs with water);  p  pressure drop in the model, kPa
// Pure function. Re;  v, speed in the model, m/s;  q, discharge in the model, L/s;  P, pressure drop of the real valve, kPa.
export function valveModel({ n, V, D, a, b, s, p }) {
  if (!([n, V, D, a, b, s, p].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const v = (V * n * b) / a; const d = D / n; return { d, Re: (1000 * V * D) / a, v, q: (v * Math.PI * d * d) / 4000, P: p * s * (V / v) ** 2 };
}
