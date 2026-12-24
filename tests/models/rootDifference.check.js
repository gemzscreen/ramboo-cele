// Stage 3 checks for js/models/rootDifference.js.
import { rootDifference } from '../../js/models/rootDifference.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m and 16 m^2: 3 m; at x = 10^7 about 3.00000035
  const h = rootDifference({ a: 6, c: 16 });
  near(h.L, 3, 'L', 1e-05); near(h.far, 3.00000035, 'far', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 60), c: u(1, 3600) }; let r; try { r = rootDifference(v); } catch { continue; }
    near(r.far, r.L, 'close to the limit far away', 1e-3);
  }
  for (const bad of [{ a: 0, c: 16 }]) { let threw = false; try { rootDifference(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
