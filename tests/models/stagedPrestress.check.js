// Stage 3 checks for js/models/stagedPrestress.js.
import { stagedPrestress } from '../../js/models/stagedPrestress.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 260, 8600, 440, 350, 900 kN, 12 m, 10 kN/m, 35 MPa: S 19.5454545; 3.46153846 + 16.1162791 = 19.5778175; 112.32/S = 5.74660465; 292.32/S = 14.9559070; 0.82(19.5778175) = 16.0538104; (16.0538104 + 3.66797764)S/18 - 6.24
  const h = stagedPrestress({ A: 260, I: 8600, yb: 440, e: 350, Pi: 900, L: 12, w: 10, fc: 35 });
  near(h.f1, 13.8312129, 'f1', 1e-05); near(h.f2, 1.09790345, 'f2', 1e-05); near(h.wmax, 15.175064, 'wmax', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(180, 300), I: u(6000, 10000), yb: u(370, 460), e: u(200, 360), Pi: u(500, 1200), L: u(9, 15), w: u(3, 15), fc: u(30, 45) }; let r; try { r = stagedPrestress(v); } catch { continue; }
    // With the load wmax the stress is the limit, and each kN/m takes the same share.
    const again = stagedPrestress({ ...v, w: Math.max(0.01, r.wmax) }); if (r.wmax > 0.01) near(again.f2, -r.limit, 'limit reached', 1e-6); near(r.f1 * 0.82 + 0.82 * (r.M0 / r.S) - r.M0 / r.S - (v.w * v.L ** 2) / 8 / r.S, r.f2, 'stages');
  }
  for (const bad of [{ A: 260, I: 8600, yb: 340, e: 350, Pi: 900, L: 12, w: 10, fc: 35 }]) { let threw = false; try { stagedPrestress(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
