// Stage 3 checks for js/models/plugWelds.js.
import { plugWelds } from '../../js/models/plugWelds.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 mm, 8 mm, 22 mm, 3: 0.2169(2262.74) = 490.789; 0.2169(380.133) = 82.4508; 738.141
  const h = plugWelds({ l: 200, z: 8, d: 22, k: 3 });
  near(h.F, 490.788674685959, 'F', 1e-05); near(h.G, 82.45078503419876, 'G', 1e-05); near(h.T, 738.1410297885552, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { l: u(100, 400), z: u(5, 12), d: u(16, 32), k: Math.round(u(1, 6)) }; let r; try { r = plugWelds(v); } catch { continue; }
    near(r.T, 0.2169 * (0.70710678 * v.z * 2 * v.l + v.k * Math.PI * (v.d / 2) ** 2), 'one stress on all throats');
  }
  for (const bad of [{ l: 200, z: 0, d: 22, k: 3 }]) { let threw = false; try { plugWelds(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
