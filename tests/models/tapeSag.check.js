// Stage 3 checks for js/models/tapeSag.js.
import { tapeSag } from '../../js/models/tapeSag.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.18 N/m, 30 m, 50 N: 0.0324(27000)/60000 = 14.58 mm
  const h = tapeSag({ w: 0.18, L: 30, P: 50 });
  near(h.C, 14.58, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(0.1, 0.4), L: u(20, 50), P: u(40, 150) }; let r; try { r = tapeSag(v); } catch { continue; }
    // Arc length of the parabola less its chord.
    const N = 4000; let s = 0; for (let j = 0; j < N; j++) { const x = ((j + 0.5) / N - 0.5) * v.L; s += (((v.w * x) / v.P) ** 2 / 2) * (v.L / N); } near(1000 * s, r.C, 'arc less chord', 1e-5);
  }
  for (const bad of [{ w: 0.18, L: 30, P: 0 }]) { let threw = false; try { tapeSag(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
