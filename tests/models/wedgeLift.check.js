// Stage 3 checks for js/models/wedgeLift.js.
import { wedgeLift } from '../../js/models/wedgeLift.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 kN, 8 degrees, 0.3: 10(tan 24.699244 + 0.3), 100 tan 8/0.75993, 10(tan 8.699244 + 0.3)
  const h = wedgeLift({ W: 10, a: 8, u: 0.3 });
  near(h.P, 7.599326294, 'P', 1e-6); near(h.eff, 18.49385449, 'eff', 1e-6); near(h.Q, 4.530080035, 'Q', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(5, 60), a: u(4, 12), u: u(0.15, 0.45) }; let r; try { r = wedgeLift(v); } catch { continue; }
    const t = (v.a * Math.PI) / 180; const solve = (k) => { const N = v.W / (Math.cos(t) - k * v.u * Math.sin(t)); return N * (Math.sin(t) + k * v.u * Math.cos(t)) + k * v.u * v.W; }; near(solve(1), r.P, 'forces, driving'); near(-solve(-1), r.Q, 'forces, pulling');
  }
  for (const bad of [{ W: 10, a: 35, u: 0.3 }]) { let threw = false; try { wedgeLift(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
