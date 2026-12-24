// Stage 3 checks for js/models/orderCost.js.
import { orderCost } from '../../js/models/orderCost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 bags of 20000 a year, 900 and 10 pesos: 18000 + 5000 = 23000 against 18973.67: 21.2205% more
  const h = orderCost({ Q: 1000, D: 20000, A: 900, H: 10 });
  near(h.C, 23000, 'C', 1e-05); near(h.least, 18973.665961010276, 'least', 1e-05); near(h.more, 21.220643639787863, 'more', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(200, 6000), D: u(5000, 40000), A: u(300, 2000), H: u(5, 30) }; let r; try { r = orderCost(v); } catch { continue; }
    const t = v.Q / r.best; near(r.C / r.least, (t + 1 / t) / 2, 'shape of the curve'); if (r.C < r.least - 1e-6) failures.push('below the least cost');
  }
  for (const bad of [{ Q: 0, D: 20000, A: 900, H: 10 }]) { let threw = false; try { orderCost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
