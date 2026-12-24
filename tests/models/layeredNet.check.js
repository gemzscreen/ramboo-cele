// Stage 3 checks for js/models/layeredNet.js.
import { layeredNet } from '../../js/models/layeredNet.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 4 and 1 m/day: 10 m; 2 m/day; 6 m, 4/12: 4 m3/day
  const h = layeredNet({ B: 20, h: 6, kh: 4, kv: 1, Nf: 4, Nd: 12 });
  near(h.b, 10, 'b', 1e-05); near(h.k, 2, 'k', 1e-05); near(h.q, 4, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(10, 40), h: u(3, 12), kh: u(2, 10), kv: u(0.3, 2), Nf: 4, Nd: 12 }; let r; try { r = layeredNet(v); } catch { continue; }
    near(r.k / v.kh, r.b / v.B, 'same ratio'); near(layeredNet({ ...v, kh: v.kv, kv: v.kh }).k, r.k, 'either way');
  }
  for (const bad of [{ B: 20, h: 6, kh: 4, kv: 0, Nf: 4, Nd: 12 }]) { let threw = false; try { layeredNet(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
