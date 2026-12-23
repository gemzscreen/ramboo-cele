// Stage 3 checks for js/models/pointLoadStress.js.
import { pointLoadStress } from '../../js/models/pointLoadStress.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: Q = 1000, z = 3: 3000/(2π9) = 53.0516 kPa; r = 2: 1 + 4/9 = 1.44444, power 2.5 = 2.507594: 21.1564 kPa; p = 20: z = √23.8732 = 4.88602 m.
  const h = pointLoadStress({ Q: 1000, z: 3, r: 2, p: 20 });
  near(h.below, 53.0516, 'below', 1e-5); near(h.aside, 21.1564, 'aside', 1e-4); near(h.zp, 4.88602, 'zp', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(200, 3000), z: u(1, 8), r: u(0, 6), p: u(5, 60) }; const s = pointLoadStress(v);
    const R = Math.hypot(v.r, v.z); near(s.aside, (3 * v.Q * v.z ** 3) / (2 * Math.PI * R ** 5), 'aside');
    near(pointLoadStress({ ...v, z: s.zp }).below, v.p, 'depth for p');
  }
  // The stress over a wide level plane adds up to the load.
  let sum = 0; const dr = 0.01; for (let x = dr / 2; x < 300; x += dr) sum += pointLoadStress({ Q: 100, z: 1, r: x, p: 1 }).aside * 2 * Math.PI * x * dr;
  near(sum, 100, 'equilibrium', 1e-3);
  for (const bad of [{ Q: 0, z: 1, r: 1, p: 1 }, { Q: 10, z: 0, r: 1, p: 1 }, { Q: 10, z: 1, r: -1, p: 1 }]) { let threw = false; try { pointLoadStress(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
