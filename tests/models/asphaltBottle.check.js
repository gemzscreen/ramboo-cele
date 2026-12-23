// Stage 3 checks for js/models/asphaltBottle.js.
import { asphaltBottle } from '../../js/models/asphaltBottle.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 32, 57, 50.4, 57.4: 18.4/(25 - 7) = 1.0222222
  const h = asphaltBottle({ A: 32, B: 57, C: 50.4, D: 57.4 });
  near(h.water, 18, 'water', 1e-05); near(h.G, 1.0222222, 'G', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(28, 38), B: u(52, 64), C: u(42, 50), D: u(52.5, 65) }; let r; try { r = asphaltBottle(v); } catch { continue; }
    const left = v.D - v.C; near(r.water + left, v.B - v.A, 'bottle full of water'); near(r.G * r.water + v.A + left, v.D, 'last weighing');
  }
  for (const bad of [{ A: 32, B: 57, C: 30, D: 57.4 }]) { let threw = false; try { asphaltBottle(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
