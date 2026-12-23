// Stage 3 checks for js/models/sieveCurve.js.
import { sieveCurve } from '../../js/models/sieveCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40, 80, 155, 125, 60 g: 225/500 = 45%; 100/500 = 20%; sand 420/500 = 84%; D30 = 0.15(2.83333)^0.4 = 0.22751515
  const h = sieveCurve({ m4: 40, m10: 80, m40: 155, m100: 125, m200: 60 });
  near(h.P40, 45, 'P40', 1e-05); near(h.sand, 84, 'sand', 1e-05); near(h.D30, 0.22751515, 'D30', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m4: u(10, 80), m10: u(40, 120), m40: u(80, 190), m100: u(80, 180), m200: u(20, 70) }; let r; try { r = sieveCurve(v); } catch { continue; }
    near((v.m100 + v.m200 + r.pan) / 5, r.P40, 'passing, from below'); near(Math.log(r.D30 / 0.15) / Math.log(0.425 / 0.15), (30 - r.P100) / (r.P40 - r.P100), 'semilog line'); near(v.m4 + 5 * r.sand + r.pan, 500, 'all of the sample');
  }
  for (const bad of [{ m4: 40, m10: 80, m40: 155, m100: 125, m200: 160 }]) { let threw = false; try { sieveCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
