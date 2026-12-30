// Stage 3 checks for js/models/halfDisc.js.
import { halfDisc } from '../../js/models/halfDisc.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.2 m, 2 m: 2.26195 m2; 0.509296 m; 55.6810 kN; M = 9.81(2.304 + 0.814301) = 30.5905; 2.54939; 25.4921
  const h = halfDisc({ a: 1.2, c: 2 });
  near(h.F, 55.68051446167086, 'F', 1e-05); near(h.P, 25.492109169250625, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0.4, 3), c: u(0, 6) }; let r; try { r = halfDisc(v); } catch { continue; }
    let F = 0; let M = 0; const n = 4000; for (let i = 0; i < n; i++) { const z = ((i + 0.5) * v.a) / n; const f = 9.81 * (v.c + z) * 2 * Math.sqrt(v.a ** 2 - z * z) * (v.a / n); F += f; M += f * z; } near(F, r.F, 'push by strips', 1e-4); near(M, r.P * v.a, 'moment about the hinge', 1e-4);
  }
  for (const bad of [{ a: 0, c: 2 }]) { let threw = false; try { halfDisc(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
