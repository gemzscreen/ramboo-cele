// Stage 3 checks for js/models/punchedHole.js.
import { punchedHole } from '../../js/models/punchedHole.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 10 mm, 350 and 1600 MPa: 70 pi = 219.9115 kN; 700 MPa; 8.75 mm
  const h = punchedHole({ D: 20, t: 10, ts: 350, sp: 1600 });
  near(h.F, 219.9114857512855, 'F', 1e-05); near(h.s, 700, 's', 1e-05); near(h.Dm, 8.75, 'Dm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(12, 35), t: u(4, 16), ts: u(250, 450), sp: u(1200, 2200) }; let r; try { r = punchedHole(v); } catch { continue; }
    near((r.F * 1000) / ((Math.PI * v.D * v.D) / 4), r.s, 'force over area'); near(punchedHole({ ...v, D: r.Dm }).s, v.sp, 'smallest punch');
  }
  for (const bad of [{ D: 0, t: 10, ts: 350, sp: 1600 }]) { let threw = false; try { punchedHole(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
