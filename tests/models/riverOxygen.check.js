// Stage 3 checks for js/models/riverOxygen.js.
import { riverOxygen } from '../../js/models/riverOxygen.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.5 and 1 a day, 20 and 5 mg/L: 2(1 - 0.25) = 1.5: 2 ln 1.5; D = 10/1.5
  const h = riverOxygen({ k1: 0.5, k2: 1, L0: 20, D0: 5 });
  near(h.t, 0.8109302162163288, 't', 1e-05); near(h.D, 6.666666666666667, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { k1: u(0.2, 0.4), k2: u(0.45, 0.8), L0: u(15, 30), D0: u(0.5, 2) }; let r; try { r = riverOxygen(v); } catch { continue; }
    let D = v.D0; const n = 4000; const h = r.t / n; const f = (t, x) => v.k1 * v.L0 * Math.exp(-v.k1 * t) - v.k2 * x; for (let i = 0; i < n; i++) { const m = D + (h / 2) * f(i * h, D); D += h * f((i + 0.5) * h, m); } near(D, r.D, 'step by step', 1e-5);
  }
  for (const bad of [{ k1: 0.5, k2: 1, L0: 5, D0: 20 }]) { let threw = false; try { riverOxygen(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
