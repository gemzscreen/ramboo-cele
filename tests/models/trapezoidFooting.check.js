// Stage 3 checks for js/models/trapezoidFooting.js.
import { trapezoidFooting } from '../../js/models/trapezoidFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200 and 800 kN, 0.3 m each, 5 m, 160 kPa: (360 + 3760)/2000 = 2.06; 12.5 m2, sum 5; 5(1.236 - 1) = 1.18; 3.82
  const h = trapezoidFooting({ P1: 1200, P2: 800, x1: 0.3, x2: 0.3, L: 5, q: 160 });
  near(h.x, 2.06, 'x', 1e-05); near(h.A, 12.5, 'A', 1e-05); near(h.B1, 3.82, 'B1', 1e-05); near(h.B2, 1.18, 'B2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P1: u(800, 2000), P2: u(500, 1500), x1: u(0.2, 0.6), x2: u(0.2, 0.6), L: u(4, 8), q: u(100, 300) }; let r; try { r = trapezoidFooting(v); } catch { continue; }
    // Soil push and its moment about the left end, strip by strip.
    let F = 0; let M = 0; const N = 4000; for (let j = 0; j < N; j++) { const x = ((j + 0.5) * v.L) / N; const f = (v.q * (r.B1 + ((r.B2 - r.B1) * x) / v.L) * v.L) / N; F += f; M += f * x; } near(F, r.P, 'soil push'); near(M, v.P1 * v.x1 + v.P2 * (v.L - v.x2), 'moment', 1e-5);
  }
  for (const bad of [{ P1: 1200, P2: 800, x1: 3, x2: 3, L: 5, q: 160 }]) { let threw = false; try { trapezoidFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
