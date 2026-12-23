// Stage 3 checks for js/models/trigLevel.js.
import { trigLevel } from '../../js/models/trigLevel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m, 1.5, 2.5, 4 km, 1 degree: 4000(0.01745506) = 69.820260; 1.08; 169.90026
  const h = trigLevel({ E: 100, hi: 1.5, hs: 2.5, D: 4, q: 1 });
  near(h.rise, 69.82026, 'rise', 1e-05); near(h.B, 169.90026, 'B', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { E: u(10, 300), hi: u(1.3, 1.7), hs: u(2, 6), D: u(1, 6), q: u(0.5, 4) }; let r; try { r = trigLevel(v); } catch { continue; }
    const R = 6371 / (1 - 0.14); near((1000 * v.D ** 2) / (2 * R), r.c, 'earth with refraction', 5e-3);
  }
  for (const bad of [{ E: 100, hi: 1.5, hs: 2.5, D: 0, q: 1 }]) { let threw = false; try { trigLevel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
