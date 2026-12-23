// Stage 3 checks for js/models/filterLayer.js.
import { filterLayer } from '../../js/models/filterLayer.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.6, 0.08, 0.5 mm, 300 mm, 0.05: 2.4; 0.32; 0.0025(0.05)(0.3)(86400) = 3.24
  const h = filterLayer({ D85: 0.6, D15: 0.08, D10: 0.5, t: 300, i: 0.05 });
  near(h.top, 2.4, 'top', 1e-05); near(h.low, 0.32, 'low', 1e-05); near(h.q, 3.24, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D85: u(0.3, 1.5), D15: u(0.03, 0.2), D10: u(0.2, 1), t: u(150, 600), i: u(0.01, 0.2) }; let r; try { r = filterLayer(v); } catch { continue; }
    near(r.top / r.low, v.D85 / v.D15, 'ratio'); near(r.q / 86400 / (v.t / 1000) / v.i, r.k, 'Darcy');
  }
  for (const bad of [{ D85: 0.6, D15: 0.8, D10: 0.5, t: 300, i: 0.05 }]) { let threw = false; try { filterLayer(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
