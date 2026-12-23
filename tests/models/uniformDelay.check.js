// Stage 3 checks for js/models/uniformDelay.js.
import { uniformDelay } from '../../js/models/uniformDelay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 90 s, 36 s, 0.8: 45(0.36)/(1 - 0.32) = 23.823529
  const h = uniformDelay({ C: 90, g: 36, X: 0.8 });
  near(h.d, 23.8235294, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(50, 140), g: u(15, 45), X: u(0.3, 1) }; let r; try { r = uniformDelay(v); } catch { continue; }
    // Area of the queue over one cycle, with arrivals q and departures 1 vehicle a second.
    const q = (v.X * v.g) / v.C; let n = 0; let a = 0; const dt = v.C / 20000; for (let t = 0; t < v.C - dt / 2; t += dt) { n = Math.max(0, n + (q - (t < r.r ? 0 : 1)) * dt); a += n * dt; } near(a / (q * v.C), r.d, 'area of the queue', 3e-3);
  }
  for (const bad of [{ C: 90, g: 90, X: 0.8 }]) { let threw = false; try { uniformDelay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
