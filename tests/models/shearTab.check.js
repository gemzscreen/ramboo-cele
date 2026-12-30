// Stage 3 checks for js/models/shearTab.js.
import { shearTab } from '../../js/models/shearTab.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 bolts of 20, 10 mm: 305 mm; 279(4)(314.159)/1000 = 350.602; 453.84; 180(209)(10)/1000 = 376.2
  const h = shearTab({ N: 4, d: 20, t: 10 });
  near(h.B, 350.60174014062096, 'B', 1e-05); near(h.Y, 453.84, 'Y', 1e-05); near(h.U, 376.2, 'U', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: 2 + Math.floor(6 * rng()), d: u(16, 24), t: u(6, 14) }; let r; try { r = shearTab(v); } catch { continue; }
    near(r.U / (0.45 * 400 * v.t) * 1000 + v.N * (v.d + 4), r.h, 'net height'); if (r.G > r.B || r.G > r.Y || r.G > r.U) failures.push('not the least');
  }
  for (const bad of [{ N: 0, d: 20, t: 10 }]) { let threw = false; try { shearTab(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
