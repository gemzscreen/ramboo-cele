// Stage 3 checks for js/models/soakTrench.js.
import { soakTrench } from '../../js/models/soakTrench.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 900 L a day, 25 L/m²: 36 m² or 60 m of bottom; in 40 m each meter needs 0.9 m², so (0.9 - 0.6)/2 = 0.15 m stands.
  const h = soakTrench({ Q: 900, s: 25, L: 40, g: 2 }); near(h.need, 60, 'need'); near(h.h, 0.15, 'h');
  for (let i = 0; i < runs; i++) { const v = { Q: u(300, 3000), s: u(8, 80), L: u(5, 100), g: 1 }; const r = soakTrench(v); near(v.s * v.L * (0.6 * r.wet + 2 * r.h), v.Q, 'all water goes into the soil'); }
  for (const bad of [{ Q: 900, s: 0, L: 40, g: 2 }]) { let threw = false; try { soakTrench(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
