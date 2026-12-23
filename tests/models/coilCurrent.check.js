// Stage 3 checks for js/models/coilCurrent.js.
import { coilCurrent } from '../../js/models/coilCurrent.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 V, 4 ohms, 0.5 H, 200 ms: 3(1 - e^-1.6) = 3(0.79810348) = 2.3943104
  const h = coilCurrent({ E: 12, R: 4, L: 0.5, t: 200 });
  near(h.tau, 125, 'tau', 1e-05); near(h.i, 2.3943104, 'i', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { E: u(6, 48), R: u(2, 12), L: u(0.1, 2), t: u(20, 500) }; let r; try { r = coilCurrent(v); } catch { continue; }
    let i = 0; const N = 2000; const h = v.t / 1000 / N; const f = (x) => (v.E - v.R * x) / v.L; for (let j = 0; j < N; j++) i += h * f(i + (h * f(i)) / 2); near(i, r.i, 'small steps', 1e-4);
  }
  for (const bad of [{ E: 12, R: 0, L: 0.5, t: 200 }]) { let threw = false; try { coilCurrent(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
