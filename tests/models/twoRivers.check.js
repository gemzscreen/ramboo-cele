// Stage 3 checks for js/models/twoRivers.js.
import { twoRivers } from '../../js/models/twoRivers.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.1 + 0.05 - 0.03 = 0.12; 1 - 0.88^5 = 0.4722681
  const h = twoRivers({ T1: 10, T2: 20, c: 30, n: 5 });
  near(h.p, 0.12, 'p', 1e-05); near(h.P, 47.22680832, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T1: u(8, 30), T2: u(5, 8), c: u(5, 90), n: Math.round(u(2, 15)) }; let r; try { r = twoRivers(v); } catch { continue; }
    let q = 0; for (let j = 0; j < v.n; j++) q += (1 - r.p) ** j * r.p; near(100 * q, r.P, 'first cut in each year'); near(r.p, (1 / v.T1 - r.both) + (1 / v.T2 - r.both) + r.both, 'three separate cases');
  }
  for (const bad of [{ T1: 10, T2: 20, c: 80, n: 5 }]) { let threw = false; try { twoRivers(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
