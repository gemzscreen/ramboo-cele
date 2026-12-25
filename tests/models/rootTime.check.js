// Stage 3 checks for js/models/rootTime.js.
import { rootTime } from '../../js/models/rootTime.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10.176 mm2/min; 1.696e-7(0.5e-3)(9.81); 12 min x 200^2 = 480 000 min
  const h = rootTime({ h: 24, t: 12, m: 0.5, H: 4.8 });
  near(h.c, 5.3485056, 'c', 1e-05); near(h.k, 8.31888, 'k', 1e-05); near(h.y, 0.91324200913, 'y', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { h: u(15, 30), t: u(1, 40), m: u(0.05, 2), H: u(1, 15) }; let r; try { r = rootTime(v); } catch { continue; }
    used++;
    near(r.y * 525600, v.t * ((1000 * v.H) / v.h) ** 2, 'squares of the heights');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ h: 0, t: 8, m: 0.4, H: 6 }]) { let threw = false; try { rootTime(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
