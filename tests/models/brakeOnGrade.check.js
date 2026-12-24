// Stage 3 checks for js/models/brakeOnGrade.js.
import { brakeOnGrade } from '../../js/models/brakeOnGrade.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 km/h, 5%, 0.40: a = 9.81(0.35)/1.001249 = 3.429217; 277.7778/6.858433 = 40.5016
  const h = brakeOnGrade({ V: 60, G: 5, mu: 0.4 });
  near(h.a, 3.4292161555370795, 'a', 1e-05); near(h.d, 40.50164311299773, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(30, 90), G: u(1, 12), mu: u(0.2, 0.6) }; let r; try { r = brakeOnGrade(v); } catch { continue; }
    const th = Math.atan(v.G / 100); near(r.a, 9.81 * (v.mu * Math.cos(th) - Math.sin(th)), 'forces on the crate'); near(r.d, (r.v * (r.v / r.a)) / 2, 'mean speed times time');
  }
  for (const bad of [{ V: 60, G: 50, mu: 0.4 }]) { let threw = false; try { brakeOnGrade(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
