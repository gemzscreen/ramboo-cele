// Stage 3 checks for js/models/slopedBackfill.js.
import { slopedBackfill } from '../../js/models/slopedBackfill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 18, 30 and 20 degrees
  const h = slopedBackfill({ H: 4, g: 18, f: 30, b: 20 });
  near(h.K, 0.4142053335576971, 'K', 1e-6); near(h.Ph, 56.048500142544064, 'Ph', 1e-6); near(h.M, 74.73133352339208, 'M', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 8), g: u(15, 20), f: u(28, 40), b: u(5, 25) }; let r; try { r = slopedBackfill(v); } catch { continue; }
    near(slopedBackfill({ ...v, b: 0 }).K, r.K0, 'level surface'); let K = 0; for (let t = 5; t < 89; t += 0.01) { const T = (t * Math.PI) / 180; const B = (v.b * Math.PI) / 180; const F = (v.f * Math.PI) / 180; if (T <= F || T <= B) continue; const area = Math.cos(B) * Math.cos(T) / Math.sin(T - B); const k = (area * Math.sin(T - F)) / Math.cos(T - F - B); if (k > K) K = k; } if (Math.abs(K / r.K - 1) > 1e-4) failures.push('greatest wedge ' + K + ' ' + r.K);
  }
  for (const bad of [{ H: 4, g: 18, f: 30, b: 32 }]) { let threw = false; try { slopedBackfill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
