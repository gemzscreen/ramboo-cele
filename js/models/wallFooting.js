// Strip footing below a concrete wall, for each meter of wall.
//   D, Lv  dead and live load, kN/m;  q  net allowable soil pressure, kPa;  B  width provided, t  wall thickness, d  effective depth, m
// Pure function. NSCP 2015 load combination 1.2D + 1.6L; moment at the face of the wall, shear at d from it, per meter.
export function wallFooting({ D, Lv, q, B, t, d }) {
  if (![D, Lv, q, B, t, d].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const arm = (B - t) / 2; if (!(arm > d)) throw new RangeError('the projection must be longer than d');
  const qu = (1.2 * D + 1.6 * Lv) / B;
  return { need: (D + Lv) / q, wu: 1.2 * D + 1.6 * Lv, qu, arm, Mu: (qu * arm * arm) / 2, Vu: qu * (arm - d) };
}
