// Stage 3 checks for js/models/hoistMotor.js.
import { hoistMotor } from '../../js/models/hoistMotor.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200 and 700 kg, 0.8 m/s2, 1.5 m/s, 80%: 12732 and 6307 N; 6425(1.5)/0.8 = 12046.875 W
  const h = hoistMotor({ M: 1200, C: 700, a: 0.8, v: 1.5, e: 80 });
  near(h.T1, 12732, 'T1', 1e-05); near(h.T2, 6307, 'T2', 1e-05); near(h.P, 12.046875, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(800, 2500), C: u(300, 780), a: u(0.3, 1.5), v: u(0.5, 2.5), e: u(65, 90) }; let r; try { r = hoistMotor(v); } catch { continue; }
    near(r.P * 10 * v.e, (v.M - v.C) * 9.81 * v.v + (v.M + v.C) * v.a * v.v, 'height energy and speed energy');
  }
  for (const bad of [{ M: 700, C: 1200, a: 0.8, v: 1.5, e: 80 }]) { let threw = false; try { hoistMotor(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
