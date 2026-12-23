// Stage 3 checks for js/models/bondPrice.js.
import { bondPrice } from '../../js/models/bondPrice.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 at 8% for 10 years to yield 10%: 40(12.4622103) + 376.889483 = 875.377897.
  near(bondPrice({ F: 1000, rate: 8, yld: 10, years: 10 }).price, 875.377897, 'price');
  for (let i = 0; i < runs; i++) { const v = { F: u(1000, 100000), rate: u(3, 14), yld: u(3, 14), years: 3 + Math.floor(15 * rng()) }; const r = bondPrice(v); let p = v.F; for (let k = 0; k < r.n; k++) p = (p + r.pay) / (1 + r.i); near(r.price, p, 'discounted step by step'); near(bondPrice({ ...v, yld: v.rate }).price, v.F, 'at par'); }
  for (const bad of [{ F: 1000, rate: 8, yld: 0, years: 10 }]) { let threw = false; try { bondPrice(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
