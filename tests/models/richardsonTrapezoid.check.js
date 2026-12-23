// Stage 3 checks for js/models/richardsonTrapezoid.js.
import { richardsonTrapezoid } from '../../js/models/richardsonTrapezoid.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 18.5: 18
  const h = richardsonTrapezoid({ T1: 20, T2: 18.5 });
  near(h.I, 18, 'I', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T1: u(5, 90), T2: u(5, 90) }; let r; try { r = richardsonTrapezoid(v); } catch { continue; }
    const f = (x) => v.T1 * x ** 3 + v.T2 * x; const a = f(0) / 2 + f(1) / 2; const b = (f(0) + 2 * f(0.5) + f(1)) / 4; near(richardsonTrapezoid({ T1: a, T2: b }).I, v.T1 / 4 + v.T2 / 2, 'exact for a cubic');
  }
  for (const bad of [{ T1: 0, T2: 18.5 }]) { let threw = false; try { richardsonTrapezoid(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
