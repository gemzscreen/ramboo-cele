// Stage 3 checks for js/models/quakeWall.js.
import { quakeWall } from '../../js/models/quakeWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 18, 30 deg, 0.45: 108; 145.8; 37.8; (216 + 136.08)/145.8 = 2.414815 m
  const h = quakeWall({ H: 6, g: 18, q: 30, Ke: 0.45 });
  near(h.Pa, 108, 'Pa', 1e-05); near(h.dP, 37.8, 'dP', 1e-05); near(h.z, 2.4148148148148145, 'z', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 9), g: u(16, 21), q: u(28, 40), Ke: u(0.4, 0.7) }; let r; try { r = quakeWall(v); } catch { continue; }
    if (r.z <= v.H / 3 || r.z >= 0.6 * v.H) failures.push('between the two heights'); near(r.Pe * r.z, (r.Pa * v.H) / 3 + r.dP * 0.6 * v.H, 'moment about the base');
  }
  for (const bad of [{ H: 6, g: 18, q: 30, Ke: 0.3 }]) { let threw = false; try { quakeWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
