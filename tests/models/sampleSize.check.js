// Stage 3 checks for js/models/sampleSize.js.
import { sampleSize } from '../../js/models/sampleSize.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 and 1.5: (5.22666667)² = 27.3180444, 28
  const h = sampleSize({ s: 4, E: 1.5 });
  near(h.exact, 27.3180444, 'exact', 1e-05); near(h.count, 28, 'count', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(1, 9), E: u(0.4, 3) }; let r; try { r = sampleSize(v); } catch { continue; }
    if ((1.96 * v.s) / Math.sqrt(r.count) > v.E + 1e-9) failures.push('interval too wide'); if (r.count > 1 && (1.96 * v.s) / Math.sqrt(r.count - 1) <= v.E - 1e-9) failures.push('one sample too many');
  }
  for (const bad of [{ s: 4, E: 0 }]) { let threw = false; try { sampleSize(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
