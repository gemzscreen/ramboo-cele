// Stage 3 checks for js/models/fixedFrame.js.
import { fixedFrame } from '../../js/models/fixedFrame.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 24 kN/m, 8 and 4 m, n = 2: F = 128; kc = 1, kb = 0.5; M = 85.3333, B = 42.6667, P = 106.6667
  const h = fixedFrame({ w: 24, L: 8, h: 4, n: 2 });
  near(h.M, 85.33333333333333, 'M', 1e-05); near(h.B, 42.666666666666664, 'B', 1e-05); near(h.P, 106.66666666666667, 'P', 1e-05); near(h.H, 32, 'H', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(5, 60), L: u(4, 14), h: u(3, 7), n: u(0.5, 4) }; let r; try { r = fixedFrame(v); } catch { continue; }
    const EI = 1000; const qc = (r.M * v.h) / (4 * EI); const qb = (v.w * v.L ** 3) / (24 * EI * v.n) - (r.M * v.L) / (2 * EI * v.n); near(qc, qb, 'slopes agree at the knee'); near(r.H * v.h, r.M + r.B, 'column in balance');
  }
  for (const bad of [{ w: 24, L: 0, h: 4, n: 2 }]) { let threw = false; try { fixedFrame(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
