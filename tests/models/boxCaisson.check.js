// Stage 3 checks for js/models/boxCaisson.js.
import { boxCaisson } from '../../js/models/boxCaisson.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 by 6 by 5 m, walls 0.4, slab 0.5, 10 kN/m3, 4 m: 2033.28 kN; 3.3888 m; 2400 - 2033.28 = 366.72; 0.76655
  const h = boxCaisson({ L: 10, B: 6, H: 5, t: 0.4, s: 0.5, g: 10, D: 4 });
  near(h.W, 2033.2800000000007, 'W', 1e-05); near(h.d, 3.388800000000001, 'd', 1e-05); near(h.need, 366.71999999999935, 'need', 1e-05); near(h.y, 0.7665551839464869, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(8, 16), B: u(5, 8), H: u(4, 7), t: u(0.25, 0.45), s: u(0.3, 0.6), g: 10.05, D: u(3.5, 4) }; let r; try { r = boxCaisson(v); } catch { continue; }
    near(r.W + v.g * r.inside * r.y, v.g * v.L * v.B * v.D, 'balance at the bottom'); near(24 * (v.L * v.B * v.s + (2 * v.L * v.t + 2 * (v.B - 2 * v.t) * v.t) * (v.H - v.s)), r.W, 'weight by parts');
  }
  for (const bad of [{ L: 10, B: 0.6, H: 5, t: 0.4, s: 0.5, g: 10, D: 4 }]) { let threw = false; try { boxCaisson(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
