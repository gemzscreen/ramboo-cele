// Stage 3 checks for js/models/settlingJar.js.
import { settlingJar } from '../../js/models/settlingJar.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 C: 247.8/153.15 = 1.6180215, 10^ = 41.4975, mu = 1.0017498; k = 16186.5/(0.0180314964) = 897679.25; v20 = 897679.25(4e-10)(60000) = 21.5443; 120 mm in 10 min: sqrt(2e-4/897679.25) = 14.92637 um
  const h = settlingJar({ t: 10, T: 20, L: 120 });
  near(h.mu, 1.0017498, 'mu', 5e-5); near(h.v20, 21.5443, 'v20', 5e-5); near(h.d, 14.92637, 'd', 5e-5);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(0.5, 60), T: u(10, 35), L: u(30, 180) }; let r; try { r = settlingJar(v); } catch { continue; }
    // A grain of the size found has just come down to the sampling depth.
    near((r.fall[1] * (r.d / 20) ** 2), v.L, 'size and depth'); const d = 20e-6; near(3 * Math.PI * r.mu * 1e-3 * (r.v20 / 60000) * d, ((Math.PI * d ** 3) / 6) * 9810 * 1.65, 'drag and weight'); if (Math.abs(settlingJar({ t: 1, T: 25, L: 100 }).mu - 0.89) > 0.005) failures.push('viscosity at 25 C');
  }
  for (const bad of [{ t: 10, T: 20, L: 0 }]) { let threw = false; try { settlingJar(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
