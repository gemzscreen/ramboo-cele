// Stage 3 checks for js/models/consolidationRate.js.
import { consolidationRate } from '../../js/models/consolidationRate.js';
import { terzaghiLayer } from '../../js/models/terzaghiLayer.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 mm, 5 min: cv = 0.197(0.01)²/5 = 3.94e-6 m²/min = 2.070864 m²/yr; H = 4: t50 = 0.197(4)/2.070864 = 0.380518 yr; t90, one face = 0.848(16)/2.070864 = 6.551855 yr.
  const h = consolidationRate({ hs: 20, t50: 5, H: 4 });
  near(h.cv, 2.070864, 'cv'); near(h.field50, 0.380518, 't50', 1e-5); near(h.field90, 6.551855, 't90', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { hs: u(15, 40), t50: u(1, 40), H: u(1, 10) }; const r = consolidationRate(v);
    // Same drainage and degree: the times go with the square of the thickness.
    near(r.field50, (v.t50 / 525600) * ((v.H * 1000) / v.hs) ** 2, 't50 by similarity');
    near(r.field90 / r.field50, (4 * 0.848) / 0.197, 'ratio of the times');
    near(terzaghiLayer({ cv: r.cv, H: v.H, t: r.field50, drains: 2 }).U, 50, 'U at t50', 2e-3); near(terzaghiLayer({ cv: r.cv, H: v.H, t: r.field90, drains: 1 }).U, 90, 'U at t90', 1e-3);
  }
  for (const bad of [{ hs: 0, t50: 5, H: 4 }, { hs: 20, t50: -1, H: 4 }]) { let threw = false; try { consolidationRate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
