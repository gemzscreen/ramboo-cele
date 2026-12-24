// Stage 3 checks for js/models/tankHeater.js.
import { tankHeater } from '../../js/models/tankHeater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 L by 36 degrees: 4.186 kWh; 80%: 5.2325 kWh; 3 kW: 104.65 min
  const h = tankHeater({ V: 100, T1: 24, T2: 60, N: 3, n: 80 });
  near(h.Q, 4.186, 'Q', 1e-05); near(h.E, 5.2325, 'E', 1e-05); near(h.t, 104.65, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(50, 400), T1: u(20, 28), T2: u(45, 80), N: u(1.5, 6), n: u(75, 95) }; let r; try { r = tankHeater(v); } catch { continue; }
    near((v.N * 1000 * r.t * 60 * v.n) / 100, 4186 * v.V * (v.T2 - v.T1), 'joules');
  }
  for (const bad of [{ V: 100, T1: 60, T2: 24, N: 3, n: 80 }]) { let threw = false; try { tankHeater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
