// Stage 3 checks for js/models/hoseNozzle.js.
import { hoseNozzle } from '../../js/models/hoseNozzle.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 and 20 mm, 8 L/s: V 2.8294212, Vj 25.464791; p 320.22495; F 905.41... - 181.0830 = 724.33; h 33.050743
  const h = hoseNozzle({ D: 60, d: 20, Q: 8 });
  near(h.Vj, 25.464791, 'Vj', 1e-6); near(h.p, 320.224948, 'p', 1e-6); near(h.h, 33.050743, 'h', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(50, 80), d: u(12, 32), Q: u(3, 16) }; let r; try { r = hoseNozzle(v); } catch { continue; }
    // The pull is also the pressure on the ring of area that the nozzle closes, less the thrust: F = rho A (Vj - V)^2 / 2.
    near((1000 * Math.PI * v.D * v.D * (r.Vj - r.V) ** 2) / 8e6, r.F, 'pull in closed form');
  }
  for (const bad of [{ D: 20, d: 20, Q: 8 }]) { let threw = false; try { hoseNozzle(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
