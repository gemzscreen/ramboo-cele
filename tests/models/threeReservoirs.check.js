// Stage 3 checks for js/models/threeReservoirs.js.
import { threeReservoirs } from '../../js/models/threeReservoirs.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60, 50, 40 m; 1000 m of 300, 800 m of 200, 600 m of 200 mm, f 0.02: sqrt(0.0147045) = 121.2624; sqrt(0.00242050) = 49.1986; 72.0638; 96(0.00519319)/0.0309824 = 16.0914
  const h = threeReservoirs({ zA: 60, HJ: 50, zB: 40, L1: 1000, D1: 300, L2: 800, D2: 200, L3: 600, D3: 200, f: 0.02 });
  near(h.Q1, 121.2624, 'Q1', 1e-5); near(h.Q2, 49.1986, 'Q2', 1e-5); near(h.zC, 33.9086, 'zC', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { zA: u(55, 80), HJ: u(42, 54), zB: u(20, 40), L1: u(300, 1000), D1: u(250, 400), L2: u(600, 1500), D2: u(100, 240), L3: u(300, 1500), D3: u(200, 350), f: u(0.015, 0.03) }; let r; try { r = threeReservoirs(v); } catch { continue; }
    const head = (Q, L, D) => { const V = Q / 1000 / ((Math.PI * (D / 1000) ** 2) / 4); return (v.f * L * V * V) / ((D / 1000) * 19.62); }; near(head(r.Q1, v.L1, v.D1), v.zA - v.HJ, 'A to J'); near(head(r.Q2, v.L2, v.D2), v.HJ - v.zB, 'J to B'); near(head(r.Q3, v.L3, v.D3), v.HJ - r.zC, 'J to C');
  }
  for (const bad of [{ zA: 40, HJ: 50, zB: 40, L1: 1000, D1: 300, L2: 800, D2: 200, L3: 600, D3: 200, f: 0.02 }]) { let threw = false; try { threeReservoirs(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
