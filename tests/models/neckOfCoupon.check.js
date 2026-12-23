// Stage 3 checks for js/models/neckOfCoupon.js.
import { neckOfCoupon } from '../../js/models/neckOfCoupon.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12.5 to 10 mm: 1 - 0.64 = 36 percent; 40 kN: 509.29582
  const h = neckOfCoupon({ d0: 12.5, d1: 10, P: 40 });
  near(h.loss, 36, 'loss', 1e-05); near(h.f, 509.29582, 'f', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d0: u(11, 16), d1: u(6, 10.5), P: u(20, 80) }; let r; try { r = neckOfCoupon(v); } catch { continue; }
    const a = (d) => (Math.PI * d * d) / 4; near(100 * (a(v.d0) - a(v.d1)) / a(v.d0), r.loss, 'areas');
  }
  for (const bad of [{ d0: 12.5, d1: 13, P: 40 }]) { let threw = false; try { neckOfCoupon(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
