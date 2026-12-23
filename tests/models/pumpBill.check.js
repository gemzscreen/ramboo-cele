// Stage 3 checks for js/models/pumpBill.js.
import { pumpBill } from '../../js/models/pumpBill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 m³/h, 20 m, 70%, 6 h, 12 pesos: 3.27/0.7 = 4.67142857 kW; 840.857143 kWh; 10090.2857
  const h = pumpBill({ Q: 60, H: 20, eff: 70, h: 6, c: 12 });
  near(h.P, 4.67142857, 'P', 1e-05); near(h.cost, 10090.2857, 'cost', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(20, 120), H: u(8, 40), eff: u(50, 85), h: u(2, 12), c: u(8, 15) }; let r; try { r = pumpBill(v); } catch { continue; }
    near((9.81 * v.Q * v.h * 30 * v.H * 100) / (v.eff * 3600) * v.c, r.cost, 'from the energy to lift the water');
  }
  for (const bad of [{ Q: 60, H: 20, eff: 170, h: 6, c: 12 }]) { let threw = false; try { pumpBill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
