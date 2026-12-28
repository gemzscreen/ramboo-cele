// Stage 3 checks for js/models/roofDrain.js.
import { roofDrain } from '../../js/models/roofDrain.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 100 mm/h on 72 m²: 2 L/s. Outlet 100 mm: weir (0.002/0.534071)^(2/3) = 0.0241150 m; orifice 0.002/0.00471239 = 0.424413 m/s, 0.00918 m. The weir governs.
  const h = roofDrain({ i: 100, A: 72, D: 100, G: 120 }); near(h.Q, 2, 'Q'); near(h.h, 24.1150, 'h', 1e-4); if (!h.weir) failures.push('should be a weir');
  for (let k = 0; k < runs; k++) { const v = { i: u(25, 300), A: u(20, 200), D: u(50, 150), G: u(75, 200) }; const r = roofDrain(v); near(roofDrain({ ...v, i: r.imax }).h, v.G, 'full gutter'); if ((r.Q > r.Qmax) !== (r.h > v.G)) failures.push('overflow does not agree'); }
  for (const bad of [{ i: 0, A: 72, D: 100, G: 120 }]) { let threw = false; try { roofDrain(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
