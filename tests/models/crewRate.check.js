// Stage 3 checks for js/models/crewRate.js.
import { crewRate } from '../../js/models/crewRate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 900 + 3(750) + 8(600) = 7950; 7950(1.2)/18 = 530
  const h = crewRate({ m: 3, l: 8, wf: 900, wm: 750, wl: 600, b: 20, q: 18 });
  near(h.wages, 7950, 'wages', 1e-05); near(h.cost, 530, 'cost', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(2, 6), l: u(5, 15), wf: u(800, 1200), wm: u(650, 900), wl: u(500, 700), b: u(10, 30), q: u(10, 40) }; let r; try { r = crewRate(v); } catch { continue; }
    near((r.cost * v.q) / (1 + v.b / 100) - v.wf - v.m * v.wm, v.l * v.wl, 'pay of the laborers');
  }
  for (const bad of [{ m: 3, l: 8, wf: 900, wm: 750, wl: 600, b: 20, q: 0 }]) { let threw = false; try { crewRate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
