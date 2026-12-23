// Stage 3 checks for js/models/partitionWall.js.
import { partitionWall } from '../../js/models/partitionWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 3 and 1.5 m: 88.29 - 22.0725 = 66.2175; 88.29 - 11.03625 = 77.25375; 77.25375/66.2175 = 1.16666667
  const h = partitionWall({ b: 2, h1: 3, h2: 1.5 });
  near(h.net, 66.2175, 'net', 1e-05); near(h.z, 1.16666667, 'z', 1e-05); near(h.M, 77.25375, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(1, 4), h1: u(3, 5), h2: u(0.5, 2.5) }; let r; try { r = partitionWall(v); } catch { continue; }
    // Net pressure: a triangle over a rectangle.
    const p = 9.81 * (v.h1 - v.h2) * v.b; const top = (p * (v.h1 - v.h2)) / 2; const low = p * v.h2; near(top + low, r.net, 'net diagram'); near(top * (v.h2 + (v.h1 - v.h2) / 3) + (low * v.h2) / 2, r.M, 'moment of the net diagram');
  }
  for (const bad of [{ b: 2, h1: 1.5, h2: 3 }]) { let threw = false; try { partitionWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
