// Stage 3 checks for js/models/sluiceGate.js.
import { sluiceGate } from '../../js/models/sluiceGate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 0.5 m, 4 m: q = 1.5 sqrt(19.62/3.5) = 3.5514585; Q 14.205834; V 1.1838195 and 7.102917; F = 4[4.905(8.75) - 3.5514585(5.9190975)] = 87.589288; Fr squared 10.285714; 0.25(9.1261007 - 1) = 2.0315252
  const h = sluiceGate({ y1: 3, y2: 0.5, b: 4 });
  near(h.Q, 14.205834, 'Q', 2e-6); near(h.F, 87.589286, 'F', 2e-6); near(h.y3, 2.0315252, 'y3', 2e-6);
  for (let i = 0; i < runs; i++) {
    const v = { y1: u(1.5, 5), y2: u(0.2, 0.8), b: u(2, 6) }; let r; try { r = sluiceGate(v); } catch { continue; }
    near(v.y1 + r.V1 ** 2 / 19.62, v.y2 + r.V2 ** 2 / 19.62, 'energy'); near(v.y2 ** 2 / 2 + (r.q * r.V2) / 9.81, r.y3 ** 2 / 2 + r.q ** 2 / (9.81 * r.y3), 'momentum over the jump'); near(r.F, (v.b * 4.905 * (v.y1 - v.y2) ** 3) / (v.y1 + v.y2), 'closed form of the push');
  }
  for (const bad of [{ y1: 0.5, y2: 0.5, b: 4 }]) { let threw = false; try { sluiceGate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
