// Building as one mass on columns, shaken by a steady ground motion of 20 mm to each side. Steady state.
//   T  period of the building, s;  Tg  period of the ground, s;  z  damping, percent;  t  time, s
// Pure function. rho = T/Tg;  D  dynamic factor;  most  largest sway against the ground, mm;  ug, u  ground and sway at t, mm;  force  largest force in the columns, percent of the weight.
export function groundSway({ T, Tg, z, t }) {
  if (!([T, Tg, z].every((x) => Number.isFinite(x) && x > 0) && t >= 0)) throw new RangeError('inputs out of range');
  const rho = T / Tg; const c = z / 100; const p = 1 - rho * rho; const q = 2 * c * rho; const D = 1 / Math.hypot(p, q); const most = 20 * rho * rho * D; const lag = Math.atan2(q, p); const w = (2 * Math.PI) / Tg;
  return { rho, D, most, lag, ug: 20 * Math.sin(w * t), u: most * Math.sin(w * t - lag), force: (100 * (most / 1000) * ((2 * Math.PI) / T) ** 2) / 9.81 };
}
