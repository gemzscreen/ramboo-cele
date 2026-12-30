// Stage 3 checks for js/models/sharedSoil.js.
import { sharedSoil } from '../../js/models/sharedSoil.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 5 m, 800 kN, 2 and 6 m: 3; 800/16 = 50; 1600/64 = 25
  const h = sharedSoil({ B: 2, c: 5, P: 800, z: 2, w: 6 });
  near(h.o, 3, 'o', 1e-05); near(h.a, 50, 'a', 1e-05); near(h.b, 25, 'b', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1, 2), c: u(3, 5), P: u(200, 2000), z: u(0.2, 0.9), w: u(4.5, 9) }; let r; try { r = sharedSoil(v); } catch { continue; }
    near(v.c / 2 - (v.B + r.o) / 2 + 1, 1, 'edges meet midway'); near(r.a * (v.B + v.z) ** 2, v.P, 'load kept');
  }
  for (const bad of [{ B: 2, c: 5, P: 800, z: 4, w: 6 }]) { let threw = false; try { sharedSoil(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
