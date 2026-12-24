// Stage 3 checks for js/models/damageSum.js.
import { damageSum } from '../../js/models/damageSum.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 and 200 a day, 10 and 2 million: 0.365(0.1 + 0.1) = 0.073; 13.69863 years
  const h = damageSum({ n1: 1000, n2: 200, N1: 10, N2: 2 });
  near(h.D, 0.073, 'D', 1e-05); near(h.y, 13.698630136986303, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n1: u(500, 4000), n2: u(50, 500), N1: u(10, 100), N2: u(1, 9) }; let r; try { r = damageSum(v); } catch { continue; }
    near((365 * r.y * v.n1) / (v.N1 * 1e6) + (365 * r.y * v.n2) / (v.N2 * 1e6), 1, 'passes until the end');
  }
  for (const bad of [{ n1: 1000, n2: 200, N1: 0, N2: 2 }]) { let threw = false; try { damageSum(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
