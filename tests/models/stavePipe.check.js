// Stage 3 checks for js/models/stavePipe.js.
import { stavePipe } from '../../js/models/stavePipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 900 mm, 30 m, 16 mm, 120 MPa, 100 mm: 294.3(0.45) = 132.435; 201.061930(0.12) = 24.1274316; 182.183; 54.6549
  const h = stavePipe({ D: 900, h: 30, db: 16, fs: 120, s: 100 });
  near(h.F, 132.435, 'F', 1e-05); near(h.smax, 182.1832, 'smax', 1e-05); near(h.hs, 54.65496, 'hs', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(500, 1800), h: u(10, 50), db: u(10, 25), fs: u(80, 150), s: u(60, 300) }; let r; try { r = stavePipe(v); } catch { continue; }
    // Upward push of the water on half of the pipe, slice by slice, against two sides of the hoops.
    let up = 0; for (let i = 0; i < 2000; i++) { const q = (Math.PI * (i + 0.5)) / 2000; up += (r.p * Math.sin(q) * (v.D / 2000) * Math.PI) / 2000; } near(up / 2, r.F, 'half of the pipe', 1e-5); near(r.hs * v.s, v.h * r.smax, 'head times spacing');
  }
  for (const bad of [{ D: 900, h: 30, db: 16, fs: 0, s: 100 }]) { let threw = false; try { stavePipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
