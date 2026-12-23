// Stage 3 checks for js/models/haulCost.js.
import { haulCost } from '../../js/models/haulCost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m3, 8 km, 30 and 40 km/h, 8 min, 2000 pesos: 16 + 12 + 8 = 36; 500/36 = 13.8888889; 144
  const h = haulCost({ C: 10, L: 8, v1: 30, v2: 40, f: 8, R: 2000 });
  near(h.cycle, 36, 'cycle', 1e-05); near(h.out, 13.8888889, 'out', 1e-05); near(h.cost, 144, 'cost', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(5, 18), L: u(2, 20), v1: u(20, 40), v2: u(30, 60), f: u(5, 15), R: u(1200, 3000) }; let r; try { r = haulCost(v); } catch { continue; }
    const day = (8 * 50) / r.cycle; near((8 * v.R) / (day * v.C), r.cost, 'one day of work');
  }
  for (const bad of [{ C: 10, L: 8, v1: 0, v2: 40, f: 8, R: 2000 }]) { let threw = false; try { haulCost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
