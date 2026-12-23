// Stage 3 checks for js/models/compassRule.js.
import { compassRule } from '../../js/models/compassRule.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000, 250 m, 30 deg, 0.24: 125; -0.06; 124.94
  const h = compassRule({ P: 1000, S: 250, q: 30, e: 0.24 });
  near(h.dep, 125, 'dep', 1e-05); near(h.corr, -0.06, 'corr', 1e-05); near(h.adj, 124.94, 'adj', 1e-05); near(h.mm, 60, 'mm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(600, 2000), S: u(80, 400), q: u(10, 80), e: u(-0.5, 0.5) }; let r; try { r = compassRule(v); } catch { continue; }
    near(1000 + v.e + (r.corr * v.P) / v.S, 1000, 'corrections in step with the sides close it');
  }
  for (const bad of [{ P: 1000, S: 1250, q: 30, e: 0.24 }]) { let threw = false; try { compassRule(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
