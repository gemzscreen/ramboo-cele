// Stage 3 checks for js/models/fiveCorrelation.js.
import { fiveCorrelation } from '../../js/models/fiveCorrelation.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 21, 26, 27, 35, 36: mean 29, Sxy 39, Syy 162; 39/40.2492236
  const h = fiveCorrelation({ y1: 21, y2: 26, y3: 27, y4: 35, y5: 36 });
  near(h.m, 29, 'm', 1e-05); near(h.Sxy, 39, 'Sxy', 1e-05); near(h.r, 0.96896287, 'r', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { y1: u(10, 30), y2: u(10, 40), y3: u(10, 50), y4: u(20, 60), y5: u(20, 70) }; let r; try { r = fiveCorrelation(v); } catch { continue; }
    let e = 0; [v.y1, v.y2, v.y3, v.y4, v.y5].forEach((q, i) => { e += (q - r.m - r.b * (i - 2)) ** 2; }); near(1 - e / r.Syy, r.r ** 2, 'share explained by the line');
  }
  for (const bad of [{ y1: 5, y2: 5, y3: 5, y4: 5, y5: 5 }]) { let threw = false; try { fiveCorrelation(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
