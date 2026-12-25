// Stage 3 checks for js/models/levelledLot.js.
import { levelledLot } from '../../js/models/levelledLot.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: x = 1.9/1.9 = 1: 722/3.8
  const h = levelledLot({ L: 38, B: 19, D: 1.9, s: 0.81 });
  near(h.x, 1, 'x', 1e-05); near(h.V, 190, 'V', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { L: u(10, 80), B: u(5, 50), D: u(0.5, 5), s: u(0.7, 1) }; let r; try { r = levelledLot(v); } catch { continue; }
    used++;
    { let c = 0; let f = 0; const N = 2000; for (let j = 0; j < N; j++) { const z = r.x - (v.D * (j + 0.5)) / N; if (z > 0) c += (z * v.L * v.B) / N; else f -= (z * v.L * v.B) / N; } near(r.V, c, 'sum of strips', 1e-3); near(f, v.s * c, 'the fill takes all the soil', 3e-3); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ L: 40, B: 25, D: 0, s: 0.9 }]) { let threw = false; try { levelledLot(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
