// Stage 3 checks for js/models/slabPressure.js.
import { slabPressure } from '../../js/models/slabPressure.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 + 0.5x + 0.25y on 6 by 4: 72 + 36 + 12 = 120
  const h = slabPressure({ a: 3, b: 0.5, c: 0.25, Lx: 6, Ly: 4 });
  near(h.W, 120, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 6), b: u(0.1, 1), c: u(0.1, 1), Lx: u(2, 8), Ly: u(2, 8) }; let r; try { r = slabPressure(v); } catch { continue; }
    let W = 0; for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) W += ((v.a + (v.b * v.Lx * (i + 0.5)) / 20 + (v.c * v.Ly * (j + 0.5)) / 20) * r.area) / 400; near(W, r.W, 'piece by piece');
  }
  for (const bad of [{ a: 3, b: 0.5, c: 0.25, Lx: 0, Ly: 4 }]) { let threw = false; try { slabPressure(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
