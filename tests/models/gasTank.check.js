// Stage 3 checks for js/models/gasTank.js.
import { gasTank } from '../../js/models/gasTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 700 kPa, 27 to 57, 100 outside: 800(330/300) = 880; 780
  const h = gasTank({ p: 700, T1: 27, T2: 57, a: 100 });
  near(h.p2, 780, 'p2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(200, 1500), T1: u(10, 30), T2: u(35, 80), a: 101.3 }; let r; try { r = gasTank(v); } catch { continue; }
    near(gasTank({ p: r.p2, T1: v.T2, T2: v.T1, a: v.a }).p2, v.p, 'and back');
  }
  for (const bad of [{ p: 700, T1: -300, T2: 57, a: 100 }]) { let threw = false; try { gasTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
