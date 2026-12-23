// Stage 3 checks for js/models/canalToRiver.js.
import { canalToRiver } from '../../js/models/canalToRiver.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m/day, 5 m, 200 m, 4 m, 25 percent: 0.02; 200; 1.6; 125
  const h = canalToRiver({ k: 20, b: 5, L: 200, h: 4, n: 25 });
  near(h.Q, 200, 'Q', 1e-05); near(h.v, 1.6, 'v', 1e-05); near(h.T, 125, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { k: u(2, 60), b: u(2, 12), L: u(80, 800), h: u(1, 10), n: u(20, 45) }; let r; try { r = canalToRiver(v); } catch { continue; }
    near((100 * v.b * v.L * v.n) / 100 / r.Q, r.T, 'water in the ground over the flow');
  }
  for (const bad of [{ k: 20, b: 5, L: 200, h: 4, n: 0 }]) { let threw = false; try { canalToRiver(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
