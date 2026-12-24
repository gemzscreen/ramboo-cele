// Stage 3 checks for js/models/sunkenTank.js.
import { sunkenTank } from '../../js/models/sunkenTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 x 6 m, 3 m, 0.3, 0.4, 19, 650 kN: 64.8 + 9.792 = 74.592: 731.7475; 9.19(8.64)(2.7) = 214.3843; 864.3843/731.7475 = 1.181260
  const h = sunkenTank({ B: 4, L: 6, H: 3, t: 0.3, p: 0.4, g: 19, W: 650 });
  near(h.U, 731.74752, 'U', 1e-05); near(h.S, 214.38431999999997, 'S', 1e-05); near(h.F, 1.181260334165533, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(3, 8), L: u(4, 12), H: u(2.5, 5), t: u(0.25, 0.5), p: u(0.2, 0.8), g: u(17, 20), W: u(300, 2500) }; let r; try { r = sunkenTank(v); } catch { continue; }
    near(v.W + v.g * r.Vs - 9.81 * r.b * v.H, v.W + r.S - r.U, 'whole block with total weights');
  }
  for (const bad of [{ B: 4, L: 6, H: 3, t: 3.3, p: 0.4, g: 19, W: 650 }]) { let threw = false; try { sunkenTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
