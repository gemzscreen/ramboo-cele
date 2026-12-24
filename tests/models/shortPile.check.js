// Stage 3 checks for js/models/shortPile.js.
import { shortPile } from '../../js/models/shortPile.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 degrees: Kp = 3; 0.5 m, 3 m, 1.5 m, 16: 16(0.5)(27)(3)/9 = 72; f^2 = 72/36 = 2; 72(1.5 + 0.942809)
  const h = shortPile({ D: 0.5, L: 3, e: 1.5, g: 16, q: 30 });
  near(h.H, 72, 'H', 1e-05); near(h.f, 1.4142135623730951, 'f', 1e-05); near(h.M, 175.88225099390857, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.3, 1), L: u(2, 5), e: u(0.5, 4), g: u(15, 19), q: u(28, 40) }; let r; try { r = shortPile(v); } catch { continue; }
    let T = 0; let V = r.H; let M = r.H * v.e; let top = 0; let at = 0; const n = 6000; const dz = v.L / n; for (let i = 0; i < n; i++) { const z = (i + 0.5) * dz; const p = 3 * r.Kp * v.g * z * v.D * dz; T += p * (v.L - z); M += V * dz - (p * dz) / 2; V -= p; if (M > top) { top = M; at = z; } } near(T, r.H * (v.e + v.L), 'moments about the toe', 1e-4); near(top, r.M, 'largest moment', 1e-3); near(at, r.f, 'its depth', 1e-2);
  }
  for (const bad of [{ D: 0, L: 3, e: 1.5, g: 16, q: 30 }]) { let threw = false; try { shortPile(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
