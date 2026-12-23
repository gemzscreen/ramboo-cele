// Stage 3 checks for js/models/tiedBoom.js.
import { tiedBoom } from '../../js/models/tiedBoom.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 50 deg, 6 and 30 kN: 33/1.1917536 = 27.690288; R sqrt(27.690288^2 + 1296) = 45.417563; N 30(0.76604444) + 27.690288(0.64278761) = 40.780307
  const h = tiedBoom({ L: 8, q: 50, W: 6, Q: 30 });
  near(h.T, 27.690288, 'T', 2e-6); near(h.R, 45.417563, 'R', 2e-6); near(h.N, 40.780307, 'N', 2e-6);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 16), q: u(25, 75), W: u(1, 20), Q: u(10, 100) }; let r; try { r = tiedBoom(v); } catch { continue; }
    const z = (v.q * Math.PI) / 180; const H = r.R * Math.cos((r.dir * Math.PI) / 180); const V = r.R * Math.sin((r.dir * Math.PI) / 180); near(H * v.L * Math.sin(z) - V * v.L * Math.cos(z) + (v.W * v.L * Math.cos(z)) / 2 + 1000, 1000, 'moments about the top'); near(H, r.T, 'level forces');
  }
  for (const bad of [{ L: 0, q: 50, W: 6, Q: 30 }]) { let threw = false; try { tiedBoom(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
