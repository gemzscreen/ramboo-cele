// Stage 3 checks for js/models/slabStiffness.js.
import { slabStiffness } from '../../js/models/slabStiffness.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 mm, 29.325 GPa: D = 29 325(8 x 10^6)/11.73 = 2 x 10^10; 32 MPa/m: (6.25 x 10^11)^(1/4) = 889.1397
  const h = slabStiffness({ h: 200, E: 29.325, k: 32 });
  near(h.D, 20000000000.0, 'D', 1e-05); near(h.l, 889.1397050194614, 'l', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(150, 350), E: u(22, 35), k: u(20, 120) }; let r; try { r = slabStiffness(v); } catch { continue; }
    near(slabStiffness({ ...v, k: 16 * v.k }).l, r.l / 2, 'ground 16 times as stiff'); near((v.k / 1000) * r.l ** 4, r.D, 'definition');
  }
  for (const bad of [{ h: 0, E: 29, k: 32 }]) { let threw = false; try { slabStiffness(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
