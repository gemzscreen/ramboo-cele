// Stage 3 checks for js/models/biaxialColumn.js.
import { biaxialColumn } from '../../js/models/biaxialColumn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 23.8(245) + 2075 = 7906; 500 - 126.4862 = 373.5138; 333.3333 - 250 + 126.4862 = 209.8195
  const h = biaxialColumn({ b: 500, S: 5000, f: 28, X: 4000, Y: 4000, U: 1950 });
  near(h.O, 7906, 'O', 1e-05); near(h.N, 2677.277, 'N', 1e-05); near(h.Z, 4766.0, 'Z', 0.0001);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { b: u(300, 700), S: u(2000, 9000), f: u(20, 40), X: u(800, 2500), Y: u(800, 2500), U: u(300, 900) }; let r; try { r = biaxialColumn(v); } catch { continue; }
    used++;
    near(1 / r.N + 1 / r.O, 1 / v.X + 1 / v.Y, 'reciprocals');
    near(biaxialColumn({ ...v, X: r.Z }).N, v.U / 0.65, 'back to the load');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ b: 400, S: 200000, f: 28, X: 3000, Y: 2500, U: 1000 }]) { let threw = false; try { biaxialColumn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
