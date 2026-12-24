// Stage 3 checks for js/models/fareElastic.js.
import { fareElastic } from '../../js/models/fareElastic.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 times the fare with 0.5: one half of 8000
  const h = fareElastic({ Q: 8000, p1: 10, p2: 40, e: 0.5 });
  near(h.Q2, 4000, 'Q2', 1e-05); near(h.I2, 160000, 'I2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(2000, 20000), p1: u(10, 30), p2: u(12, 45), e: u(0.2, 0.9) }; let r; try { r = fareElastic(v); } catch { continue; }
    const d = 1e-5; near(((fareElastic({ ...v, p2: v.p2 * (1 + d) }).Q2 / r.Q2 - 1) / d), -v.e, 'percent for percent', 1e-3);
  }
  for (const bad of [{ Q: 8000, p1: 0, p2: 40, e: 0.5 }]) { let threw = false; try { fareElastic(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
