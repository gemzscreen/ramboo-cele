// Stage 3 checks for js/models/tailingsPond.js.
import { tailingsPond } from '../../js/models/tailingsPond.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2700 t, 30%, 2.7, e = 1, 20 ha: 1000 + 6300 = 7300; 2000; 730 000/200 000 = 3.65
  const h = tailingsPond({ M: 2700, C: 30, G: 2.7, e: 1, A: 20 });
  near(h.V, 7300, 'V', 1e-05); near(h.U, 2000, 'U', 1e-05); near(h.h, 3.65, 'h', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(200, 6000), C: u(20, 50), G: u(2.6, 3.2), e: u(0.7, 1.4), A: u(5, 60) }; let r; try { r = tailingsPond(v); } catch { continue; }
    near(r.F, r.W - v.e * r.s, 'water left after the voids are full'); near((100 * v.M) / (v.M + r.W), v.C, 'share of rock');
  }
  for (const bad of [{ M: 2700, C: 100, G: 2.7, e: 1, A: 20 }]) { let threw = false; try { tailingsPond(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
