// Stage 3 checks for js/models/punchingLoad.js.
import { punchingLoad } from '../../js/models/punchingLoad.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2.5 m, 400 and 450 mm, 28 MPa: 3400; 0.2475(5.291503)(1530) = 2003.76; 1 - 0.1156; 2265.68
  const h = punchingLoad({ B: 2.5, c: 400, d: 450, fc: 28 });
  near(h.bo, 3400, 'bo', 1e-05); near(h.Vc, 2003.7597554347676, 'Vc', 1e-05); near(h.P, 2265.67136525867, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1.6, 4), c: u(300, 600), d: u(250, 650), fc: u(21, 35) }; let r; try { r = punchingLoad(v); } catch { continue; }
    near(r.P - r.q * ((v.c + v.d) / 1000) ** 2, r.Vc, 'forces on the cone');
  }
  for (const bad of [{ B: 0.8, c: 400, d: 450, fc: 28 }]) { let threw = false; try { punchingLoad(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
