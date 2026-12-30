// Stage 3 checks for js/models/tankRods.js.
import { tankRods } from '../../js/models/tankRods.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 0.5 and 2.5 m, 2 m, 120 MPa: 88.29; upper 88.29(0.5)/2 = 22.0725; lower 66.2175; sqrt(264 870/376.991) = 26.5063
  const h = tankRods({ H: 3, l: 0.5, u: 2.5, s: 2, f: 120 });
  near(h.F, 88.29, 'F', 1e-05); near(h.A, 66.2175, 'A', 1e-05); near(h.d, 26.50640481617928, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(2, 6), l: u(0.2, 0.6), u: u(1.2, 1.9), s: u(0.5, 3), f: u(80, 160) }; let r; try { r = tankRods(v); } catch { continue; }
    near(r.A * v.l + r.B * v.u, (r.F * v.H) / 3, 'moments about the floor'); near((r.A * 4000) / (Math.PI * r.d ** 2), v.f, 'stress in the lower rod');
  }
  for (const bad of [{ H: 3, l: 1.2, u: 2.5, s: 2, f: 120 }]) { let threw = false; try { tankRods(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
