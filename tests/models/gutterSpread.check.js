// Stage 3 checks for js/models/gutterSpread.js.
import { gutterSpread } from '../../js/models/gutterSpread.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 25 L/s, 0.015, 2%, 1%: 0.000375/(0.376 x 0.00147361 x 0.1) = 6.76801; ^0.375 = 2.04844
  const h = gutterSpread({ Q: 25, n: 0.015, Sx: 2, S: 1 });
  near(h.X, 6.76802, 'X', 1e-05); near(h.T, 2.04844, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(10, 80), n: u(0.012, 0.018), Sx: u(1.5, 4), S: u(0.5, 4) }; let r; try { r = gutterSpread(v); } catch { continue; }
    // Manning's flow through thin upright strips of the triangle.
    const N = 20000; let q = 0; const x = v.Sx / 100; for (let i = 0; i < N; i++) { const d = (((i + 0.5) * r.T) / N) * x; q += (d ** (5 / 3) * Math.sqrt(v.S / 100) * (r.T / N)) / v.n; } near(1000 * q, v.Q, 'strips', 4e-3);
  }
  for (const bad of [{ Q: 25, n: 0.015, Sx: 0, S: 1 }]) { let threw = false; try { gutterSpread(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
