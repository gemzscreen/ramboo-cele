// Stage 3 checks for js/models/droneShots.js.
import { droneShots } from '../../js/models/droneShots.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m, 9 and 9 mm, 80%, 10 m/s: 100 m, 20 m, 2 s
  const h = droneShots({ H: 100, w: 9, f: 9, p: 80, V: 10 });
  near(h.G, 100, 'G', 1e-05); near(h.B, 20, 'B', 1e-05); near(h.t, 2, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(50, 120), w: u(8, 16), f: u(8, 25), p: u(60, 85), V: u(4, 15) }; let r; try { r = droneShots(v); } catch { continue; }
    near(((r.G - v.V * r.t) / r.G) * 100, v.p, 'overlap that results');
  }
  for (const bad of [{ H: 100, w: 9, f: 9, p: 100, V: 10 }]) { let threw = false; try { droneShots(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
