// Stage 3 checks for js/models/gridDistance.js.
import { gridDistance } from '../../js/models/gridDistance.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 m at 6371 m height, factor 1: 1000/1.001 = 999.0010
  const h = gridDistance({ D: 1000, h: 6371, k: 1 });
  near(h.G, 999.0009990009991, 'G', 1e-05); near(h.c, 0.9990009990009412, 'c', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(300, 5000), h: u(100, 2500), k: u(0.9999, 1.0003) }; let r; try { r = gridDistance(v); } catch { continue; }
    near(r.G / v.k + (r.G / v.k) * (v.h / 6371000), v.D, 'back to the ground');
  }
  for (const bad of [{ D: 1000, h: 100, k: 2 }]) { let threw = false; try { gridDistance(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
