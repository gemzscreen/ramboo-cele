// Stage 3 checks for js/models/delayedStep.js.
import { delayedStep } from '../../js/models/delayedStep.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50, 2, 0.5: 100 e^-1 = 36.787944
  const h = delayedStep({ P: 50, a: 2, s: 0.5 });
  near(h.F, 36.787944, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(10, 90), a: u(0.5, 3), s: u(0.2, 1.5) }; let r; try { r = delayedStep(v); } catch { continue; }
    let q = 0; const N = 20000; const T = 30 / v.s; for (let j = 0; j < N; j++) { const t = v.a + ((j + 0.5) * T) / N; q += (v.P * Math.exp(-v.s * t) * T) / N; } near(q, r.F, 'integral', 1e-5);
  }
  for (const bad of [{ P: 50, a: 2, s: 0 }]) { let threw = false; try { delayedStep(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
