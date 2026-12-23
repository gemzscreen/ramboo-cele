// Stage 3 checks for js/models/riverCable.js.
import { riverCable } from '../../js/models/riverCable.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 m, costs 5000 and 3000: 300(3/4) = 225 m
  const h = riverCable({ w: 300, L: 1000, cw: 5000, cl: 3000 });
  near(h.x, 225, 'x', 1e-05); near(h.cost, 4200000, 'cost', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(50, 400), L: u(700, 1500), cw: u(4000, 9000), cl: u(1000, 3000) }; let r; try { r = riverCable(v); } catch { continue; }
    if (!(r.cost <= r.total(r.x + 1) && r.cost <= r.total(r.x - 1))) failures.push('not the cheapest'); near(v.cw * r.x / Math.hypot(v.w, r.x), v.cl, 'slope of the cost is zero');
  }
  for (const bad of [{ w: 300, L: 100, cw: 5000, cl: 3000 }]) { let threw = false; try { riverCable(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
