// Stage 3 checks for js/models/dishSurface.js.
import { dishSurface } from '../../js/models/dishSurface.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m and 1.5 m: 16 + 9 = 25; pi(4)/13.5 (125 - 64) = 56.7808
  const h = dishSurface({ D: 8, h: 1.5 });
  near(h.S, 56.78137833154886, 'S', 1e-05); near(h.flat, 50.26548245743669, 'flat', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(4, 30), h: u(0.8, 8) }; let r; try { r = dishSurface(v); } catch { continue; }
    let s = 0; const k = 2000; for (let i = 0; i < k; i++) { const x = ((i + 0.5) * r.R) / k; s += (2 * Math.PI * x * Math.sqrt(1 + ((2 * v.h * x) / (r.R * r.R)) ** 2) * r.R) / k; } near(s, r.S, 'strips', 1e-4);
  }
  for (const bad of [{ D: 8, h: 0 }]) { let threw = false; try { dishSurface(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
