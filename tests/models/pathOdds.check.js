// Stage 3 checks for js/models/pathOdds.js.
import { pathOdds } from '../../js/models/pathOdds.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 and 64 days, ranges 12, 12 and 6: sqrt(324)/6 = 3; z = 1.3333: 90.879%
  const h = pathOdds({ M: 60, D: 64, a: 12, b: 12, c: 6 });
  near(h.s, 3, 's', 1e-05); near(h.P, 90.87887802741321, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(40, 90), D: u(40, 95), a: u(4, 16), b: u(4, 16), c: u(4, 16) }; let r; try { r = pathOdds(v); } catch { continue; }
    const n = 2000; let A = 0; const h = (r.z + 9) / n; for (let i = 0; i < n; i++) { const x = -9 + (i + 0.5) * h; A += (Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI)) * h; } if (Math.abs(r.z) < 6 && Math.abs(100 * A - r.P) > 0.01) failures.push('area by strips');
  }
  for (const bad of [{ M: 60, D: 64, a: 0, b: 12, c: 6 }]) { let threw = false; try { pathOdds(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
