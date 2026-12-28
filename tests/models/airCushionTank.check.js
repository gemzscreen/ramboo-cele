// Stage 3 checks for js/models/airCushionTank.js.
import { airCushionTank } from '../../js/models/airCushionTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 200 L, 200 to 340 kPa: air 200(287.3) = 57460; 57460/301.3 = 190.706937 and 57460/441.3 = 130.206209 L of air: 60.500728 L between; 60.500728/20 = 3.0250364 min down, /30 = 2.0166909 up: 11.900681 starts an hour
  const h = airCushionTank({ U: 20, VT: 200, p1: 200, t: 0 }); near(h.Vd, 60.500728, 'Vd', 1e-5); near(h.starts, 11.900681, 'starts', 1e-5); near(h.p, 340, 'full');
  for (let i = 0; i < runs; i++) {
    const v = { U: u(5, 45), VT: u(50, 500), p1: u(140, 300), t: 0 }; const r = airCushionTank(v); near(airCushionTank({ ...v, t: r.tDown }).p, v.p1, 'pump starts');
    const s = airCushionTank({ ...v, t: u(0, 30) }); near((v.VT - s.water) * (s.p + 101.3), v.VT * (v.p1 + 87.3), 'Boyle'); near(50 * r.tUp, v.U * r.cycle, 'pumped = used');
  }
  for (const bad of [{ U: 60, VT: 200, p1: 200, t: 0 }]) { let threw = false; try { airCushionTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
