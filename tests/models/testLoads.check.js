// Stage 3 checks for js/models/testLoads.js.
import { testLoads } from '../../js/models/testLoads.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 kN: 8 and 5 mm, 4 mm; 20 kN and 30 kN: 15; 10 + 12 = 22; 20(5)/4 = 25
  const h = testLoads({ P0: 10, a: 8, b: 4, c: 5, PA: 20, PB: 30 });
  near(h.d1, 15, 'd1', 1e-05); near(h.d2, 22, 'd2', 1e-05); near(h.R, 25, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P0: u(5, 20), a: u(5, 12), b: u(3, 7), c: u(3, 6), PA: u(10, 50), PB: u(10, 50) }; let r; try { r = testLoads(v); } catch { continue; }
    near((v.c * v.PA) / v.P0 - (r.R * v.b) / v.P0, 0, 'B is back');
  }
  for (const bad of [{ P0: 0, a: 4, b: 4, c: 5, PA: 20, PB: 30 }]) { let threw = false; try { testLoads(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
