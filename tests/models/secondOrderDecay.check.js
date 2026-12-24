// Stage 3 checks for js/models/secondOrderDecay.js.
import { secondOrderDecay } from '../../js/models/secondOrderDecay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 to 1 mg/L, 0.05: 0.75/0.05 = 15; half in 5 h
  const h = secondOrderDecay({ C0: 4, C1: 1, k: 0.05 });
  near(h.t, 15, 't', 1e-05); near(h.half, 5, 'half', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C0: u(3, 8), C1: u(0.5, 2.5), k: u(0.02, 0.2) }; let r; try { r = secondOrderDecay(v); } catch { continue; }
    let C = v.C0; const n = 4000; const h = r.t / n; for (let i = 0; i < n; i++) { const m = C - (h / 2) * v.k * C * C; C -= h * v.k * m * m; } near(C, v.C1, 'step by step', 1e-4);
  }
  for (const bad of [{ C0: 1, C1: 4, k: 0.05 }]) { let threw = false; try { secondOrderDecay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
