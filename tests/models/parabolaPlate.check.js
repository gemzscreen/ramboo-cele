// Stage 3 checks for js/models/parabolaPlate.js.
import { parabolaPlate } from '../../js/models/parabolaPlate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 16(210)(10^6)/105 = 32 x 10^6
  const h = parabolaPlate({ b: 210, h: 100 });
  near(h.I, 32, 'I', 1e-05); near(h.A, 14000, 'A', 1e-05); near(h.y, 40, 'y', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { b: u(100, 900), h: u(50, 600) }; let r; try { r = parabolaPlate(v); } catch { continue; }
    used++;
    { let I = 0; const N = 400; for (let j = 0; j < N; j++) { const s = -1 + (2 * (j + 0.5)) / N; const y = v.h * (1 - s * s); I += (y ** 3 / 3) * (v.b / N); } near(1e6 * r.I, I, 'sum of strips', 1e-4); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ b: 0, h: 100 }]) { let threw = false; try { parabolaPlate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
