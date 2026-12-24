// Stage 3 checks for js/models/spillTank.js.
import { spillTank } from '../../js/models/spillTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 x 1.5 x 1.5 m, 1.2 m, 3 m/s2: slope 0.3058104; front 1.5 - 0.9174312 = 0.5825688; mean 1.041284; 4.5(0.158716) = 0.7142202; 1.962
  const h = spillTank({ L: 3, b: 1.5, H: 1.5, d: 1.2, a: 3 });
  near(h.f, 0.5825688073394496, 'f', 1e-05); near(h.V, 0.7142201834862382, 'V', 1e-05); near(h.a0, 1.962, 'a0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(2, 6), b: u(1, 2.5), H: u(1, 2.5), d: u(0.6, 2.2), a: u(1, 5) }; let r; try { r = spillTank(v); } catch { continue; }
    const e = spillTank({ ...v, d: v.d - 1e-6 * v.d }); near(e.f, r.f, 'the front does not depend on the start'); near(v.b * v.L * r.d2 + r.V, v.b * v.L * v.d, 'volume');
  }
  for (const bad of [{ L: 3, b: 1.5, H: 1.5, d: 1.2, a: 1 }]) { let threw = false; try { spillTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
