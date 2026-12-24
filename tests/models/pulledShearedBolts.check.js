// Stage 3 checks for js/models/pulledShearedBolts.js.
import { pulledShearedBolts } from '../../js/models/pulledShearedBolts.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 500 kN at 45 deg, 6 of 22 mm: A 380.1327; V 353.5534; 155.0132; 806 - 2.222222(155.0132) = 461.5262; 0.75(461.5262)(2280.796) = 789.485 kN
  const h = pulledShearedBolts({ P: 500, q: 45, n: 6, D: 22 });
  near(h.fv, 155.01313983421247, 'fv', 1e-05); near(h.Fn, 461.52635592397235, 'Fn', 1e-05); near(h.R, 789.4856921142022, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(100, 900), q: u(15, 70), n: 4 + 2 * Math.floor(u(0, 4)), D: u(16, 28) }; let r; try { r = pulledShearedBolts(v); } catch { continue; }
    near(Math.hypot(r.V, r.T), v.P, 'parts of the force'); if (r.Fn < 620) near(r.Fn / 620 + r.fv / 279, 1.3, 'line of the code');
  }
  for (const bad of [{ P: 5000, q: 45, n: 6, D: 22 }]) { let threw = false; try { pulledShearedBolts(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
