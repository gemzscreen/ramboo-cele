// Stage 3 checks for js/models/airChamber.js.
import { airChamber } from '../../js/models/airChamber.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: rise = 1000(1200)(2) Pa = 2400 kPa; 4(20)/1200 = 0.0666667 s; A = 2.0106193e-4 m²; energy 0.5(1000)A(20)(4) = 8.0424772 J
  const h = airChamber({ L: 20, V: 2, C: 0.5, t: 0 }); near(h.bang, 2400, 'bang'); near(h.T, 0.0666667, 'T', 1e-5); near(h.E, 8.0424772, 'E', 1e-5); near(h.p, 300, 'p at the start');
  for (let i = 0; i < Math.min(runs, 150); i++) {
    const v = { L: u(5, 50), V: u(0.5, 3), C: u(0.1, 2), t: 0 }; const r = airChamber(v); const A = 2.010619298e-4; const P = 401300;
    for (const [, p, air, s] of r.series.filter((x, k) => k % 125 === 0)) near(500 * A * v.L * s * s + P * (v.C / 1000) * Math.log(v.C / air) - (P * (v.C - air)) / 1000, r.E, 'energy is kept', 1e-3 * Math.max(1, 1 / r.E));
    const top = Math.max(...r.series.map((x) => x[1])); if (top > r.peak * 1.0001) failures.push(`a pressure above the peak: ${top} over ${r.peak}`); if (r.series.some((x) => x[3] < 0)) near(top, r.peak, 'peak', 5e-3); if (r.peak >= 300 + r.bang) failures.push('the chamber makes it worse');
  }
  for (const bad of [{ L: 20, V: 2, C: 0, t: 0 }]) { let threw = false; try { airChamber(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
