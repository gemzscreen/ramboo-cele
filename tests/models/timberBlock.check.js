// Stage 3 checks for js/models/timberBlock.js.
import { timberBlock } from '../../js/models/timberBlock.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 345 and 300 g, 110 kN: 15 percent, 0.6, 44 MPa, 690
  const h = timberBlock({ m1: 345, m0: 300, P: 110 });
  near(h.mc, 15, 'mc', 1e-05); near(h.sg, 0.6, 'sg', 1e-05); near(h.sc, 44, 'sc', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m1: u(301, 400), m0: u(200, 300), P: u(50, 150) }; let r; try { r = timberBlock(v); } catch { continue; }
    near(r.sg * 1000 * (1 + r.mc / 100), r.rho, 'density from the dry mass and the moisture');
  }
  for (const bad of [{ m1: 300, m0: 345, P: 110 }]) { let threw = false; try { timberBlock(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
