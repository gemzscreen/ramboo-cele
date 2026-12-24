// Stage 3 checks for js/models/tiedLadder.js.
import { tiedLadder } from '../../js/models/tiedLadder.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 kN at the top, legs 2.5 m, half distance 1.5 m: h = 2; RB = 0.5; chain at half: 0.5(1.5)/1 = 0.75
  const h = tiedLadder({ W: 1, l: 2.5, a: 1.5, s: 1, k: 0.5 });
  near(h.h, 2, 'h', 1e-05); near(h.RB, 0.5, 'RB', 1e-05); near(h.T, 0.75, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(0.5, 1.5), l: 2.5, a: u(0.3, 1.2), s: u(0.1, 1), k: u(0.1, 0.85) }; let r; try { r = tiedLadder(v); } catch { continue; }
    near(r.RB * v.a, r.T * r.h * (1 - v.k), 'rear leg about the hinge'); near(r.RA * v.a, r.T * r.h * (1 - v.k) + v.W * v.a * (1 - v.s), 'front leg about the hinge');
  }
  for (const bad of [{ W: 1, l: 2.5, a: 2.5, s: 1, k: 0.5 }]) { let threw = false; try { tiedLadder(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
