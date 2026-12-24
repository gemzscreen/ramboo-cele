// Stage 3 checks for js/models/stoneColumns.js.
import { stoneColumns } from '../../js/models/stoneColumns.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 m at 2 m: 0.785398/3.464102 = 0.226725; 4 times: 1.680175; 100 kPa: 59.5176; 4(59.5176)(0.785398); 200/1.680175
  const h = stoneColumns({ D: 1, s: 2, n: 4, q: 100, S0: 200 });
  near(h.as, 0.22672492052927723, 'as', 1e-05); near(h.P, 186.98011215338477, 'P', 1e-05); near(h.S, 119.03523643635265, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.6, 1.2), s: u(1.6, 3), n: u(2, 6), q: u(40, 160), S0: u(80, 500) }; let r; try { r = stoneColumns(v); } catch { continue; }
    near(r.P + r.sc * (r.cell - r.Ac), v.q * r.cell, 'load of one cell'); near(stoneColumns({ ...v, n: 1 }).S, v.S0, 'columns like clay');
  }
  for (const bad of [{ D: 2, s: 2, n: 4, q: 100, S0: 200 }]) { let threw = false; try { stoneColumns(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
