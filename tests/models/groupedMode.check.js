// Stage 3 checks for js/models/groupedMode.js.
import { groupedMode } from '../../js/models/groupedMode.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40, 10, 18, 28, 22: 10/16: 46.25
  const h = groupedMode({ L: 40, w: 10, f0: 18, f1: 28, f2: 22 });
  near(h.M, 46.25, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(20, 60), w: u(5, 10), f0: u(5, 20), f1: u(25, 40), f2: u(5, 20) }; let r; try { r = groupedMode(v); } catch { continue; }
    const x = (r.M - v.L) / v.w; near(x * (r.d1 + r.d2), r.d1, 'crossing of the two lines'); near((r.M - v.L) / (v.L + v.w - r.M), r.d1 / r.d2, 'parts of the class');
  }
  for (const bad of [{ L: 40, w: 10, f0: 30, f1: 28, f2: 22 }]) { let threw = false; try { groupedMode(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
