// Stage 3 checks for js/models/waterTableDrop.js.
import { waterTableDrop } from '../../js/models/waterTableDrop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 17, 20, 18; 1 to 4 m; 6 and 4 m; 0.25: 17 + 50.95 + 16.38 = 84.33; 68 + 20.38 + 16.38 = 104.76; 0.25(20.43)(4) = 20.43
  const h = waterTableDrop({ g: 17, gs: 20, gc: 18, d1: 1, d2: 4, H1: 6, H2: 4, mv: 0.25 });
  near(h.s1, 84.33, 's1', 1e-05); near(h.s2, 104.76, 's2', 1e-05); near(h.S, 20.43, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { g: u(16, 18), gs: u(19, 21), gc: u(17, 20), d1: u(0.5, 2), d2: u(3, 5), H1: u(5, 9), H2: u(2, 6), mv: u(0.1, 0.6) }; let r; try { r = waterTableDrop(v); } catch { continue; }
    const total = (d) => v.g * d + v.gs * (v.H1 - d) + (v.gc * v.H2) / 2; const pore = (d) => 9.81 * (v.H1 + v.H2 / 2 - d); near(total(v.d1) - pore(v.d1), r.s1, 'total less pore, before'); near(total(v.d2) - pore(v.d2), r.s2, 'total less pore, after');
  }
  for (const bad of [{ g: 17, gs: 20, gc: 18, d1: 4, d2: 1, H1: 6, H2: 4, mv: 0.25 }]) { let threw = false; try { waterTableDrop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
