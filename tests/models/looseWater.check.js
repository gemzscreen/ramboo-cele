// Stage 3 checks for js/models/looseWater.js.
import { looseWater } from '../../js/models/looseWater.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 x 6 m, draft 1.5: BM = 36/18 = 2; 0.75 + 2 - 1.75 = 1; tank 9 x 4: 48/180 = 0.2666667
  const h = looseWater({ L: 20, B: 6, d: 1.5, kg: 1.75, l: 9, b: 4 });
  near(h.BM, 2, 'BM', 1e-05); near(h.GM, 1, 'GM', 1e-05); near(h.GMf, 0.7333333333333334, 'GMf', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(15, 30), B: u(5, 10), d: u(1, 2.5), kg: u(1, 3), l: u(3, 10), b: u(2, 5) }; let r; try { r = looseWater(v); } catch { continue; }
    near((v.L * v.B ** 3) / 12 / (v.L * v.B * v.d), r.BM, 'I/V');
  }
  for (const bad of [{ L: 20, B: 6, d: 1.5, kg: 1.75, l: 9, b: 7 }]) { let threw = false; try { looseWater(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
