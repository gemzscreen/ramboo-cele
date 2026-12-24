// Stage 3 checks for js/models/secondBasin.js.
import { secondBasin } from '../../js/models/secondBasin.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m3, 50 m3/h, 200 kg, 4 h: x = 2: 400 e^-2 = 54.13411
  const h = secondBasin({ V: 100, Q: 50, M: 200, t: 4 });
  near(h.m2, 54.13411329464508, 'm2', 1e-05); near(h.m1, 27.06705664732254, 'm1', 1e-05); near(h.tm, 2, 'tm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(50, 400), Q: u(10, 80), M: u(50, 400), t: u(0.5, 10) }; let r; try { r = secondBasin(v); } catch { continue; }
    let a = v.M; let b = 0; const n = 4000; const h = (v.t * v.Q) / v.V / n; for (let i = 0; i < n; i++) { const a2 = a - (a * h) / 2; const b2 = b + ((a - b) * h) / 2; a -= a2 * h; b += (a2 - b2) * h; } near(b, r.m2, 'step by step', 1e-3);
  }
  for (const bad of [{ V: 0, Q: 50, M: 200, t: 4 }]) { let threw = false; try { secondBasin(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
