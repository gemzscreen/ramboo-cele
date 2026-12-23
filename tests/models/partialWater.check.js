// Stage 3 checks for js/models/partialWater.js.
import { partialWater } from '../../js/models/partialWater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2, 1.5, 1 m, 18, 20, 22, 28: 14.095; 594 + 394.66 = 988.66; 336.27 + 285.32 = 621.59; 37.1280319
  const h = partialWater({ B: 2, D: 1.5, dw: 1, y: 18, ys: 20, Nq: 22, Ng: 28 });
  near(h.ym, 14.095, 'ym', 1e-05); near(h.qu, 988.66, 'qu', 1e-05); near(h.loss, 37.1280319, 'loss', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1, 3), D: u(0.8, 2.5), dw: u(0, 1), y: u(16, 19), ys: u(19, 21), Nq: u(15, 40), Ng: u(15, 60) }; let r; try { r = partialWater(v); } catch { continue; }
    let s = 0; for (let j = 0; j < 1000; j++) s += ((j + 0.5) * v.B) / 1000 < v.dw ? v.y : r.yb; near(s / 1000, r.ym, 'mean of the unit weights', 2e-3); if (r.q0 > r.qu) failures.push('water helps');
  }
  for (const bad of [{ B: 2, D: 1.5, dw: 3, y: 18, ys: 20, Nq: 22, Ng: 28 }]) { let threw = false; try { partialWater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
