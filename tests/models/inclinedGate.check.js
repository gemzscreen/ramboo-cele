// Stage 3 checks for js/models/inclinedGate.js.
import { inclinedGate } from '../../js/models/inclinedGate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.5 x 2 m, top 1.2 m down, 60°: hc = 2.0660254; F = 60.8031276; sbar = 2.38564065; e = 0.13972487; P = 60.8031276(1.13972487)/2 = 34.6494184
  const h = inclinedGate({ b: 1.5, L: 2, y: 1.2, th: 60 });
  near(h.F, 60.8031276, 'F', 1e-05); near(h.d, 1.13972487, 'd', 1e-05); near(h.P, 34.6494184, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(1, 3), L: u(1, 4), y: u(0.3, 3), th: u(30, 90) }; let r; try { r = inclinedGate(v); } catch { continue; }
    // Thin strips along the gate.
    const N = 2000; let F = 0; let M = 0; for (let j = 0; j < N; j++) { const q = ((j + 0.5) * v.L) / N; const f = (9.81 * (v.y + q * r.sin) * v.b * v.L) / N; F += f; M += f * q; }
    near(F, r.F, 'force by strips'); near(M / v.L, r.P, 'moment by strips', 1e-5);
  }
  for (const bad of [{ b: 1.5, L: 2, y: 1.2, th: 100 }]) { let threw = false; try { inclinedGate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
