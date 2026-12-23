// Stage 3 checks for js/models/evenCounts.js.
import { evenCounts } from '../../js/models/evenCounts.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30, 38, 52: 40; (100 + 4 + 144)/40 = 6.2
  const h = evenCounts({ a: 30, b: 38, c: 52 });
  near(h.E, 40, 'E', 1e-05); near(h.X, 6.2, 'X', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(20, 60), b: u(20, 60), c: u(20, 60) }; let r; try { r = evenCounts(v); } catch { continue; }
    near(r.X + 1, (3 * (v.a ** 2 + v.b ** 2 + v.c ** 2)) / (v.a + v.b + v.c) - (v.a + v.b + v.c) + 1, 'short form');
  }
  for (const bad of [{ a: 30, b: 38, c: 0 }]) { let threw = false; try { evenCounts(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
