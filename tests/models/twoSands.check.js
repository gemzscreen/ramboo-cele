// Stage 3 checks for js/models/twoSands.js.
import { twoSands } from '../../js/models/twoSands.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 degrees both, 16 and 18, 3 and 2 m: 16, 16, 28 kPa; 24 + 32 + 12 = 68; (24(3) + 32 + 8)/68
  const h = twoSands({ H1: 3, H2: 2, g1: 16, g2: 18, q1: 30, q2: 30 });
  near(h.p2, 16, 'p2', 1e-05); near(h.P, 68, 'P', 1e-05); near(h.x, 1.6470588235294117, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H1: u(1, 5), H2: u(1, 5), g1: u(15, 18), g2: u(16, 20), q1: u(26, 34), q2: u(28, 40) }; let r; try { r = twoSands(v); } catch { continue; }
    let P = 0; let M = 0; const n = 4000; const H = v.H1 + v.H2; for (let i = 0; i < n; i++) { const z = ((i + 0.5) * H) / n; const p = z < v.H1 ? r.K1 * v.g1 * z : r.K2 * (r.s + v.g2 * (z - v.H1)); P += (p * H) / n; M += (p * (H - z) * H) / n; } near(P, r.P, 'strips', 1e-3); near(M / P, r.x, 'height', 1e-3);
  }
  for (const bad of [{ H1: 0, H2: 2, g1: 16, g2: 18, q1: 30, q2: 30 }]) { let threw = false; try { twoSands(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
