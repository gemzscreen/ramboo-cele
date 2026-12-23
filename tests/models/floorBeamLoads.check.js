// Stage 3 checks for js/models/floorBeamLoads.js.
import { floorBeamLoads } from '../../js/models/floorBeamLoads.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 125 mm, 2 kPa, 3 m, 300 by 525, 3 kPa, 2.5 m, 2.4 kPa: 5; 15 + 2.88 + 7.5 = 25.38; 7.2; 30.456 + 11.52 = 41.976
  const h = floorBeamLoads({ t: 125, x: 2, s: 3, b: 300, h: 525, q: 3, H: 2.5, LL: 2.4 });
  near(h.d, 5, 'd', 1e-05); near(h.wD, 25.38, 'wD', 1e-05); near(h.wu, 41.976, 'wu', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(100, 150), x: u(1, 3), s: u(2, 4), b: u(200, 350), h: u(350, 600), q: u(2, 4), H: u(2, 3), LL: u(1.9, 4.8) }; let r; try { r = floorBeamLoads(v); } catch { continue; }
    // slab between the beams and whole beams
    const slab = (24 * v.t * (v.s - v.b / 1000)) / 1000; const whole = (24 * v.b * v.h) / 1e6; near(slab + whole + v.x * v.s + v.q * v.H, r.wD, 'dead load by whole beams');
  }
  for (const bad of [{ t: 125, x: 2, s: 3, b: 300, h: 100, q: 3, H: 2.5, LL: 2.4 }]) { let threw = false; try { floorBeamLoads(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
