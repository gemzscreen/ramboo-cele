// Stage 3 checks for js/models/narrowStream.js.
import { narrowStream } from '../../js/models/narrowStream.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 m3/s, 8 m wide, 2 m deep: V = 2.5, E = 2.318552; bm = 40/sqrt(9.81(1.545701)^3) = 6.645559 m
  const h = narrowStream({ Q: 40, B: 8, b: 4, y: 2 });
  near(h.bm, 6.6456425105623715, 'bm', 1e-05); near(h.yc, 2.1682548718200434, 'yc', 1e-05); near(h.y2, 2.1682548718200434, 'y2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(10, 50), B: 8, b: u(3, 8), y: 2 }; let r; try { r = narrowStream(v); } catch { continue; }
    near(r.y1 + r.V1 ** 2 / 19.62, r.y2 + r.V2 ** 2 / 19.62, 'same energy'); if (r.choked !== (r.rise > 1e-7)) failures.push('rises only when choked');
  }
  for (const bad of [{ Q: 60, B: 8, b: 4, y: 1 }]) { let threw = false; try { narrowStream(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
