// Stage 3 checks for js/models/coneTank.js.
import { coneTank } from '../../js/models/coneTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 and 1 m, 4 and 3 m: 68.67; 113.097; 0.785398(43) = 33.7721; 9.81(146.869) = 1440.79; less 68.67(0.785398) = 53.9333
  const h = coneTank({ D: 6, d: 1, H: 4, h: 3 });
  near(h.p, 68.67, 'p', 1e-05); near(h.W, 1440.789368807717, 'W', 1e-05); near(h.F, 1386.8560769272142, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(2, 12), d: u(0.2, 1.8), H: u(1, 10), h: u(0.5, 6) }; let r; try { r = coneTank(v); } catch { continue; }
    let F = 0; const n = 2000; for (let i = 0; i < n; i++) { const e = (i + 0.5) / n; const q = (v.D / 2) * (1 - e) + (v.d / 2) * e; F += 9.81 * (v.H + e * v.h) * 2 * Math.PI * q * ((v.D - v.d) / 2 / n); } near(F, r.F, 'pressure on rings of the cone', 1e-5);
  }
  for (const bad of [{ D: 6, d: 7, H: 4, h: 3 }]) { let threw = false; try { coneTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
