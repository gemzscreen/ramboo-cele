// Stage 3 checks for js/models/gumbelFlood.js.
import { gumbelFlood } from '../../js/models/gumbelFlood.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 and 100, 50 years: ln(50/49) = 0.02020271, ln = -3.901939; K = 0.7796968(3.324739) = 2.592288; 659.2288
  const h = gumbelFlood({ m: 400, s: 100, T: 50 });
  near(h.K, 2.592288096530514, 'K', 1e-05); near(h.Q, 659.2288096530515, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(100, 900), s: u(30, 300), T: u(5, 200) }; let r; try { r = gumbelFlood(v); } catch { continue; }
    const a = Math.PI / (v.s * Math.sqrt(6)); const x0 = v.m - 0.5772 / a; near(1 - Math.exp(-Math.exp(-a * (r.Q - x0))), 1 / v.T, 'chance in a year');
  }
  for (const bad of [{ m: 400, s: 100, T: 1 }]) { let threw = false; try { gumbelFlood(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
