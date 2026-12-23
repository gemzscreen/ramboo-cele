// Stage 3 checks for js/models/airTank.js.
import { airTank } from '../../js/models/airTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m3, 700 to 300 kPa, 27 C: 801.3/86.1 = 9.3066202; 91.297944; 18.613240; 800/86.1 = 9.2915215; 7.8973346
  const h = airTank({ V: 2, p1: 700, p2: 300, T: 27 });
  near(h.rho, 9.3066202, 'rho', 1e-05); near(h.m1, 18.6132404, 'm1', 1e-05); near(h.out, 9.2915215, 'out', 1e-05); near(h.free, 7.8973346, 'free', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(0.2, 5), p1: u(300, 1200), p2: u(0, 250), T: u(10, 45) }; let r; try { r = airTank(v); } catch { continue; }
    near(airTank({ ...v, p1: v.p2 + 1e-9, p2: 0 }).m1 + r.out, r.m1, 'air left and air used', 1e-6); near(r.out / r.free, 101.3 / (0.287 * r.Tk), 'density of free air');
  }
  for (const bad of [{ V: 2, p1: 300, p2: 700, T: 27 }]) { let threw = false; try { airTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
