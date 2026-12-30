// Stage 3 checks for js/models/crusherLoop.js.
import { crusherLoop } from '../../js/models/crusherLoop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 90 t/h, 60%, 90%: 90/0.54 = 166.667; 76.6667
  const h = crusherLoop({ F: 90, p: 60, e: 90 });
  near(h.X, 166.66666666666666, 'X', 1e-05); near(h.B, 76.66666666666667, 'B', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { F: u(30, 300), p: u(40, 90), e: u(75, 98) }; let r; try { r = crusherLoop(v); } catch { continue; }
    let x = 0; for (let i = 0; i < 400; i++) x = v.F + x * (1 - (v.p * v.e) / 10000); near(x, r.X, 'loop that has settled', 1e-6);
  }
  for (const bad of [{ F: 90, p: 0, e: 90 }]) { let threw = false; try { crusherLoop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
