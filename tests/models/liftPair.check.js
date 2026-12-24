// Stage 3 checks for js/models/liftPair.js.
import { elevatorDrive } from '../../js/models/elevatorDrive.js';
import { liftPair } from '../../js/models/liftPair.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000 and 1500 kg, 1.19 up: 22 and 12.93 kN, ratio 1.701469; steady 2 m/s: 500(9.81)(2)/1000 = 9.81 kW
  const h = liftPair({ m1: 2000, m2: 1500, a: 1.19, v: 2 });
  near(h.T1, 22, 'T1', 1e-05); near(h.T2, 12.93, 'T2', 1e-05); near(h.k, 1.7014694508894046, 'k', 1e-05); near(h.N, 9.81, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m1: u(1000, 2200), m2: u(800, 2000), a: u(-1.5, 1.5), v: 2 }; let r; try { r = liftPair(v); } catch { continue; }
    if (v.a > 0 && v.m2 < v.m1) near(elevatorDrive({ ...v, D: 1, n: 100 }).Q * 2, r.T1 - r.T2, 'other solver'); near(liftPair({ ...v, m1: v.m2, m2: v.m1, a: -v.a }).T1, r.T2, 'sides swapped');
  }
  for (const bad of [{ m1: 0, m2: 1500, a: 1, v: 2 }]) { let threw = false; try { liftPair(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
