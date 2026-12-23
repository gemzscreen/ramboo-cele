// Stage 3 checks for js/models/twoWayTable.js.
import { twoWayTable } from '../../js/models/twoWayTable.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10, 14, 18, 26, 6.25 m, 3 m: 11; 20; 15.5
  const h = twoWayTable({ A: 10, B: 14, C: 18, D: 26, w: 6.25, c: 3 });
  near(h.top, 11, 'top', 1e-05); near(h.low, 20, 'low', 1e-05); near(h.z, 15.5, 'z', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(5, 20), B: u(5, 30), C: u(10, 30), D: u(10, 50), w: u(5, 10), c: u(2, 4) }; let r; try { r = twoWayTable(v); } catch { continue; }
    near(r.z, (v.A * (10 - v.w) * (4 - v.c) + v.B * (v.w - 5) * (4 - v.c) + v.C * (10 - v.w) * (v.c - 2) + v.D * (v.w - 5) * (v.c - 2)) / 10, 'four weights');
  }
  for (const bad of [{ A: 10, B: 14, C: 18, D: 26, w: 12, c: 3 }]) { let threw = false; try { twoWayTable(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
