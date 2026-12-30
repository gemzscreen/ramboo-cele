// Stage 3 checks for js/models/gearShaft.js.
import { gearShaft } from '../../js/models/gearShaft.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 and 400 N m, 50 and 40 mm, 1 and 1.5 m: 40.7437; 31.8310; 0.0203718 + 0.0298416 rad = 2.87702 degrees
  const h = gearShaft({ T1: 600, T2: 400, D1: 50, D2: 40, L1: 1, L2: 1.5 });
  near(h.a, 40.74366543152521, 'a', 1e-05); near(h.b, 31.83098861837907, 'b', 1e-05); near(h.f, 2.877015009524181, 'f', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T1: u(100, 2000), T2: u(100, 2000), D1: u(40, 90), D2: u(30, 80), L1: u(0.4, 2), L2: u(0.4, 2) }; let r; try { r = gearShaft(v); } catch { continue; }
    near((r.f1 * Math.PI) / 180, (2 * r.a * v.L1 * 1000) / (80000 * v.D1), 'twist from the stress, first part'); near((r.f2 * Math.PI) / 180, (2 * r.b * v.L2 * 1000) / (80000 * v.D2), 'twist from the stress, second part');
  }
  for (const bad of [{ T1: 600, T2: 400, D1: 50, D2: 0, L1: 1, L2: 1.5 }]) { let threw = false; try { gearShaft(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
