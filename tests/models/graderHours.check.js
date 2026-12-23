// Stage 3 checks for js/models/graderHours.js.
import { graderHours } from '../../js/models/graderHours.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 km, 2 at 4, 3 at 6, 75 percent: 6; 8
  const h = graderHours({ L: 6, n1: 2, s1: 4, n2: 3, s2: 6, f: 75 });
  near(h.net, 6, 'net', 1e-05); near(h.T, 8, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(1, 15), n1: 2, s1: u(3, 5), n2: 3, s2: u(5, 9), f: u(65, 90) }; let r; try { r = graderHours(v); } catch { continue; }
    const mean = ((v.n1 + v.n2) * v.L) / r.net; near((v.n1 + v.n2) / mean, v.n1 / v.s1 + v.n2 / v.s2, 'mean speed');
  }
  for (const bad of [{ L: 6, n1: 2, s1: 0, n2: 3, s2: 6, f: 75 }]) { let threw = false; try { graderHours(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
