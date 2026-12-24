// Stage 3 checks for js/models/pressureTank.js.
import { pressureTank } from '../../js/models/pressureTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 kPa at first, 400 and 600 in all: 200 L: 100 and 150: 50 L; 100 L needs 400
  const h = pressureTank({ V: 200, p0: 198.7, p1: 298.7, p2: 498.7, W: 100 });
  near(h.Va, 100, 'Va', 1e-05); near(h.dV, 50, 'dV', 1e-05); near(h.Vn, 400, 'Vn', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(60, 500), p0: u(100, 180), p1: u(180, 280), p2: u(300, 450), W: u(20, 100) }; let r; try { r = pressureTank(v); } catch { continue; }
    near(pressureTank({ ...v, V: r.Vn }).dV, v.W, 'tank for the water'); near(r.Va * r.c, v.V * r.a, 'same air');
  }
  for (const bad of [{ V: 200, p0: 300, p1: 200, p2: 400, W: 100 }]) { let threw = false; try { pressureTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
