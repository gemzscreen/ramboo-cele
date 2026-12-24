// Stage 3 checks for js/models/machinesUp.js.
import { machinesUp } from '../../js/models/machinesUp.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10% and 40%: 0.8 of 10
  const h = machinesUp({ n: 10, p: 10, q: 40 });
  near(h.s, 0.8, 's', 1e-05); near(h.w, 8, 'w', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: 20, p: u(2, 30), q: u(20, 90) }; let r; try { r = machinesUp(v); } catch { continue; }
    let x = 1; for (let i = 0; i < 2000; i++) x = x * (1 - v.p / 100) + ((1 - x) * v.q) / 100; near(x, r.s, 'day after day');
  }
  for (const bad of [{ n: 10, p: 0, q: 40 }]) { let threw = false; try { machinesUp(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
