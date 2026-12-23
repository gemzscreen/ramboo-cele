// Strip footing under a concrete wall: effective depth at which one-way shear needs no stirrups, by 0.75(0.17) sqrt(fc').
//   t  wall, B  footing, m;  D, Lv  kN/m;  fc  MPa
// Pure function, 1 m of wall. q, factored pressure, kPa;  x, overhang, m;  v, design shear stress, kPa;  d, mm;  V, shear at d from the wall, kN.
export function wallFootingDepth({ t, B, D, Lv, fc }) {
  if (!([t, B, D, Lv, fc].every((x) => Number.isFinite(x) && x > 0) && t < B)) throw new RangeError('inputs out of range');
  const q = (1.2 * D + 1.6 * Lv) / B; const x = (B - t) / 2; const vc = 127.5 * Math.sqrt(fc); const d = (q * x) / (q + vc); return { q, x, vc, d: 1000 * d, V: q * (x - d) };
}
