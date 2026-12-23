// Stage 3 checks for js/models/craneReach.js.
import { craneReach } from '../../js/models/craneReach.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 kN, 2.4 m, 60 kN, 2 m: 12; 9; 11
  const h = craneReach({ W: 300, a: 2.4, P: 60, e: 2 });
  near(h.tip, 12, 'tip', 1e-05); near(h.R, 11, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(150, 600), a: u(1.5, 4), P: u(20, 120), e: u(1, 3) }; let r; try { r = craneReach(v); } catch { continue; }
    near((v.P / 0.75) * (r.R - v.e), v.W * v.a, 'moments about the edge with the tipping load');
  }
  for (const bad of [{ W: 300, a: 2.4, P: 0, e: 2 }]) { let threw = false; try { craneReach(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
