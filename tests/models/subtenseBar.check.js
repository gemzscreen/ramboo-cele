// Stage 3 checks for js/models/subtenseBar.js.
import { subtenseBar } from '../../js/models/subtenseBar.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 68 min 30 s: half angle 0.5708333 deg, 1/tan = 100.36888
  const h = subtenseBar({ b: 2, M: 68, S: 30 });
  near(h.D, 100.36884749437948, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(1, 3), M: u(20, 120), S: u(0, 59) }; let r; try { r = subtenseBar(v); } catch { continue; }
    near(2 * Math.atan(v.b / 2 / r.D) * (10800 / Math.PI), r.a, 'angle'); const w = v.S + 0.01; let o; o = subtenseBar({ ...v, S: w }); near((r.D - o.D) * 1e5, r.per, 'one second', 1e-2);
  }
  for (const bad of [{ b: 0, M: 60, S: 0 }]) { let threw = false; try { subtenseBar(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
