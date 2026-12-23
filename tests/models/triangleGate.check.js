// Stage 3 checks for js/models/triangleGate.js.
import { triangleGate } from '../../js/models/triangleGate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 by 3 m, 1 m down: 3; 88.29; 3 + 0.5/3 = 3.16666667; 88.29(0.83333333)/3 = 24.525
  const h = triangleGate({ b: 2, h: 3, y: 1 });
  near(h.F, 88.29, 'F', 1e-05); near(h.hp, 3.16666667, 'hp', 1e-05); near(h.R, 24.525, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(0.5, 4), h: u(0.5, 4), y: u(0, 5) }; let r; try { r = triangleGate(v); } catch { continue; }
    let F = 0; let M = 0; const N = 4000; for (let i = 0; i < N; i += 1) { const z = ((i + 0.5) * v.h) / N; const f = 9.81 * (v.y + z) * ((v.b * z) / v.h) * (v.h / N); F += f; M += f * (v.h - z); } if (Math.abs(F / r.F - 1) > 1e-5 || Math.abs(M / v.h / r.R - 1) > 1e-5) failures.push('strips');
  }
  for (const bad of [{ b: 2, h: 0, y: 1 }]) { let threw = false; try { triangleGate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
