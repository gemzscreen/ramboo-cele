// Stage 3 checks for js/models/influenceChart.js.
import { influenceChart } from '../../js/models/influenceChart.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 mm for 8 m, 0.005, 12 m, 46 and 18 fields, 120 and 150 kPa: 60 mm; 27.6; 13.5; 41.1
  const h = influenceChart({ AB: 40, z: 8, I: 0.005, B: 12, n1: 46, n2: 18, q1: 120, q2: 150 });
  near(h.l, 60, 'l', 1e-05); near(h.s1, 27.6, 's1', 1e-05); near(h.s, 41.1, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { AB: u(20, 60), z: u(3, 15), I: 0.005, B: u(5, 25), n1: u(20, 100), n2: u(5, 50), q1: u(50, 250), q2: u(50, 250) }; let r; try { r = influenceChart(v); } catch { continue; }
    near((r.l * r.sc) / 1000, v.B, 'back to metres');
  }
  for (const bad of [{ AB: 0, z: 8, I: 0.005, B: 12, n1: 46, n2: 18, q1: 120, q2: 150 }]) { let threw = false; try { influenceChart(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
