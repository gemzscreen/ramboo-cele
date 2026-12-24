// Stage 3 checks for js/models/unevenColumns.js.
import { unevenColumns } from '../../js/models/unevenColumns.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 x 2 m, 4 m apart, 500 and 700 kN: 100 kPa; 400 kN m, 33.3333; 133.3333, 66.66667; 0.3333333 m
  const h = unevenColumns({ L: 6, B: 2, s: 4, P1: 500, P2: 700 });
  near(h.q1, 133.33333333333334, 'q1', 1e-05); near(h.q2, 66.66666666666667, 'q2', 1e-05); near(h.e, 0.3333333333333333, 'e', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(5, 9), B: u(1.5, 3), s: u(3, 4.8), P1: u(300, 700), P2: u(720, 1200) }; let r; try { r = unevenColumns(v); } catch { continue; }
    near(((r.q1 + r.q2) / 2) * v.L * v.B, r.P, 'upward force'); near(((r.q1 - r.q2) * v.B * v.L * v.L) / 12, r.M, 'moment of the soil');
  }
  for (const bad of [{ L: 6, B: 2, s: 4, P1: 700, P2: 700 }]) { let threw = false; try { unevenColumns(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
