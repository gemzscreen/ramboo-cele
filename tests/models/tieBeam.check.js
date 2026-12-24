// Stage 3 checks for js/models/tieBeam.js.
import { tieBeam } from '../../js/models/tieBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 7600 mm^2, 1000: 1696.32 and 223.2; 20(36)/8 = 90; 0.353707 + (8/9)0.403226 = 0.712130
  const h = tieBeam({ A: 7600, Z: 1000, L: 6, P: 600, w: 20 });
  near(h.Pc, 1696.32, 'Pc', 1e-05); near(h.M, 90, 'M', 1e-05); near(h.R, 0.712129786832673, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(4000, 14000), Z: u(400, 2200), L: u(4, 10), P: u(100, 1500), w: u(5, 50) }; let r; try { r = tieBeam(v); } catch { continue; }
    near((r.Pc * 1000) / v.A, 223.2, 'design stress'); if (r.k >= 0.2) near((r.R - r.k) * 9 * r.Mc, 8 * r.M, 'large axial load'); else near((r.R - r.m) * 2 * r.Pc, v.P, 'small axial load');
  }
  for (const bad of [{ A: 7600, Z: 1000, L: 0, P: 600, w: 20 }]) { let threw = false; try { tieBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
