// Stage 3 checks for js/models/headOffice.js.
import { headOffice } from '../../js/models/headOffice.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 of 200 million, 12 million, 300 days, 45: 2.4 million; 8000 a day; 360 thousand
  const h = headOffice({ P: 40, C: 200, H: 12, D: 300, d: 45 });
  near(h.a, 2.4, 'a', 1e-05); near(h.X, 360, 'X', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(20, 90), C: u(100, 400), H: u(5, 40), D: u(200, 500), d: u(20, 120) }; let r; try { r = headOffice(v); } catch { continue; }
    near((r.X / 1000 / v.H) * (v.C / v.P) * (v.D / v.d), 1, 'three shares');
  }
  for (const bad of [{ P: 300, C: 200, H: 12, D: 300, d: 45 }]) { let threw = false; try { headOffice(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
