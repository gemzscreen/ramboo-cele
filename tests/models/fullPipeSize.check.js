// Stage 3 checks for js/models/fullPipeSize.js.
import { fullPipeSize } from '../../js/models/fullPipeSize.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.6 m3/s, 0.013, 4 per 1000: 0.6(0.013)(10.079368)/(3.1415927(0.06324555)) = 0.39568; ^0.375 = 0.70637
  const h = fullPipeSize({ Q: 0.6, n: 0.013, S: 4 });
  near(h.D, 0.7063265, 'D', 3e-5);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(0.1, 3), n: u(0.011, 0.02), S: u(1, 15) }; let r; try { r = fullPipeSize(v); } catch { continue; }
    near(((r.D / 4) ** (2 / 3) * Math.sqrt(v.S / 1000)) / v.n, r.V, 'Manning velocity');
  }
  for (const bad of [{ Q: 0.6, n: 0.013, S: 0 }]) { let threw = false; try { fullPipeSize(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
