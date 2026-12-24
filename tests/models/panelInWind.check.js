// Stage 3 checks for js/models/panelInWind.js.
import { panelInWind } from '../../js/models/panelInWind.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 800 kg, 8 m2, 43.2 km/h = 12 m/s, 1.2, 15 m: 88.272 Pa; 847.4112 N; 7848 N; drift 15(847.4112)/7893.617 = 1.610310 m
  const h = panelInWind({ m: 800, A: 8, V: 43.2, c: 1.2, L: 15 });
  near(h.F, 847.4112, 'F', 1e-05); near(h.s, 1.6103094334659496, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(200, 1500), A: u(3, 15), V: u(20, 50), c: u(1, 1.5), L: u(5, 30) }; let r; try { r = panelInWind(v); } catch { continue; }
    near(Math.asin(r.s / v.L), Math.atan(r.F / r.W), 'angle of the rope');
  }
  for (const bad of [{ m: 0, A: 8, V: 43.2, c: 1.2, L: 15 }]) { let threw = false; try { panelInWind(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
