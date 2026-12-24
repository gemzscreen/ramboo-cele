// Stage 3 checks for js/models/hotAsphalt.js.
import { hotAsphalt } from '../../js/models/hotAsphalt.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 000 L at 165, 6.3 in 10 000, 1.02: 0.9055; 10 866 L; 11.08332 t
  const h = hotAsphalt({ V: 12000, T: 165, c: 6.3, d: 1.02 });
  near(h.f, 0.9055, 'f', 1e-05); near(h.V15, 10866, 'V15', 1e-05); near(h.m, 11.08332, 'm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(2000, 20000), T: u(100, 180), c: u(5.5, 6.5), d: u(1, 1.05) }; let r; try { r = hotAsphalt(v); } catch { continue; }
    if (r.V15 >= v.V) failures.push('cold asphalt takes less room');
  }
  for (const bad of [{ V: 12000, T: 10, c: 6.3, d: 1.02 }]) { let threw = false; try { hotAsphalt(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
