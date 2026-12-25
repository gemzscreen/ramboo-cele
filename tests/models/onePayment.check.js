// Stage 3 checks for js/models/onePayment.js.
import { onePayment } from '../../js/models/onePayment.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 110 + 100
  const h = onePayment({ A: 100, B: 121, n1: 1, n: 2, n2: 4, i: 10 });
  near(h.X, 210, 'X', 1e-05); near(h.X1, 110, 'X1', 1e-05); near(h.X2, 100, 'X2', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { A: u(50, 900), B: u(50, 900), n1: u(0.5, 2), n: u(3, 5), n2: u(5, 9), i: u(2, 20) }; let r; try { r = onePayment(v); } catch { continue; }
    used++;
    near(r.X / r.q ** v.n, v.A / r.q ** v.n1 + v.B / r.q ** v.n2, 'same worth today');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ A: 100, B: 100, n1: 3, n: 2, n2: 4, i: 10 }]) { let threw = false; try { onePayment(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
