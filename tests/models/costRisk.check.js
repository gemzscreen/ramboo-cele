// Stage 3 checks for js/models/costRisk.js.
import { triangleCost } from '../../js/models/triangleCost.js';
import { costRisk } from '../../js/models/costRisk.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10, 13, 22 million, budget 19: 100(9)/(12 x 9) = 8.333333%; mean 15; 22 - sqrt(0.2 x 108) = 17.352420
  const h = costRisk({ a: 10, c: 13, b: 22, x: 19 });
  near(h.p, 8.333333333333334, 'p', 1e-05); near(h.m, 15, 'm', 1e-05); near(h.x80, 17.352419984551098, 'x80', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(8, 14), c: u(15, 20), b: u(21, 40), x: u(10, 40) }; let r; try { r = costRisk(v); } catch { continue; }
    near(costRisk({ ...v, x: r.x80 }).p, 20, 'one case in five passes it'); if (v.x >= v.c && v.x <= v.b) near(triangleCost(v).p, r.p, 'above the most likely cost');
  }
  for (const bad of [{ a: 10, c: 10, b: 22, x: 19 }]) { let threw = false; try { costRisk(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
