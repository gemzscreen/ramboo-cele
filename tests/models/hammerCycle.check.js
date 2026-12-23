// Stage 3 checks for js/models/hammerCycle.js.
import { hammerCycle } from '../../js/models/hammerCycle.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200 m/s, 2 m/s, 600 m, 2.5 lengths: 2400 kPa; 0.5 s; 1.25 s; the front is half way up again and the valve is 2400 below
  const h = hammerCycle({ a: 1200, V: 2, L: 600, s: 2.5 });
  near(h.p, 2400, 'p', 1e-05); near(h.t, 1.25, 't', 1e-05); near(h.front, 0.5, 'front', 1e-05); near(h.atValve, -2400, 'atValve', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(900, 1400), V: u(0.5, 3), L: u(100, 3000), s: u(0, 4) }; let r; try { r = hammerCycle(v); } catch { continue; }
    if (Math.abs(r.valve.p - r.tank.p) !== 1 || Math.abs(r.valve.v - r.tank.v) !== 1) failures.push('one step of pressure goes with one step of speed'); near((r.up ? r.front : 1 - r.front) + r.leg + 1, v.s + 1, 'way run');
  }
  for (const bad of [{ a: 1200, V: 2, L: 600, s: 4.5 }]) { let threw = false; try { hammerCycle(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
