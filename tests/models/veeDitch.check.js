// Stage 3 checks for js/models/veeDitch.js.
import { veeDitch } from '../../js/models/veeDitch.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 m3/s, 2, 1%, 0.02: k = 0.447214; (0.2/(2 x 0.584804))^0.375 = 0.515735; (2/39.24)^0.2 = 0.551383
  const h = veeDitch({ Q: 1, z: 2, S: 1, n: 0.02 });
  near(h.y, 0.5156692688606229, 'y', 1e-05); near(h.c, 0.5513916681690885, 'c', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(0.1, 4), z: u(1, 5), S: u(0.2, 5), n: u(0.012, 0.035) }; let r; try { r = veeDitch(v); } catch { continue; }
    const A = v.z * r.y ** 2; const R = A / (2 * r.y * Math.sqrt(1 + v.z ** 2)); near((A * R ** (2 / 3) * Math.sqrt(v.S / 100)) / v.n, v.Q, 'Manning'); const Ac = v.z * r.c ** 2; near((v.Q ** 2 * 2 * v.z * r.c) / (9.81 * Ac ** 3), 1, 'critical flow'); near(veeDitch({ ...v, S: r.Sc }).y, r.c, 'at the critical slope');
  }
  for (const bad of [{ Q: 1, z: 0, S: 1, n: 0.02 }]) { let threw = false; try { veeDitch(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
