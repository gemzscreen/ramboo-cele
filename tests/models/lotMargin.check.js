// Stage 3 checks for js/models/lotMargin.js.
import { lotMargin } from '../../js/models/lotMargin.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 m^2, 1 and 4 m: w = 10, 40 deep; 12 x 48 = 576
  const h = lotMargin({ A: 400, a: 1, b: 4 });
  near(h.w, 10, 'w', 1e-05); near(h.S, 576, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(50, 900), a: u(1, 5), b: u(1, 8) }; let r; try { r = lotMargin(v); } catch { continue; }
    for (const f of [0.95, 1.05]) if ((r.w * f + 2 * v.a) * (v.A / (r.w * f) + 2 * v.b) < r.S) failures.push('no smaller lot nearby');
  }
  for (const bad of [{ A: 400, a: 0, b: 4 }]) { let threw = false; try { lotMargin(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
