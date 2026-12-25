// Stage 3 checks for js/models/wetCollapse.js.
import { wetCollapse } from '../../js/models/wetCollapse.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1/25 = 4%; 200 mm; 5 - 1
  const h = wetCollapse({ h: 25, a: 0.5, b: 1.5, H: 5, S: 40 });
  near(h.I, 4, 'I', 1e-05); near(h.D, 200, 'D', 1e-05); near(h.x, 4, 'x', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { h: u(18, 30), a: u(0.1, 0.8), b: u(1, 3), H: u(2, 12), S: u(10, 40) }; let r; try { r = wetCollapse(v); } catch { continue; }
    used++;
    near(10 * r.I * (v.H - r.x), v.S, 'what stays');
    near((r.D * v.h) / (1000 * v.H) + v.a, v.b, 'shortening');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ h: 20, a: 1.5, b: 1, H: 5, S: 40 }]) { let threw = false; try { wetCollapse(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
