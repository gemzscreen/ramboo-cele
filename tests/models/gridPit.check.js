// Stage 3 checks for js/models/gridPit.js.
import { gridPit } from '../../js/models/gridPit.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m; 1, 2, 1.5, 1.2, 2.2, 1.7: 5.4 + 8.4 = 13.8; 345
  const h = gridPit({ s: 10, a: 1, b: 2, c: 1.5, d: 1.2, e: 2.2, f: 1.7 });
  near(h.sum, 13.8, 'sum', 1e-05); near(h.V, 345, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(5, 20), a: u(0.5, 3), b: u(0.5, 3), c: u(0.5, 3), d: u(0.5, 3), e: u(0.5, 3), f: u(0.5, 3) }; let r; try { r = gridPit(v); } catch { continue; }
    // Depth that changes in a straight line along both sides of each square.
    let t = 0; const N = 60; for (const [p, q, g, h] of [[v.a, v.b, v.d, v.e], [v.b, v.c, v.e, v.f]]) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = (i + 0.5) / N; const y = (j + 0.5) / N; t += (((p * (1 - x) + q * x) * (1 - y) + (g * (1 - x) + h * x) * y) * v.s * v.s) / (N * N); } near(t, r.V, 'small columns');
  }
  for (const bad of [{ s: 0, a: 1, b: 2, c: 1.5, d: 1.2, e: 2.2, f: 1.7 }]) { let threw = false; try { gridPit(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
