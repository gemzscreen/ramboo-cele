// Pulley held on a shaft by a flat key that is half in the shaft and half in the pulley.
//   N  power, kW;  s  turns per minute;  d  shaft, b  width, t  thickness, L  length of the key, mm
// Pure function. T, torque, N m;  F, force on the key, kN;  q, shear stress, f, bearing stress, MPa.
export function keyedShaft({ N, s, d, b, t, L }) {
  if (!([N, s, d, b, t, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const T = (30000 * N) / (Math.PI * s); const F = (2 * T) / d; return { T, F, q: (1000 * F) / (b * L), f: (2000 * F) / (t * L) };
}
