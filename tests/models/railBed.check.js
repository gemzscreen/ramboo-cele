// Stage 3 checks for js/models/railBed.js.
import { railBed } from '../../js/models/railBed.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 20 x 10^6: B^4 = 1.25 x 10^-12; 80 kN: 20/B, 80 000 B/40, times 20 x 600
  const h = railBed({ P: 80, I: 20, k: 20, s: 600 });
  near(h.M, 18.914832180063517, 'M', 0.0001); near(h.y, 2.114742526881128, 'y', 0.0001); near(h.Q, 25.37691032257354, 'Q', 0.0001);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(40, 150), I: u(8, 35), k: u(10, 50), s: u(500, 800) }; let r; try { r = railBed(v); } catch { continue; }
    const f = (x) => r.y * Math.exp(-r.B * x) * (Math.cos(r.B * x) + Math.sin(r.B * x)); let F = 0; const n = 4000; const d = 12 / r.B / n; for (let i = 0; i < n; i++) F += 2 * v.k * f((i + 0.5) * d) * d; near(F, 1000 * v.P, 'the bed carries the wheel', 1e-4); const e = 1e-3 / r.B; near(200000 * v.I * 1e6 * ((2 * (r.y - f(e))) / (e * e)), r.M * 1e6, 'curvature under the wheel', 2e-3);
  }
  for (const bad of [{ P: 80, I: 20, k: 0, s: 600 }]) { let threw = false; try { railBed(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
