// Stage 3 checks for js/models/fillingTank.js.
import { fillingTank } from '../../js/models/fillingTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10(100/200)^2
  const h = fillingTank({ V: 100, S: 10, a: 12, b: 8, t: 25 });
  near(h.s, 2.5, 's', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { V: u(100, 1000), S: u(5, 50), a: u(16, 40), b: u(2, 15), t: u(5, 60) }; let r; try { r = fillingTank(v); } catch { continue; }
    used++;
    { let q = 0; const N = 400; for (let j = 0; j < N; j++) q += (v.b * v.t) / N / (v.V + ((v.a - v.b) * v.t * (j + 0.5)) / N); near(r.s, v.S * Math.exp(-q), 'sum of small time steps', 1e-4); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ V: 400, S: 20, a: 10, b: 10, t: 50 }]) { let threw = false; try { fillingTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
