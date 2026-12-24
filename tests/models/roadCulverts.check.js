// Stage 3 checks for js/models/roadCulverts.js.
import { roadCulverts } from '../../js/models/roadCulverts.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 m, 20 m, 0.02, 0.8 m, 8 m3/s: k 1.9; V = sqrt(15.696/1.9) = 2.874227; q 2.257412; 3.54, so 4; 2/0.785398 = 2.546479; 0.627964
  const h = roadCulverts({ D: 1, L: 20, f: 0.02, h: 0.8, Q: 8 });
  near(h.q, 2.2573950890664665, 'q', 1e-05); near(h.N, 4, 'N', 1e-05); near(h.h2, 0.6279641147251924, 'h2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.8, 1.8), L: u(10, 40), f: u(0.015, 0.03), h: u(0.3, 1.5), Q: u(4, 25) }; let r; try { r = roadCulverts(v); } catch { continue; }
    if (!(r.h2 <= v.h + 1e-9 && ((r.k * (v.Q / Math.max(r.N - 1, 1e-9) / r.A) ** 2) / 19.62 > v.h))) failures.push('least number of pipes');
  }
  for (const bad of [{ D: 1, L: 20, f: 0.02, h: 0, Q: 8 }]) { let threw = false; try { roadCulverts(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
