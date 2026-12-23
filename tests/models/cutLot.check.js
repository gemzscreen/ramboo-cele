// Stage 3 checks for js/models/cutLot.js.
import { cutLot } from '../../js/models/cutLot.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 40 by 60, 25 percent: sqrt(400 + 300) = 26.4575; 60(6.4575)/20 = 19.3725
  const h = cutLot({ a: 20, b: 40, h: 60, p: 25 });
  near(h.A, 1800, 'A', 1e-05); near(h.w, 26.457513110645905, 'w', 1e-05); near(h.y, 19.372539331937716, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(15, 50), b: u(51, 90), h: u(20, 80), p: u(20, 80) }; let r; try { r = cutLot(v); } catch { continue; }
    near(((v.a + r.w) / 2) * r.y, (v.p / 100) * r.A, 'area of the part');
  }
  for (const bad of [{ a: 20, b: 20, h: 60, p: 25 }]) { let threw = false; try { cutLot(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
