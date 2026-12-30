// Punching shear of a flat slab around an inner square column. NSCP 2015 Section 422.6.5.
//   L  panel side, m;  c  column side, d  effective depth, mm;  fc  MPa;  q  factored load with the slab, kPa
// Pure function. b0, critical perimeter, mm;  V, factored shear, kN;  vc, shear strength of the concrete, MPa;  R, design strength, kN;  qm, largest factored load, kPa.
export function slabPunch({ L, c, d, fc, q }) {
  if (!([L, c, d, fc, q].every((x) => Number.isFinite(x) && x > 0) && c + d < 1000 * L)) throw new RangeError('inputs out of range');
  const s = c + d; const b0 = 4 * s; const vc = Math.min(0.33, 0.083 * ((40 * d) / b0 + 2)) * Math.sqrt(fc); const area = L * L - (s / 1000) ** 2; const R = (0.75 * vc * b0 * d) / 1000; return { s, b0, vc, area, V: q * area, R, qm: R / area };
}
