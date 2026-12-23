// Stage 3 checks for js/models/leakySystem.js.
import { leakySystem } from '../../js/models/leakySystem.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 800 houses, 5, 150 L, 25 percent, 1.3, 16 h, 40 m: 600; 800; 1040; 18.055556 L/s; 7.085 kW
  const h = leakySystem({ n: 800, p: 5, q: 150, w: 25, kd: 1.3, t: 16, H: 40 });
  near(h.avg, 800, 'avg', 1e-05); near(h.Q, 18.0555556, 'Q', 1e-05); near(h.P, 7.085, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: u(200, 3000), p: u(4, 6), q: u(100, 200), w: u(5, 40), kd: u(1.2, 1.5), t: u(8, 24), H: u(20, 70) }; let r; try { r = leakySystem(v); } catch { continue; }
    near(r.avg * (v.w / 100) + r.use, r.avg, 'lost and used'); near(r.P * v.t * 3600, (r.day * 1000 * 9.81 * v.H) / 1000, 'energy of the day');
  }
  for (const bad of [{ n: 800, p: 5, q: 150, w: 100, kd: 1.3, t: 16, H: 40 }]) { let threw = false; try { leakySystem(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
