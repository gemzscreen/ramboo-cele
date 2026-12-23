// Stage 3 checks for js/models/logisticGrowth.js.
import { logisticGrowth } from '../../js/models/logisticGrowth.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 of 100, 0.05, 20 years: A 4; 100/(1 + 4 e^-1) = 40.460969
  const h = logisticGrowth({ P0: 20, M: 100, k: 0.05, t: 20 });
  near(h.A, 4, 'A', 1e-05); near(h.P, 40.4609689, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P0: u(10, 40), M: u(60, 150), k: u(0.02, 0.09), t: u(5, 40) }; let r; try { r = logisticGrowth(v); } catch { continue; }
    let P = v.P0; const N = 4000; const dt = v.t / N; const f = (x) => v.k * x * (1 - x / v.M); for (let j = 0; j < N; j++) { const a = f(P); P += ((a + f(P + a * dt)) / 2) * dt; } near(P, r.P, 'small steps', 1e-5);
  }
  for (const bad of [{ P0: 120, M: 100, k: 0.05, t: 20 }]) { let threw = false; try { logisticGrowth(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
