// Stage 3 checks for js/models/stoneVoids.js.
import { stoneVoids } from '../../js/models/stoneVoids.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 and 20 kg, 10 L, 2.5: 1500 kg/m3, 6 L of stone, 40%
  const h = stoneVoids({ m1: 5, m2: 20, V: 10, G: 2.5 });
  near(h.d, 1500, 'd', 1e-05); near(h.s, 6, 's', 1e-05); near(h.e, 40, 'e', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m1: u(2, 6), m2: u(18, 22), V: 10, G: u(2.5, 2.8) }; let r; try { r = stoneVoids(v); } catch { continue; }
    near(r.s + (r.e * v.V) / 100, v.V, 'stones and voids fill the measure'); near((1 - r.e / 100) * v.G * 1000, r.d, 'density');
  }
  for (const bad of [{ m1: 5, m2: 40, V: 10, G: 2.5 }]) { let threw = false; try { stoneVoids(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
