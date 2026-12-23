// Stage 3 checks for js/models/crestRise.js.
import { crestRise } from '../../js/models/crestRise.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: +3 and -2, 200 m, 80 m: 2.4 - 0.8 = 1.6
  const h = crestRise({ g1: 3, g2: 2, L: 200, x: 80 });
  near(h.tangent, 2.4, 'tangent', 1e-05); near(h.rise, 1.6, 'rise', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { g1: u(1, 6), g2: u(1, 6), L: u(80, 400), x: u(10, 80) }; let r; try { r = crestRise(v); } catch { continue; }
    const PT = ((v.g1 - v.g2) * v.L) / 200; const back = v.L - v.x; near(PT + (v.g2 * back) / 100 - ((v.g1 + v.g2) * back * back) / (200 * v.L), r.rise, 'from the other end');
  }
  for (const bad of [{ g1: 3, g2: 2, L: 200, x: 280 }]) { let threw = false; try { crestRise(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
