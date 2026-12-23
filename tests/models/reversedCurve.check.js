// Stage 3 checks for js/models/reversedCurve.js.
import { reversedCurve } from '../../js/models/reversedCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m, 60 degrees: 10/(2(0.5)) = 10 m; 20 sin 60 = 17.3205081
  const h = reversedCurve({ p: 10, I: 60 });
  near(h.R, 10, 'R', 1e-05); near(h.across, 17.3205081, 'across', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(5, 40), I: u(5, 40) }; let r; try { r = reversedCurve(v); } catch { continue; }
    near(Math.atan(v.p / r.across), (v.I * Math.PI) / 360, 'the chord makes half the angle');
  }
  for (const bad of [{ p: 10, I: 0 }]) { let threw = false; try { reversedCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
