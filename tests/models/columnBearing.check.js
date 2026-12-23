// Stage 3 checks for js/models/columnBearing.js.
import { columnBearing } from '../../js/models/columnBearing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 square on 2.5 m, 500 deep, 35 and 21: 0.5525(35)(160000) = 3094; 0.5525(21)(160000)(2) = 3712.8; 3500: 406000/(0.65(415)) = 1505.1
  const h = columnBearing({ c: 400, B: 2500, h: 500, fc: 35, ff: 21, fy: 415, P: 3500 });
  near(h.col, 3094.0, 'col', 1e-05); near(h.foot, 3712.7999999999997, 'foot', 1e-05); near(h.As, 1505.097312326228, 'As', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c: u(300, 600), B: u(1500, 3500), h: u(300, 700), fc: u(21, 42), ff: u(18, 28), fy: 415, P: u(1500, 6000) }; let r; try { r = columnBearing(v); } catch { continue; }
    if (r.k < 1 || r.k > 2) failures.push('spread factor out of range'); if (r.As < r.least - 1e-9 || (r.need > r.least && Math.abs(0.65 * v.fy * r.As / 1000 + r.weak - v.P) > 1e-6)) failures.push('dowels do not carry the rest');
  }
  for (const bad of [{ c: 400, B: 300, h: 500, fc: 35, ff: 21, fy: 415, P: 3500 }]) { let threw = false; try { columnBearing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
