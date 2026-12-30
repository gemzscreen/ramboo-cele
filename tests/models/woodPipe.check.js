// Stage 3 checks for js/models/woodPipe.js.
import { woodPipe } from '../../js/models/woodPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 mm, 12 mm, 20 m, 100 MPa: 196.2; 98.1; 11 309.7/98.1 = 115.288
  const h = woodPipe({ D: 1000, d: 12, h: 20, f: 100 });
  near(h.p, 196.2, 'p', 1e-05); near(h.T, 98.1, 'T', 1e-05); near(h.s, 115.2878038014603, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(400, 2500), d: u(8, 25), h: u(5, 60), f: u(80, 140) }; let r; try { r = woodPipe(v); } catch { continue; }
    near(((r.p / 1000) * v.D * r.s) / 2, v.f * r.A, 'half a pipe between two hoops');
  }
  for (const bad of [{ D: 1000, d: 12, h: 0, f: 100 }]) { let threw = false; try { woodPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
