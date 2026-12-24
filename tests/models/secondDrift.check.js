// Stage 3 checks for js/models/secondDrift.js.
import { secondDrift } from '../../js/models/secondDrift.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 000 and 1000 kN, 4 m, 10 mm: 0.025; R = 5: 35 mm; 1 s: 80 mm, 80/3.5 mm: 43.75
  const h = secondDrift({ P: 10000, V: 1000, h: 4, ds: 10, R: 5, T: 1 });
  near(h.th, 0.025, 'th', 1e-05); near(h.dm, 35, 'dm', 1e-05); near(h.k, 43.75, 'k', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(2000, 20000), V: u(300, 2500), h: u(2.8, 5), ds: u(4, 20), R: u(3, 8.5), T: u(0.3, 1.5) }; let r; try { r = secondDrift(v); } catch { continue; }
    near((0.7 * v.R * v.V) / r.k, (v.T < 0.7 ? 25 : 20) * v.h, 'drift at the limit'); near(r.dm / r.lim, r.k / r.k0, 'proportion');
  }
  for (const bad of [{ P: 10000, V: 0, h: 4, ds: 10, R: 5, T: 1 }]) { let threw = false; try { secondDrift(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
