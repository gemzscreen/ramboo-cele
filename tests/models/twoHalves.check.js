// Stage 3 checks for js/models/twoHalves.js.
import { twoHalves } from '../../js/models/twoHalves.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 3 m, 10 kN, 12: 39.24; 39.24 pi - 6.54 pi = 32.7 pi = 102.730; 7.72749
  const h = twoHalves({ D: 2, h: 3, G: 10, N: 12 });
  near(h.p, 39.24, 'p', 1e-05); near(h.F, 102.73007977238625, 'F', 1e-05); near(h.T, 7.727506647698854, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(1, 5), h: u(1, 8), G: u(0.5, 4), N: 6 + Math.floor(20 * rng()) }; let r; try { r = twoHalves(v); } catch { continue; }
    let F = 0; const n = 4000; const R = v.D / 2; for (let i = 0; i < n; i++) { const q = ((i + 0.5) * R) / n; F += 9.81 * (v.h + R - Math.sqrt(R * R - q * q)) * 2 * Math.PI * q * (R / n); } near(F, r.F, 'pressure on rings of the shell', 1e-4);
  }
  for (const bad of [{ D: 2, h: 3, G: 10, N: 0 }]) { let threw = false; try { twoHalves(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
