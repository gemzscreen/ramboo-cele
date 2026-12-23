// Stage 3 checks for js/models/eccentricBearing.js.
import { eccentricBearing } from '../../js/models/eccentricBearing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2.4 x 3 m, 900 kN, 180 kN.m, 1.2 m, 18: e 0.2, 2.0 m; 397.44 + 282.6 = 680.04; 680.04(6)/900 = 4.5336
  const h = eccentricBearing({ B: 2.4, L: 3, P: 900, M: 180, D: 1.2, y: 18 });
  near(h.Be, 2, 'Be', 1e-05); near(h.qu, 680.04, 'qu', 1e-05); near(h.FS, 4.5336, 'FS', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1.5, 3), L: u(3, 5), P: u(400, 1500), M: u(50, 200), D: u(0.8, 2), y: u(16, 20) }; let r; try { r = eccentricBearing(v); } catch { continue; }
    near(v.P * (v.B / 2 - r.e), v.P * (v.B / 2) - v.M, 'the load is over the middle of the effective width'); near(r.Be / 2, v.B / 2 - r.e, 'half of the effective width'); const c = eccentricBearing({ ...v, M: 1e-9 }); near(c.Be, v.B, 'no moment', 1e-6);
  }
  for (const bad of [{ B: 2, L: 3, P: 100, M: 150, D: 1, y: 18 }]) { let threw = false; try { eccentricBearing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
