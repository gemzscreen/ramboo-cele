// Stage 3 checks for js/models/twoToOneSpread.js.
import { twoToOneSpread } from '../../js/models/twoToOneSpread.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 x 3 m, 900 kN, 2.5 m, 25 kPa: 150; 900/(4.5(5.5)) = 36.3636364; (-5 + sqrt(1 + 144))/2 = 3.52079729
  const h = twoToOneSpread({ B: 2, L: 3, Q: 900, z: 2.5, p: 25 });
  near(h.q, 150, 'q', 1e-05); near(h.dq, 36.3636364, 'dq', 1e-05); near(h.zp, 3.52079729, 'zp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(1, 3), L: u(2, 5), Q: u(500, 3000), z: u(1, 6), p: u(5, 30) }; let r; try { r = twoToOneSpread(v); } catch { continue; }
    near(twoToOneSpread({ ...v, z: r.zp }).dq, v.p, 'stress at the depth found'); near(r.dq * (v.B + v.z) * (v.L + v.z), r.q * v.B * v.L, 'same load');
  }
  for (const bad of [{ B: 2, L: 3, Q: 900, z: 2.5, p: 200 }]) { let threw = false; try { twoToOneSpread(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
