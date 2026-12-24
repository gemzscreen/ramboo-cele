// Stage 3 checks for js/models/unequalGirder.js.
import { unequalGirder } from '../../js/models/unequalGirder.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200x20, 300x20, web 400x10: A 14000; y = (4000(430) + 4000(220) + 6000(10))/14000 = 190; I = 133333.3 + 4000(240)^2 + 53333333.3 + 4000(30)^2 + 200000 + 6000(180)^2 = 482.066667e6; S = 482.066667e6/250
  const h = unequalGirder({ b1: 200, t1: 20, b2: 300, t2: 20, h: 400, w: 10 });
  near(h.y, 190, 'y', 1e-05); near(h.I, 482.066666667, 'I', 1e-05); near(h.S, 1928.266666668, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b1: u(150, 400), t1: u(10, 30), b2: u(150, 400), t2: u(10, 30), h: u(300, 900), w: u(8, 16) }; let r; try { r = unequalGirder(v); } catch { continue; }
    // moments of area about the bottom edge from the edges of each plate, then moved to the centroid
    const e = [[v.b2, 0, v.t2], [v.w, v.t2, v.t2 + v.h], [v.b1, v.t2 + v.h, r.H]]; const m = (k) => e.reduce((t, [b, lo, hi]) => t + (b * (hi ** (k + 1) - lo ** (k + 1))) / (k + 1), 0); near(m(1) / m(0), r.y, 'centroid from the edges'); near((m(2) - m(1) ** 2 / m(0)) / 1e6, r.I, 'inertia from the edges'); near((r.I * 1000) / Math.max(r.y, r.H - r.y), r.S, 'section modulus');
  }
  for (const bad of [{ b1: 200, t1: 0, b2: 300, t2: 20, h: 400, w: 10 }]) { let threw = false; try { unequalGirder(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
