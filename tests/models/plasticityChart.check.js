// Stage 3 checks for js/models/plasticityChart.js.
import { plasticityChart } from '../../js/models/plasticityChart.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: LL 60, PL 20: PI = 40; A-line 29.2; 10.8 above; w = 36: 16/40 = 0.4; clay 50: 0.8
  const h = plasticityChart({ w: 36, LL: 60, PL: 20, c: 50 });
  near(h.up, 10.8, 'up', 1e-05); near(h.LI, 0.4, 'LI', 1e-05); near(h.A, 0.8, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(20, 60), LL: u(45, 90), PL: u(18, 35), c: u(20, 60) }; let r; try { r = plasticityChart(v); } catch { continue; }
    near(v.PL + r.LI * r.PI, v.w, 'back to the water content');
  }
  for (const bad of [{ w: 36, LL: 20, PL: 20, c: 50 }]) { let threw = false; try { plasticityChart(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
