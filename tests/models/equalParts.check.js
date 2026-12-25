// Stage 3 checks for js/models/equalParts.js.
import { equalParts } from '../../js/models/equalParts.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 + 2.4
  const h = equalParts({ P: 120, n: 12, i: 2, k: 1 });
  near(h.y, 12.4, 'y', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { P: u(50, 3000), n: u(20, 60), i: u(0.5, 4), k: u(1, 19) }; let r; try { r = equalParts(v); } catch { continue; }
    used++;
    near(equalParts({ ...v, k: 1 }).y, v.P / v.n + (v.P * v.i) / 100, 'first month'); near(equalParts({ ...v, k: 1 }).y - r.y, ((v.k - 1) * v.P * v.i) / (100 * v.n), 'less interest for each part paid');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ P: 600, n: 12, i: 1, k: 13 }]) { let threw = false; try { equalParts(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
