// Stage 3 checks for js/models/rodBay.js.
import { rodBay } from '../../js/models/rodBay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 and 40 kN, 4 and 3 m, 25 mm: 75; sqrt(424.413) = 20.6013; 40(125)(5)/(16 x 490.874) = 3.18309
  const h = rodBay({ V: 60, W: 40, L: 4, h: 3, d: 25 });
  near(h.T, 75, 'T', 1e-05); near(h.dm, 20.60129077457011, 'dm', 1e-05); near(h.s, 3.1830988618379066, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(20, 200), W: u(10, 120), L: u(3, 9), h: u(2.5, 6), d: u(16, 50) }; let r; try { r = rodBay(v); } catch { continue; }
    near((r.dm ** 2 * Math.PI * 225) / 4000, r.T, 'strength of the least rod'); const top = Math.hypot(1000 * v.L + r.s, 1000 * v.h); near(top - 1000 * r.l, r.e, 'stretch from the moved joint', 2e-2);
  }
  for (const bad of [{ V: 60, W: 40, L: 0, h: 3, d: 25 }]) { let threw = false; try { rodBay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
