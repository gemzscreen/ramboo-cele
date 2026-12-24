// Stage 3 checks for js/models/droneMap.js.
import { droneMap } from '../../js/models/droneMap.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m, 9 and 9 mm, 80%, 10 m/s, 4000 pixels: 100 m, 20 m, 2 s; 2.5 cm; 51 photos; 5
  const h = droneMap({ H: 100, w: 9, f: 9, px: 4000, p: 80, V: 10 });
  near(h.G, 100, 'G', 1e-05); near(h.B, 20, 'B', 1e-05); near(h.t, 2, 't', 1e-05); near(h.c, 2.5, 'c', 1e-05); near(h.n, 51, 'n', 1e-05); near(h.s, 5, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(40, 120), w: 13.2, f: 8.8, px: 5472, p: u(50, 90), V: u(3, 15) }; let r; try { r = droneMap(v); } catch { continue; }
    if ((r.n - 1) * r.B < 1000 - 1e-6 || (r.n - 2) * r.B >= 1000) failures.push('photos for 1 km');
  }
  for (const bad of [{ H: 100, w: 9, f: 9, px: 0, p: 80, V: 10 }]) { let threw = false; try { droneMap(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
