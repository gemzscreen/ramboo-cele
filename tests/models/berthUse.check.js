// Stage 3 checks for js/models/berthUse.js.
import { berthUse } from '../../js/models/berthUse.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 ships, 6000 t, 2 cranes of 100 t/h, 5 h, 2 berths, 8000 h: 35 h; 14 000/16 000 = 87.5%
  const h = berthUse({ N: 400, c: 6000, g: 2, r: 100, a: 5, b: 2, o: 8000 });
  near(h.s, 35, 's', 1e-05); near(h.u, 87.5, 'u', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(100, 400), c: u(2000, 9000), g: 2, r: u(80, 200), a: u(2, 8), b: 3, o: u(6000, 8700) }; let r; try { r = berthUse(v); } catch { continue; }
    near((r.u / 100) * v.b * v.o, v.N * r.s, 'hours taken');
  }
  for (const bad of [{ N: 400, c: 6000, g: 0, r: 100, a: 5, b: 2, o: 8000 }]) { let threw = false; try { berthUse(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
