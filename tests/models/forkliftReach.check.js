// Stage 3 checks for js/models/forkliftReach.js.
import { forkliftReach } from '../../js/models/forkliftReach.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2500 kg, 450, 500 and 800 mm: 2500(950)/1250 = 1900
  const h = forkliftReach({ Q: 2500, a: 450, b: 500, c: 800 });
  near(h.M, 2375, 'M', 1e-05); near(h.P, 1900, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(1000, 5000), a: u(300, 600), b: u(400, 600), c: u(600, 1500) }; let r; try { r = forkliftReach(v); } catch { continue; }
    near((r.P * (v.a + v.c)) / 1000, r.M, 'the same moment');
  }
  for (const bad of [{ Q: 2500, a: 450, b: 500, c: 0 }]) { let threw = false; try { forkliftReach(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
