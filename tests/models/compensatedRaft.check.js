// Stage 3 checks for js/models/compensatedRaft.js.
import { compensatedRaft } from '../../js/models/compensatedRaft.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 36000 kN, 15 by 20 m, 4 m, 18 kN/m3, 30 kPa: 120; 48; 6.6666667; 5.14(1.0533333)(1.15) = 6.2262533; 186.7876/48 = 3.8914083
  const h = compensatedRaft({ Q: 36000, B: 15, L: 20, D: 4, y: 18, c: 30 });
  near(h.qn, 48, 'qn', 1e-6); near(h.D0, 6.66666667, 'D0', 1e-6); near(h.FS, 3.8914083, 'FS', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(30000, 90000), B: u(12, 20), L: u(20, 35), D: u(1, 3), y: u(15, 20), c: u(15, 60) }; let r; try { r = compensatedRaft(v); } catch { continue; }
    near(r.qn * v.B * v.L + v.y * v.D * v.B * v.L, v.Q, 'soil taken out and net load make the building'); near((r.D0 - v.D) * v.y, r.qn, 'depth still missing');
  }
  for (const bad of [{ Q: 36000, B: 0, L: 20, D: 4, y: 18, c: 30 }]) { let threw = false; try { compensatedRaft(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
