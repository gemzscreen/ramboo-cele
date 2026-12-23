// Stage 3 checks for js/models/eccentricPier.js.
import { eccentricPier } from '../../js/models/eccentricPier.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 500 x 800, 950 kN, 30 and 60 mm: 2.375(1 + 0.36 + 0.45) = 4.29875; 2.375(0.19) = 0.45125; 83.3333(0.55) = 45.8333333
  const h = eccentricPier({ b: 500, h: 800, P: 950, ex: 30, ey: 60 });
  near(h.most, 4.29875, 'most', 1e-05); near(h.least, 0.45125, 'least', 1e-05); near(h.exMax, 45.8333333, 'exMax', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(300, 800), h: u(400, 1000), P: u(200, 2000), ex: u(10, 60), ey: u(10, 60) }; let r; try { r = eccentricPier(v); } catch { continue; }
    const A = v.b * v.h; const Iy = (v.h * v.b ** 3) / 12; const Ix = (v.b * v.h ** 3) / 12; const at = (x, y) => 1000 * v.P * (1 / A + (v.ex * x) / Iy + (v.ey * y) / Ix); near(at(v.b / 2, v.h / 2), r.most, 'P/A + Mc/I'); near(at(-v.b / 2, -v.h / 2), r.least, 'far corner'); near(eccentricPier({ ...v, ex: r.exMax }).least + 1, 1, 'no stress at the corner');
  }
  for (const bad of [{ b: 500, h: 800, P: 0, ex: 30, ey: 60 }]) { let threw = false; try { eccentricPier(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
