// Stage 3 checks for js/models/roundGate.js.
import { roundGate } from '../../js/models/roundGate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.2 m, 2 m deep: 9.81(2)(1.13097336) = 22.1896972; e = 45 mm; M = 0.998536375
  const h = roundGate({ D: 1.2, y: 2 });
  near(h.F, 22.1896972, 'F', 1e-05); near(h.e, 45, 'e', 1e-05); near(h.M, 0.998536375, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.5, 2.5), y: u(1.3, 6) }; let r; try { r = roundGate(v); } catch { continue; }
    const N = 4000; let F = 0; let M = 0; for (let j = 0; j < N; j++) { const t = ((j + 0.5) * Math.PI) / N; const z = -(v.D / 2) * Math.cos(t); const f = 9.81 * (v.y + z) * v.D * Math.sin(t) * (v.D / 2) * Math.sin(t) * (Math.PI / N); F += f; M += f * z; } near(F, r.F, 'strips, force', 1e-5); near(M, r.M, 'strips, moment', 1e-4); near(roundGate({ ...v, y: v.y + 1 }).M, r.M, 'moment does not depend on the depth');
  }
  for (const bad of [{ D: 1.2, y: 0.5 }]) { let threw = false; try { roundGate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
