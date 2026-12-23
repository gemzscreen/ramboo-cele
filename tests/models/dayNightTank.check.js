// Stage 3 checks for js/models/dayNightTank.js.
import { dayNightTank } from '../../js/models/dayNightTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 and 24 L/s, 14 h: (840 + 240)/24 = 45; 3.6(15)(14) = 756; 3888; 864
  const h = dayNightTank({ Q1: 60, Q2: 24, t: 14 });
  near(h.Qp, 45, 'Qp', 1e-05); near(h.S, 756, 'S', 1e-05); near(h.total, 3888, 'total', 1e-05); near(h.Sd, 864, 'Sd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q1: u(40, 120), Q2: u(5, 39), t: u(10, 18) }; let r; try { r = dayNightTank(v); } catch { continue; }
    // Water in the tank through the day, hour by hour in small steps.
    const swing = (pump) => { let x = 0; let lo = 0; let hi = 0; const N = 2400; for (let j = 0; j < N; j++) { const h = ((j + 0.5) * 24) / N; x += 3.6 * (24 / N) * (pump(h) - (h < v.t ? v.Q1 : v.Q2)); lo = Math.min(lo, x); hi = Math.max(hi, x); } return hi - lo; };
    near(swing(() => r.Qp), r.S, 'steady pumping', 3e-3); near(swing((h) => (h < v.t ? r.Qd : 0)), r.Sd, 'pumping by day', 3e-3); near(3.6 * (r.Qp - v.Q2) * (24 - v.t), r.S, 'filled at night');
  }
  for (const bad of [{ Q1: 20, Q2: 24, t: 14 }]) { let threw = false; try { dayNightTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
