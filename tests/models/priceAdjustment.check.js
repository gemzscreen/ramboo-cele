// Stage 3 checks for js/models/priceAdjustment.js.
import { priceAdjustment } from '../../js/models/priceAdjustment.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 million, 108, 120, 130: K 0.15 + 0.27 + 0.54 + 0.195 = 1.155; 1240
  const h = priceAdjustment({ C: 8, L: 108, M: 120, F: 130 });
  near(h.K, 1.155, 'K', 1e-05); near(h.up, 1240, 'up', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(2, 40), L: u(101, 115), M: u(105, 130), F: u(105, 150) }; let r; try { r = priceAdjustment(v); } catch { continue; }
    near(r.up, 10 * v.C * (0.25 * (v.L - 100) + 0.45 * (v.M - 100) + 0.15 * (v.F - 100)), 'part by part', 1e-6);
  }
  for (const bad of [{ C: 0, L: 108, M: 120, F: 130 }]) { let threw = false; try { priceAdjustment(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
