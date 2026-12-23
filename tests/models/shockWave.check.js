// Stage 3 checks for js/models/shockWave.js.
import { shockWave } from '../../js/models/shockWave.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 at 80 and 100 at 10: 1600, 1000; -600/80 = -7.5
  const h = shockWave({ k1: 20, v1: 80, k2: 100, v2: 10 });
  near(h.w, -7.5, 'w', 1e-05); near(h.back, 7.5, 'back', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { k1: u(10, 30), v1: u(60, 100), k2: u(60, 140), v2: u(0, 20) }; let r; try { r = shockWave(v); } catch { continue; }
    near(v.k1 * (v.v1 - r.w), v.k2 * (v.v2 - r.w), 'as many cars enter the boundary as leave it');
  }
  for (const bad of [{ k1: 20, v1: 80, k2: 20, v2: 10 }]) { let threw = false; try { shockWave(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
