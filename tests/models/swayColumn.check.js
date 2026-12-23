// Stage 3 checks for js/models/swayColumn.js.
import { swayColumn } from '../../js/models/swayColumn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 9000 kN, 12 mm, 225 kN, 4 m: 108000/900000 = 0.12; 1/0.88 = 1.13636; 60 + 125 = 185 with Ms 110
  const h = swayColumn({ P: 9000, d: 12, V: 225, l: 4, Mns: 60, Ms: 110 });
  near(h.Q, 0.12, 'Q', 1e-05); near(h.ds, 1.1363636363636365, 'ds', 1e-05); near(h.M, 185, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(4000, 14000), d: u(5, 20), V: u(200, 700), l: u(3, 5), Mns: u(20, 90), Ms: u(40, 160) }; let r; try { r = swayColumn(v); } catch { continue; }
    // P-delta added step by step gives the same factor
    let x = v.d; for (let k = 0; k < 4000; k++) x = v.d * (1 + (v.P * x) / (v.V * v.l * 1000)); near(x / v.d, r.ds, 'steps of P-delta', 1e-4);
  }
  for (const bad of [{ P: 9000, d: 120, V: 225, l: 4, Mns: 60, Ms: 110 }]) { let threw = false; try { swayColumn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
