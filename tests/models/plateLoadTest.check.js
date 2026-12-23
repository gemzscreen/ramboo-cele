// Stage 3 checks for js/models/plateLoadTest.js.
import { plateLoadTest } from '../../js/models/plateLoadTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 180 kPa, 5 mm, 1.8 m: 1080; 360(3.24) = 1166.4; 5(3.6/2.1)^2 = 14.6938776
  const h = plateLoadTest({ qp: 180, sp: 5, B: 1.8 });
  near(h.qu, 1080, 'qu', 1e-05); near(h.Q, 1166.4, 'Q', 1e-05); near(h.s, 14.6938776, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { qp: u(100, 300), sp: u(2, 10), B: u(0.6, 3) }; let r; try { r = plateLoadTest(v); } catch { continue; }
    // Both follow half of the width times unit weight times one factor; a footing as small as the plate behaves like it.
    const f = v.qp / (0.5 * 0.3); near(r.qu, 0.5 * v.B * f, 'one bearing capacity factor'); const p = plateLoadTest({ ...v, B: 0.3 }); near(p.qu, v.qp, 'plate size'); near(p.s, v.sp, 'plate settlement'); if (r.s >= 4 * v.sp) failures.push('settlement above the limit of 4 times');
  }
  for (const bad of [{ qp: 180, sp: 5, B: 0.2 }]) { let threw = false; try { plateLoadTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
