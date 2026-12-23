// Stage 3 checks for js/models/hookedBar.js.
import { hookedBar } from '../../js/models/hookedBar.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 25 mm, 28 MPa, 60 mm: base 100.8(25)/5.2915026 = 476.23523; 0.7 of it 333.36466; h 393.36466; straight 10500/8.9955544 = 1167.2432
  const h = hookedBar({ db: 25, fc: 28, c: 60 });
  near(h.ldh, 333.36466, 'ldh', 1e-05); near(h.h, 393.36466, 'h', 1e-05); near(h.ld, 1167.2432, 'ld', 1e-05); near(h.ldt, 1517.4161, 'ldt', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { db: u(16, 36), fc: u(21, 42), c: u(50, 90) }; let r; try { r = hookedBar(v); } catch { continue; }
    if (r.ldh > 8 * v.db && r.ldh > 150) near((r.ldh / r.ld) * (420 / (r.k * 0.24 * 420 * 0.7)), 1, 'ratio of the two lengths'); near(r.h - r.ldh, v.c, 'cover');
  }
  for (const bad of [{ db: 25, fc: 0, c: 60 }]) { let threw = false; try { hookedBar(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
