// Stage 3 checks for js/models/machineHour.js.
import { machineHour } from '../../js/models/machineHour.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4000 and 800, 5 years, 2000 h, 12%, 15 L of 60 pesos: 320 + 2720(120)/2000 + 900 = 1383.2
  const h = machineHour({ P: 4000, S: 800, n: 5, h: 2000, i: 12, q: 15, c: 60 });
  near(h.mean, 2720, 'mean', 1e-05); near(h.int, 163.2, 'int', 1e-05); near(h.C, 1383.2, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(2000, 8000), S: u(200, 1500), n: 3 + Math.floor(u(0, 6)), h: u(1000, 2500), i: u(6, 15), q: u(8, 30), c: u(50, 80) }; let r; try { r = machineHour(v); } catch { continue; }
    let s = 0; for (let k = 0; k < v.n; k++) s += v.P - k * r.dep; near(s / v.n, r.mean, 'mean of the book values'); near((r.C - r.fuel) * v.h, 1000 * r.dep + 10 * v.i * r.mean, 'cost of a year');
  }
  for (const bad of [{ P: 800, S: 4000, n: 5, h: 2000, i: 12, q: 15, c: 60 }]) { let threw = false; try { machineHour(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
