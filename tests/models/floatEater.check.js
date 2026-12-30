// Stage 3 checks for js/models/floatEater.js.
import { floatEater } from '../../js/models/floatEater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: day 12, 8 days, day 26, 5 late, 4 longer: float 6; 9 - 6 = 3
  const h = floatEater({ E: 12, d: 8, F: 26, s: 5, x: 4 });
  near(h.T, 6, 'T', 1e-05); near(h.Z, 3, 'Z', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { E: u(0, 40), d: u(1, 20), F: u(60, 80), s: u(0, 20), x: u(0, 20) }; let r; try { r = floatEater(v); } catch { continue; }
    near(r.Z, Math.max(v.F, v.E + v.s + v.d + v.x) - v.F, 'finish against the late finish');
  }
  for (const bad of [{ E: 12, d: 8, F: 19, s: 5, x: 4 }]) { let threw = false; try { floatEater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
