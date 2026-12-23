// Stage 3 checks for js/models/roofPurlin.js.
import { roofPurlin } from '../../js/models/roofPurlin.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.2 kN/m, 20 deg, 6 m, 90 and 15: 1.1276311 and 0.4104242; 5.0743401 and 1.8469088; 56.381557 + 123.127255 = 179.50881; 56.381557 + 30.781814 = 87.163371; 1.5390907
  const h = roofPurlin({ w: 1.2, th: 20, L: 6, Sx: 90, Sy: 15 });
  near(h.s0, 179.50881, 's0', 1e-05); near(h.s1, 87.163371, 's1', 1e-05); near(h.T, 1.5390907, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(0.5, 3), th: u(5, 40), L: u(4, 8), Sx: u(40, 200), Sy: u(8, 40) }; let r; try { r = roofPurlin(v); } catch { continue; }
    // Down the slope: the rod brings the middle back to its line. Deflections with EI = 1.
    near((5 * r.wt * v.L ** 4) / 384, (r.T * v.L ** 3) / 48, 'middle held'); near((r.wt * v.L ** 2) / 8 - (r.T * v.L) / 4, -r.My / 4, 'moment over the rod');
  }
  for (const bad of [{ w: 1.2, th: 95, L: 6, Sx: 90, Sy: 15 }]) { let threw = false; try { roofPurlin(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
