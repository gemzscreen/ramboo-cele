// Stage 3 checks for js/models/cbFactor.js.
import { cbFactor } from '../../js/models/cbFactor.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 30 kN/m, 160 kN m, 180, 300: R = 140; S = 140^2/60 - 160 = 166.667; 60, 160, 140; 12.5(166.667)/(416.667 + 180 + 640 + 420) = 1.25755
  const h = cbFactor({ L: 8, w: 30, M: 160, Q: 180, P: 300 });
  near(h.S, 166.66666666666669, 'S', 1e-05); near(h.C, 1.2575452716297788, 'C', 1e-05); near(h.D, 226.35814889336018, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(5, 12), w: u(10, 50), M: u(20, 100), Q: u(100, 300), P: u(300, 500) }; let r; try { r = cbFactor(v); } catch { continue; }
    near(r.R * v.L - v.M - (v.w * v.L ** 2) / 2 + 1, 1, 'no moment at the right support', 1e-6); near((v.w * (v.L - r.x0) ** 2) / 2, r.S, 'sagging moment from the right');
  }
  for (const bad of [{ L: 8, w: 30, M: 1600, Q: 180, P: 300 }]) { let threw = false; try { cbFactor(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
