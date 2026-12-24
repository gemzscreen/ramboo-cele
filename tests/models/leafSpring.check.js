// Stage 3 checks for js/models/leafSpring.js.
import { leafSpring } from '../../js/models/leafSpring.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 mm, 75 by 10, 8 leaves, 12 kN: 3 000 000/10 000 = 300; 3PL^3/(8Enbt^3) = 37.5; 200 000(10)/600 = 3333 mm
  const h = leafSpring({ L: 1000, b: 75, t: 10, n: 8, P: 12 });
  near(h.s, 300, 's', 1e-05); near(h.y, 37.5, 'y', 1e-05); near(h.R, 3.3333333333333335, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(700, 1500), b: u(50, 100), t: u(6, 14), n: Math.round(u(4, 12)), P: u(3, 30) }; let r; try { r = leafSpring(v); } catch { continue; }
    near((3000 * v.P * v.L ** 3) / (8 * 200000 * v.n * v.b * v.t ** 3), r.y, 'handbook formula'); near((v.L * v.L) / (8 * r.R * 1000), r.y, 'flat arc');
  }
  for (const bad of [{ L: 1000, b: 75, t: 10, n: 0, P: 12 }]) { let threw = false; try { leafSpring(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
