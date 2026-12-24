// Stage 3 checks for js/models/openLink.js.
import { openLink } from '../../js/models/openLink.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 x 20 mm, 50 mm, 40 kN, 150 MPa: 20 and 60: 80, 40; 75 kN
  const h = openLink({ b: 100, t: 20, e: 50, P: 40, fa: 150 });
  near(h.f1, 80, 'f1', 1e-05); near(h.f2, 40, 'f2', 1e-05); near(h.Pa, 75, 'Pa', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(60, 150), t: u(10, 30), e: u(30, 120), P: u(5, 60), fa: u(120, 165) }; let r; try { r = openLink(v); } catch { continue; }
    near((((r.f1 - r.f2) / 2) * v.b * v.t) / 1000, v.P, 'the stresses add up to the pull');
  }
  for (const bad of [{ b: 100, t: 20, e: 10, P: 40, fa: 150 }]) { let threw = false; try { openLink(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
