// Stage 3 checks for js/models/plateGrid.js.
import { plateGrid } from '../../js/models/plateGrid.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: top 240, the others 1 to keep them positive: 7(241) + 2(241) + 2(2) + 2 = 2175; /24 = 90.625
  const h = plateGrid({ T: 240, B: 1, L: 1, R: 1 });
  near(h.u1, 90.625, 'u1', 1e-05); near(h.u3, 30.875, 'u3', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(50, 300), B: u(5, 100), L: u(5, 150), R: u(5, 150) }; let r; try { r = plateGrid(v); } catch { continue; }
    near(4 * r.u1, v.T + v.L + r.u2 + r.u3, 'point 1'); near(4 * r.u2, v.T + v.R + r.u1 + r.u4, 'point 2'); near(4 * r.u3, v.B + v.L + r.u1 + r.u4, 'point 3'); near(4 * r.u4, v.B + v.R + r.u2 + r.u3, 'point 4');
  }
  for (const bad of [{ T: 0, B: 1, L: 1, R: 1 }]) { let threw = false; try { plateGrid(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
