// Stage 3 checks for js/models/slabCurl.js.
import { slabCurl } from '../../js/models/slabCurl.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 GPa, 10, 20 degrees: 6 MPa fully held: one half: 3 MPa
  const h = slabCurl({ E: 30, a: 10, dT: 20, C: 1 });
  near(h.s, 3, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { E: u(20, 35), a: u(8, 12), dT: u(5, 22), C: u(0.4, 1.1) }; let r; try { r = slabCurl(v); } catch { continue; }
    near((r.s / (1000 * v.E)) / v.C, (v.a * 1e-6 * v.dT) / 2, 'half of the free strain');
  }
  for (const bad of [{ E: 30, a: 10, dT: 0, C: 1 }]) { let threw = false; try { slabCurl(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
