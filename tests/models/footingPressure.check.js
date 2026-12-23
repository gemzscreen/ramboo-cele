// Footing pressure, against equilibrium of the soil reaction.
import { footingPressure } from '../../js/models/footingPressure.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: B = 2, L = 3, P = 600, e = 0.6 (outside L/6 = 0.5): contact 2.7 m, qmax = 1200/5.4 = 222.222 kPa.
  const h = footingPressure({ B: 2, L: 3, P: 600, e: 0.6 });
  near(h.contact, 2.7, 'contact'); near(h.qmax, 222.2222222, 'qmax'); near(footingPressure({ B: 2, L: 3, P: 600, e: 0.25 }).qmax, 150, 'qmax inside');
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1, 4), L: u(1.5, 5), P: u(100, 2000) }; v.e = v.L * u(-0.48, 0.48);
    const r = footingPressure(v); const tri = ((r.qmax - r.qmin) * r.contact * v.B) / 2; const box = r.qmin * r.contact * v.B;
    near(tri + box, v.P, 'sum of the pressure'); near((tri * (r.contact * 2) / 3 + (box * r.contact) / 2) / v.P, v.L / 2 + Math.abs(v.e) - (v.L - r.contact), 'line of the reaction');
    if (r.qmin < -1e-9) failures.push('soil in tension');
  }
  return failures;
}
