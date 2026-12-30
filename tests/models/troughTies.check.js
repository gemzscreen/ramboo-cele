// Stage 3 checks for js/models/troughTies.js.
import { troughTies } from '../../js/models/troughTies.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.9 m, 1.1 m, 50 degrees, 1.5 m, 5 kN: 3.97305/0.766044 = 5.18645; arm 0.391623; 1.84649; 2.76974; 2.70784
  const h = troughTies({ h: 0.9, H: 1.1, a: 50, s: 1.5, N: 5 });
  near(h.F, 5.186448430881611, 'F', 1e-05); near(h.T, 2.7697203766713323, 'T', 1e-05); near(h.S, 2.7078545773684017, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(0.4, 1), H: u(1, 2), a: u(30, 80), s: u(0.5, 3), N: u(1, 10) }; let r; try { r = troughTies(v); } catch { continue; }
    let M = 0; let F = 0; const n = 1000; for (let i = 0; i < n; i++) { const y = ((i + 0.5) * r.l) / n; const p = 9.81 * (v.h - y * r.k); F += (p * r.l) / n; M += (p * y * r.l) / n; } near(F, r.F, 'push by strips', 1e-5); near(M, r.t * v.H, 'moment about the hinge', 1e-5); near(r.S * r.T, v.s * v.N, 'spacing');
  }
  for (const bad of [{ h: 1.2, H: 1.1, a: 50, s: 1.5, N: 5 }]) { let threw = false; try { troughTies(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
