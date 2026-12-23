// Stage 3 checks for js/models/prestressCracking.js.
import { prestressCracking } from '../../js/models/prestressCracking.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 600, 900 kN, 200 mm, 10 m, 35 MPa: 900(0.3) = 270; 3.6679695(18) = 66.02345; 336.02345; 26.881876 - 4.32
  const h = prestressCracking({ b: 300, h: 600, Pe: 900, e: 200, L: 10, fc: 35 });
  near(h.M0, 270, 'M0', 1e-05); near(h.Mcr, 336.02345, 'Mcr', 1e-05); near(h.ws, 22.561876, 'ws', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 450), h: u(400, 900), Pe: u(400, 2000), e: u(80, 300), L: u(7, 15), fc: u(28, 50) }; let r; try { r = prestressCracking(v); } catch { continue; }
    // Stress at the bottom from P/A, Pe/S and M/S.
    const bottom = (M) => (1000 * v.Pe) / (v.b * v.h) + (1000 * v.Pe * v.e) / r.S - (M * 1e6) / r.S; if (Math.abs(bottom(r.M0)) > 1e-6) failures.push('bottom is not at zero'); near(-bottom(((r.ws + r.wb) * v.L ** 2) / 8), r.fr, 'rupture at the bottom');
  }
  for (const bad of [{ b: 300, h: 600, Pe: 0, e: 200, L: 10, fc: 35 }]) { let threw = false; try { prestressCracking(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
