// Stage 3 checks for js/models/rainTank.js.
import { rainTank } from '../../js/models/rainTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 m2, 1500 mm, 80 percent, 60 at 25 L, 120 days: 360; 180; 240 days; 150 m2
  const h = rainTank({ A: 300, R: 1500, C: 80, n: 60, q: 25, T: 120 });
  near(h.V, 360, 'V', 1e-05); near(h.tank, 180, 'tank', 1e-05); near(h.days, 240, 'days', 1e-05); near(h.roof, 150, 'roof', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(80, 600), R: u(800, 2500), C: u(70, 90), n: u(10, 200), q: u(5, 40), T: u(60, 180) }; let r; try { r = rainTank(v); } catch { continue; }
    near(rainTank({ ...v, A: r.roof }).V, r.tank, 'the least roof fills the tank'); near((r.days * v.n * v.q) / 1000, r.V, 'days');
  }
  for (const bad of [{ A: 0, R: 1500, C: 80, n: 60, q: 25, T: 120 }]) { let threw = false; try { rainTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
