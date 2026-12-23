// Stage 3 checks for js/models/waterHammer.js.
import { waterHammer } from '../../js/models/waterHammer.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 500 by 10 mm, 2 m/s, 600 m: 1 + 0.55; sqrt(2200000/1.55) = 1191.36649; 2382.73298; 1.00724669
  const h = waterHammer({ D: 500, t: 10, V: 2, L: 600 });
  near(h.a, 1191.3667943625412, 'a', 1e-05); near(h.p, 2382.7335887250824, 'p', 1e-05); near(h.T, 1.0072464715974212, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(200, 1200), t: u(5, 20), V: u(0.5, 4), L: u(100, 3000) }; let r; try { r = waterHammer(v); } catch { continue; }
    const p = 1000 * r.p; near((p * p) / (2 * 2.2e9) + (p * p * v.D) / (2 * 200e9 * v.t), (1000 * v.V ** 2) / 2, 'motion energy goes into water and steel');
  }
  for (const bad of [{ D: 500, t: 0, V: 2, L: 600 }]) { let threw = false; try { waterHammer(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
