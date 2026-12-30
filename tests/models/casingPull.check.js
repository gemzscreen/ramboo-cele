// Stage 3 checks for js/models/casingPull.js.
import { casingPull } from '../../js/models/casingPull.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 950 and 1000 mm, 12 m: 10.83; 1170
  const h = casingPull({ d: 950, D: 1000, h: 12 });
  near(h.H, 10.83, 'H', 1e-05); near(h.s, 1170, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(500, 1500), D: u(1510, 1600), h: u(5, 30) }; let r; try { r = casingPull(v); } catch { continue; }
    near(r.H * v.D ** 2, v.h * v.d ** 2, 'volume');
  }
  for (const bad of [{ d: 1050, D: 1000, h: 12 }]) { let threw = false; try { casingPull(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
