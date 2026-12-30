// Stage 3 checks for js/models/tunnelPlug.js.
import { tunnelPlug } from '../../js/models/tunnelPlug.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 50 m, 0.2 MPa: 490.5(12.5664) = 6163.80; 20 mm; 490.5(4)/800 = 2.4525
  const h = tunnelPlug({ D: 4, H: 50, t: 0.2 });
  near(h.F, 6163.804786343174, 'F', 1e-05); near(h.e, 20, 'e', 1e-05); near(h.L, 2.4525, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(2, 8), H: u(10, 150), t: u(0.05, 0.6) }; let r; try { r = tunnelPlug(v); } catch { continue; }
    let F = 0; let M = 0; const n = 4000; for (let i = 0; i < n; i++) { const z = -v.D / 2 + ((i + 0.5) * v.D) / n; const f = 9.81 * (v.H + z) * 2 * Math.sqrt(v.D ** 2 / 4 - z * z) * (v.D / n); F += f; M += f * z; } near(F, r.F, 'push by strips', 1e-4); near((1000 * M) / F, r.e, 'line of action', 1e-4);
  }
  for (const bad of [{ D: 4, H: 1, t: 0.2 }]) { let threw = false; try { tunnelPlug(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
