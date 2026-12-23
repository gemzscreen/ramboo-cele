// Stage 3 checks for js/models/serviceCombos.js.
import { serviceCombos } from '../../js/models/serviceCombos.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: D 120, L 90, Lr 50, W 320, q 150: 210, 170, 225; sqrt(1.5) = 1.2247449; 192 - 72 = 120
  const h = serviceCombos({ D: 120, L: 90, Lr: 50, W: 320, q: 150 });
  near(h.P, 225, 'P', 1e-05); near(h.side, 1.2247449, 'side', 1e-05); near(h.T, 120, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(50, 250), L: u(30, 200), Lr: u(10, 120), W: u(100, 500), q: u(80, 300) }; let r; try { r = serviceCombos(v); } catch { continue; }
    near(r.side ** 2 * v.q, r.P, 'pressure'); if (r.P < r.c1 || r.P < r.c2 || r.P < r.c3) failures.push('not the largest');
  }
  for (const bad of [{ D: 120, L: 90, Lr: 50, W: 320, q: 0 }]) { let threw = false; try { serviceCombos(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
