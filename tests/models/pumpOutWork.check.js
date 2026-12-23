// Stage 3 checks for js/models/pumpOutWork.js.
import { pumpOutWork } from '../../js/models/pumpOutWork.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 3 m of water, spout 2 m up: 9.81(7.06858347)(3)(3.5) = 728.09944
  const h = pumpOutWork({ D: 3, h: 3, z: 2 });
  near(h.W, 728.09944, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(1, 6), h: u(1, 6), z: u(0.3, 4) }; let r; try { r = pumpOutWork(v); } catch { continue; }
    const N = 2000; let W = 0; for (let j = 0; j < N; j++) { const y = ((j + 0.5) * v.h) / N; W += (9.81 * r.A * v.h * (v.z + y)) / N; } near(W, r.W, 'layer by layer');
  }
  for (const bad of [{ D: 3, h: 0, z: 2 }]) { let threw = false; try { pumpOutWork(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
