// Stage 3 checks for js/models/barTension.js.
import { barTension } from '../../js/models/barTension.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 16 mm, 85 and 126 kN, 232 mm: A = 201.061930; fy = 422.755; fu = 626.673; elongation 16.
  const h = barTension({ db: 16, Py: 85, Pm: 126, Lf: 232 });
  near(h.fy, 422.755, 'fy', 1e-5); near(h.fu, 626.673, 'fu', 1e-5); near(h.elongation, 16, 'elongation');
  for (let i = 0; i < runs; i++) {
    const v = { db: u(10, 36), Py: u(30, 400), Pm: u(401, 700), Lf: u(210, 260) }; const r = barTension(v);
    near((r.fy * Math.PI * (v.db / 2) ** 2) / 1000, v.Py, 'yield load'); near(r.fu / r.fy, r.ratio, 'ratio'); near(200 * (1 + r.elongation / 100), v.Lf, 'length');
  }
  for (const bad of [{ db: 16, Py: 130, Pm: 126, Lf: 232 }]) { let threw = false; try { barTension(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
