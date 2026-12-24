// Stage 3 checks for js/models/craneBarge.js.
import { craneBarge } from '../../js/models/craneBarge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 x 12 m, 4500 + 324 kN: 4824/2412 = 2 m; 1 + 6 = 7; (9000 + 3240)/4824 = 2.537313; 324(8)/(4824 x 4.462687) = 0.1204013
  const h = craneBarge({ L: 20, B: 12, W: 4500, KG: 2, w: 324, z: 10, x: 8 });
  near(h.T, 2, 'T', 1e-05); near(h.GM, 4.462686567164178, 'GM', 1e-05); near(h.q, 6.865440870045092, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(18, 40), B: u(10, 16), W: u(4000, 9000), KG: u(1.5, 3), w: u(100, 500), z: u(8, 20), x: u(5, 15) }; let r; try { r = craneBarge(v); } catch { continue; }
    near((v.W + v.w) * r.GM * Math.tan((r.q * Math.PI) / 180), v.w * v.x, 'moments'); near(r.T * 10.05 * v.L * v.B, v.W + v.w, 'floats');
  }
  for (const bad of [{ L: 20, B: 3, W: 4500, KG: 3, w: 324, z: 50, x: 8 }]) { let threw = false; try { craneBarge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
