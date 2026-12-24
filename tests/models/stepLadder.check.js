// Stage 3 checks for js/models/stepLadder.js.
import { stepLadder } from '../../js/models/stepLadder.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.8 kN, 0.6, 2.4, 0.9, 1.6 m: 0.266667 and 0.533333; 0.16/1.5 = 0.106667; 0.287209
  const h = stepLadder({ W: 0.8, a: 0.6, h: 2.4, t: 0.9, y: 1.6 });
  near(h.RA, 0.5333333333333333, 'RA', 1e-05); near(h.T, 0.10666666666666667, 'T', 1e-05); near(h.H, 0.28720878971384023, 'H', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(0.5, 1.2), a: u(0.4, 1), h: u(1.8, 3.5), t: u(0.5, 1.5), y: u(0.5, 1.7) }; let r; try { r = stepLadder(v); } catch { continue; }
    near(r.RA * v.a, r.T * (v.h - v.t) + v.W * v.a * (1 - v.y / v.h), 'moments of the front leg about the hinge');
  }
  for (const bad of [{ W: 0.8, a: 0.6, h: 2.4, t: 2.5, y: 1.6 }]) { let threw = false; try { stepLadder(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
