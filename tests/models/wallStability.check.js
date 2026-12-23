// Stage 3 checks for js/models/wallStability.js.
import { wallStability } from '../../js/models/wallStability.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 m, 3.5 m, 1 m, 30 degrees, 0.5: Ka 1/3, Pa 75; 43.2(1.2) + 42(1.75) + 170.1(2.45) = 542.085; 125; x = 417.085/255.3
  const h = wallStability({ H: 5, B: 3.5, T: 1, phi: 30, mu: 0.5 });
  near(h.Pa, 75, 'Pa', 1e-05); near(h.W, 255.3, 'W', 1e-05); near(h.FSO, 4.33668, 'FSO', 1e-05); near(h.FSS, 1.702, 'FSS', 1e-05); near(h.x, 1.6337054, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 7), B: u(1.6, 5), T: u(0.2, 1.1), phi: u(25, 40), mu: u(0.3, 0.6) }; let r; try { r = wallStability(v); } catch { continue; }
    if (r.qt !== null) { // The soil pressure carries the weight at the same place.
      const len = r.bear; const from = r.qt === 0 ? v.B - len : 0; let F = 0; let M = 0; for (let i = 0; i < 2000; i++) { const z = (i + 0.5) / 2000; const q = r.qt + (r.qh - r.qt) * z; F += (q * len) / 2000; M += (q * len * (from + z * len)) / 2000; }
      near(F, r.W, 'pressure carries the weight', 1e-5); near(M / F, r.x, 'at the same place', 1e-5); }
  }
  for (const bad of [{ H: 5, B: 1, T: 1, phi: 30, mu: 0.5 }]) { let threw = false; try { wallStability(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
