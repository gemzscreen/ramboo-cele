// Stage 3 checks for js/models/bankedCurve.js.
import { bankedCurve } from '../../js/models/bankedCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: R = 200, v0 = 60 (16.66667 m/s), mu = 0.3, v = 80: tan = 277.7778/1962 = 0.1415789, 8.058367°;
  // vmax = √(1962 × 0.4415789/0.9575263) = 30.07986 m/s = 108.2875 km/h; c = 493.8272/1962 = 0.2516958; need = 0.1101169/1.0356348 = 0.1063279.
  const h = bankedCurve({ R: 200, v0: 60, mu: 0.3, v: 80 });
  near(h.bank, 8.058367, 'bank', 1e-5); near(h.vmax, 108.2875, 'vmax', 1e-5); near(h.need, 0.1063279, 'need', 1e-5);
  for (let i = 0; i < runs; i++) {
    const x = { R: u(60, 500), v0: u(30, 80), mu: u(0.1, 0.6), v: u(81, 110) }; const r = bankedCurve(x); const t = Math.atan(r.tan);
    // Resolve along and across the road for a unit weight: friction and normal force.
    const at = (kmh) => { const c = (kmh / 3.6) ** 2 / (9.81 * x.R); return (c * Math.cos(t) - Math.sin(t)) / (Math.cos(t) + c * Math.sin(t)); };
    near(at(x.v0), 0, 'no friction at v0'); near(at(r.vmax), x.mu, 'all friction at vmax'); near(at(x.v), r.need, 'friction at v');
  }
  for (const bad of [{ R: 0, v0: 60, mu: 0.3, v: 80 }, { R: 200, v0: 60, mu: -0.3, v: 80 }]) { let threw = false; try { bankedCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
