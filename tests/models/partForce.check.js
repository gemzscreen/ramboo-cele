// Stage 3 checks for js/models/partForce.js.
import { partForce } from '../../js/models/partForce.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 kN, 0.44, 1.5, 9 of 12 m: 0.22(3.25)(30) = 21.45; roof 26.4; 1 and 1.2 m: (26.4 - 16.2)/2.4 = 4.25
  const h = partForce({ W: 30, Ca: 0.44, I: 1.5, hx: 9, hr: 12, c: 1, s: 1.2 });
  near(h.F1, 21.45, 'F1', 1e-05); near(h.F2, 26.4, 'F2', 1e-05); near(h.T, 4.25, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(10, 80), Ca: u(0.3, 0.7), I: u(1, 1.5), hx: u(1, 9), hr: u(9, 30), c: u(0.5, 2), s: u(0.8, 2.5) }; let r; try { r = partForce(v); } catch { continue; }
    if (r.F1 < r.lo - 1e-9 || r.F1 > r.F2 + 1e-9) failures.push('between the limit and the roof'); near(2 * r.T * v.s + r.Mr, r.Mo, 'moments about the edge');
  }
  for (const bad of [{ W: 30, Ca: 0.44, I: 1.5, hx: 15, hr: 12, c: 1, s: 1.2 }]) { let threw = false; try { partForce(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
