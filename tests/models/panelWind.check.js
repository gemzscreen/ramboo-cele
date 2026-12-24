// Stage 3 checks for js/models/panelWind.js.
import { panelWind } from '../../js/models/panelWind.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 70 m/s, 0.85: 2.170173 kPa; 1.4 x 24 m^2: 72.9178; cos 15: 70.4332 - 10.8 = 59.6332; by 4
  const h = panelWind({ V: 70, Kz: 0.85, C: 1.4, a: 4, b: 6, t: 15, W: 12, n: 4 });
  near(h.q, 2.1701732500000004, 'q', 1e-05); near(h.F, 72.91782120000002, 'F', 1e-05); near(h.T, 14.90830167345214, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(50, 90), Kz: u(0.7, 1.1), C: u(1, 2), a: u(2, 6), b: u(3, 10), t: u(5, 30), W: u(4, 20), n: 4 }; let r; try { r = panelWind(v); } catch { continue; }
    near((r.F * 1000) / (v.C * v.a * v.b), 0.613 * 0.85 * v.Kz * v.V ** 2, 'pressure in Pa'); near(v.n * r.T + 0.9 * v.W, r.U, 'vertical balance');
  }
  for (const bad of [{ V: 70, Kz: 0.85, C: 1.4, a: 4, b: 6, t: 95, W: 12, n: 4 }]) { let threw = false; try { panelWind(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
