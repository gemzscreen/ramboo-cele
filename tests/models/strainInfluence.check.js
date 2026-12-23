// Stage 3 checks for js/models/strainInfluence.js.
import { strainInfluence } from '../../js/models/strainInfluence.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 1 m, 18, 198, 10 and 20 MPa, 5 years: 1 - 9/180 = 0.95; 0.95(180)(0.03 + 0.045) = 12.825; 1.3397940(12.825) = 17.182858
  const h = strainInfluence({ B: 2, D: 1, y: 18, q: 198, E1: 10, E2: 20, t: 5 });
  near(h.C1, 0.95, 'C1', 1e-05); near(h.S0, 12.825, 'S0', 1e-05); near(h.S, 17.182858, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1, 4), D: u(0.5, 2), y: u(16, 20), q: u(150, 350), E1: u(5, 20), E2: u(8, 40), t: u(1, 50) }; let r; try { r = strainInfluence(v); } catch { continue; }
    let s = 0; const N = 2000; for (let j = 0; j < N; j++) { const z = ((j + 0.5) * 2 * v.B) / N; const I = z < v.B / 2 ? (1.2 * z) / v.B : (0.4 * (2 * v.B - z)) / v.B; s += ((I / (z < v.B / 2 ? v.E1 : v.E2)) * 2 * v.B) / N; } near(s, r.sum, 'strips', 1e-3); near(10 ** ((r.C2 - 1) / 0.2) / 10, v.t, 'years'); near(r.S0 / r.sum, r.qn - r.q0 / 2, 'net pressure');
  }
  for (const bad of [{ B: 2, D: 1, y: 18, q: 30, E1: 10, E2: 20, t: 5 }]) { let threw = false; try { strainInfluence(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
