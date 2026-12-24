// Stage 3 checks for js/models/coolingBill.js.
import { coolingBill } from '../../js/models/coolingBill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 kW with 4: 2 kW; 10 h: 520 kWh; 10 pesos
  const h = coolingBill({ Q: 8, e: 4, h: 10, p: 10 });
  near(h.W, 2, 'W', 1e-05); near(h.E, 520, 'E', 1e-05); near(h.C, 5200, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(2, 12), e: u(2.5, 5), h: u(6, 14), p: u(8, 15) }; let r; try { r = coolingBill(v); } catch { continue; }
    near((r.C * v.e) / (26 * v.h * v.p), v.Q, 'heat taken out');
  }
  for (const bad of [{ Q: 8, e: 0, h: 10, p: 10 }]) { let threw = false; try { coolingBill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
