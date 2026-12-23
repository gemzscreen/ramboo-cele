// Stage 3 checks for js/models/townTank.js.
import { townTank } from '../../js/models/townTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 and 24 L/s, 14 h, pump 24 h, hour 7: 3888; 45; 756; 7(3.6)(-15) = -378 above -756 = 378
  const h = townTank({ Q1: 60, Q2: 24, t: 14, tp: 24, h: 7 });
  near(h.total, 3888, 'total', 1e-05); near(h.Qp, 45, 'Qp', 1e-05); near(h.S, 756, 'S', 1e-05); near(h.now, 378, 'now', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q1: u(40, 120), Q2: u(5, 60), t: u(10, 18), tp: u(6, 24), h: u(0, 24) }; let r; try { r = townTank(v); } catch { continue; }
    let x = 0; let lo = 0; let hi = 0; let now = 0; const N = 4800; for (let j = 0; j < N; j++) { const q = ((j + 0.5) * 24) / N; if (q <= v.h) now = x; x += (3.6 * 24 * ((q < v.tp ? r.Qp : 0) - (q < v.t ? v.Q1 : v.Q2))) / N; lo = Math.min(lo, x); hi = Math.max(hi, x); } if (Math.abs(hi - lo - r.S) > 0.004 * r.total || Math.abs(now - lo - r.now) > 0.004 * r.total) failures.push('step by step');
  }
  for (const bad of [{ Q1: 60, Q2: 24, t: 14, tp: 0, h: 7 }]) { let threw = false; try { townTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
