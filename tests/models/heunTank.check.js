// Stage 3 checks for js/models/heunTank.js.
import { heunTank } from '../../js/models/heunTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.5, 0.2, 1 m, 2 min: 0.3; 1.6; 0.5 - 0.2(1.26491106) = 0.247017788; 1.547017788
  const h = heunTank({ q: 0.5, k: 0.2, y0: 1, h: 2 });
  near(h.yp, 1.6, 'yp', 1e-05); near(h.sp, 0.247017788, 'sp', 1e-05); near(h.y, 1.547017788, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(0.4, 0.8), k: u(0.1, 0.35), y0: u(1, 4), h: u(0.2, 0.6) }; let r; try { r = heunTank(v); } catch { continue; }
    // Close to the true depth, found with many small steps.
    let y = v.y0; const n = 4000; for (let i = 0; i < n; i++) y += (v.h / n) * (v.q - v.k * Math.sqrt(y)); near(r.y, y, 'fine steps', 2e-3);
  }
  for (const bad of [{ q: 0.1, k: 2, y0: 1, h: 5 }]) { let threw = false; try { heunTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
