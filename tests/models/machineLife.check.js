// Stage 3 checks for js/models/machineLife.js.
import { machineLife } from '../../js/models/machineLife.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 900, 120 and 40: x = 6.708; 6 years 150 + 120 + 100 = 370; 7 years 128.571 + 120 + 120 = 368.571
  const h = machineLife({ P: 900, a: 120, g: 40 });
  near(h.n, 7, 'n', 1e-05); near(h.C, 368.57142857142856, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(300, 4000), a: u(50, 400), g: u(15, 150) }; let r; try { r = machineLife(v); } catch { continue; }
    let best = Infinity; for (let n = 1, s = v.P; n < 60; n++) { s += v.a + (n - 1) * v.g; best = Math.min(best, s / n); } near(r.C, best, 'least mean cost');
  }
  for (const bad of [{ P: 900, a: 120, g: 0 }]) { let threw = false; try { machineLife(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
