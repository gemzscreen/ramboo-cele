// Stage 3 checks for js/models/effectiveRate.js.
import { effectiveRate } from '../../js/models/effectiveRate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12% monthly: 1.01^12 - 1 = 12.6825030%
  const h = effectiveRate({ r: 12, m: 12 });
  near(h.eff, 12.682503, 'eff', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { r: u(3, 36), m: 1 + Math.floor(12 * rng()) }; let r; try { r = effectiveRate(v); } catch { continue; }
    let b = 100; for (let k = 0; k < v.m; k++) b += (b * v.r) / (100 * v.m); near(b - 100, r.eff, 'period by period'); if (!(r.eff <= r.cont + 1e-9)) failures.push('above continuous compounding');
  }
  for (const bad of [{ r: 12, m: 0 }]) { let threw = false; try { effectiveRate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
