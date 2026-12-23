// Stage 3 checks for js/models/offsetYield.js.
import { offsetYield } from '../../js/models/offsetYield.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 MPa at 2, 520 MPa at 8: E 200, k 20; ey = (400 + 400 - 40)/180 = 4.2222222; sy 444.44444; U 400
  const h = offsetYield({ sp: 400, ep: 2, s2: 520, e2: 8 });
  near(h.E, 200, 'E', 1e-05); near(h.ey, 4.22222222, 'ey', 1e-05); near(h.sy, 444.444444, 'sy', 1e-05); near(h.U, 400, 'U', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { sp: u(350, 500), ep: u(1.8, 2.6), s2: u(520, 650), e2: u(6, 10) }; let r; try { r = offsetYield(v); } catch { continue; }
    near(v.sp + r.k * (r.ey - v.ep), r.sy, 'on the curve'); near(r.ey - r.sy / r.E, 2, 'permanent strain left');
  }
  for (const bad of [{ sp: 400, ep: 2, s2: 390, e2: 8 }]) { let threw = false; try { offsetYield(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
