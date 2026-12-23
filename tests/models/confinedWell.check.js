// Stage 3 checks for js/models/confinedWell.js.
import { confinedWell } from '../../js/models/confinedWell.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: Q = 20 (1728 m³/day), b = 15, r = 10 and 50, s = 3 and 1, rw = 0.2: K = 1728(1.6094379)/(2π × 15 × 2) = 14.754239; sw = 3 + 2(3.9120230/1.6094379) = 7.8613532; R = 50√5 = 111.80340.
  const h = confinedWell({ Q: 20, b: 15, r1: 10, r2: 50, s1: 3, s2: 1, rw: 0.2 });
  near(h.K, 14.754239, 'K'); near(h.sw, 7.8613532, 'sw'); near(h.R, 111.8034, 'R');
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(5, 40), b: u(8, 30), r1: u(8, 20), r2: u(30, 100), s1: u(2, 5), s2: u(0.3, 1.8), rw: u(0.1, 0.3) }; const r = confinedWell(v);
    // Darcy: the same flow crosses every cylinder. Integrate the gradient from well to well.
    const fall = (a, z) => { const n = 400; const q = (z / a) ** (1 / n); let s = 0; for (let k = 0; k < n; k++) { const x = a * q ** (k + 0.5); s += ((r.Qd / (2 * Math.PI * x * v.b * r.K)) * x * Math.log(q)); } return s; };
    near(fall(v.r1, v.r2), v.s1 - v.s2, 'between the wells', 1e-6); near(fall(v.rw, v.r1), r.sw - v.s1, 'to the pumped well', 1e-6); near(fall(v.r2, r.R), v.s2, 'to zero drawdown', 1e-6);
  }
  for (const bad of [{ Q: 20, b: 15, r1: 10, r2: 50, s1: 1, s2: 3, rw: 0.2 }]) { let threw = false; try { confinedWell(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
