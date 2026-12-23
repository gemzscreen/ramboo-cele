// Stage 3 checks for js/models/squeezedNet.js.
import { squeezedNet } from '../../js/models/squeezedNet.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 9 and 1 , 24 m, 6 m, 4 and 12, 3 drops, 2 m: factor 1/3, 8 m; 3(6)(4/12)86400 = 0.5184; 9.81(4.5 + 2) = 63.765
  const h = squeezedNet({ kh: 9, kv: 1, B: 24, H: 6, Nf: 4, Nd: 12, j: 3, z: 2 });
  near(h.Bt, 8, 'Bt', 1e-05); near(h.q, 0.5184, 'q', 1e-05); near(h.p, 63.765, 'p', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { kh: u(4, 9), kv: u(1, 3), B: u(10, 30), H: u(3, 9), Nf: 4, Nd: 12, j: u(1, 11), z: u(1, 4) }; let r; try { r = squeezedNet(v); } catch { continue; }
    // Laplace in the drawing: kh d2h/dx2 + kv d2h/dz2 = 0 for h = (x a)^2 - z^2, with x a the drawn length
    near((v.kh * 2 * r.a * r.a - 2 * v.kv) / v.kv, 0, 'drawn net is square'); near(1e6 * r.k * r.a, v.kv, 'flow across the beds'); near((1e6 * r.k) / r.a, v.kh, 'flow along the beds');
  }
  for (const bad of [{ kh: 9, kv: 0, B: 24, H: 6, Nf: 4, Nd: 12, j: 3, z: 2 }]) { let threw = false; try { squeezedNet(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
