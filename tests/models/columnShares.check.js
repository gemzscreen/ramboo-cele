// Stage 3 checks for js/models/columnShares.js.
import { columnShares } from '../../js/models/columnShares.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 2 m, 100 kN, 20 000: ratio 8: 10 and 80 kN; 10(64)/240 000 = 2.66667 mm; 80 and 20 kN m
  const h = columnShares({ H: 4, h: 2, F: 100, B: 20000 });
  near(h.U, 10, 'U', 1e-05); near(h.V, 80, 'V', 1e-05); near(h.d, 2.6666666666666665, 'd', 1e-05); near(h.M, 80, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3.5, 6), h: u(1.5, 3.4), F: u(50, 400), B: u(8000, 60000) }; let r; try { r = columnShares(v); } catch { continue; }
    near(2 * r.U + r.V, v.F, 'level forces'); near((1000 * r.M * v.h ** 2) / (6 * v.B), r.d, 'movement of the short column');
  }
  for (const bad of [{ H: 4, h: 5, F: 100, B: 20000 }]) { let threw = false; try { columnShares(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
