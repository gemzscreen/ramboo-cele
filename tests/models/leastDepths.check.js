// Stage 3 checks for js/models/leastDepths.js.
import { leastDepths } from '../../js/models/leastDepths.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 7.4 and 2 m, 280 MPa, 1500 kg/m3: 0.8; 320; 200; 1.2: 338.2857 mm
  const h = leastDepths({ L: 7.4, c: 2, fy: 280, wc: 1500 });
  near(h.h1, 320, 'h1', 1e-05); near(h.h2, 200, 'h2', 1e-05); near(h.h3, 338.2857142857143, 'h3', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 10), c: u(1, 3), fy: u(280, 550), wc: u(1440, 1840) }; let r; try { r = leastDepths(v); } catch { continue; }
    near(leastDepths({ ...v, fy: 420 }).h1, (1000 * v.L) / 18.5, 'no change at 420 MPa');
  }
  for (const bad of [{ L: 7.4, c: 2, fy: 0, wc: 1500 }]) { let threw = false; try { leastDepths(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
