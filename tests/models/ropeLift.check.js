// Stage 3 checks for js/models/ropeLift.js.
import { ropeLift } from '../../js/models/ropeLift.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 8 m, 2 m/s, 500 kg: rope 10; 4; 1.6; 144/1000 = 0.144; 4.977
  const h = ropeLift({ h: 6, x: 8, v: 2, m: 500 });
  near(h.up, 4, 'up', 1e-05); near(h.s, 1.6, 's', 1e-05); near(h.a, 0.144, 'a', 1e-05); near(h.T, 4.977, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(4, 12), x: u(2, 15), v: u(1, 4), m: u(200, 1500) }; let r; try { r = ropeLift(v); } catch { continue; }
    const z = (t) => Math.hypot(v.h, v.x + v.v * t); const d = 1e-3; near((z(d) - z(-d)) / (2 * d), r.s, 'speed from the rope', 1e-5); near((z(d) - 2 * z(0) + z(-d)) / (d * d), r.a, 'acceleration from the rope', 1e-4);
  }
  for (const bad of [{ h: 0, x: 8, v: 2, m: 500 }]) { let threw = false; try { ropeLift(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
