// Stage 3 checks for js/models/waterTableWell.js.
import { waterTableWell } from '../../js/models/waterTableWell.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 25 L/s, 10 m, 3 m, 40 m, 1.2 m: 353.44 - 289 = 64.44, ln 4 = 1.38629436; K = 2160(1.38629436)/(64.44 pi) = 14.7912; hw^2 = 289 - 195.2175 = 93.7825, sw = 10.31585; R = 40 exp(1.001645) = 108.910
  const h = waterTableWell({ H: 20, Q: 25, r1: 10, s1: 3, r2: 40, s2: 1.2 });
  near(h.K, 14.7912, 'K', 1e-05); near(h.sw, 10.31585, 'sw', 1e-05); near(h.R, 108.91, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(12, 30), Q: u(8, 40), r1: u(5, 15), s1: u(1.5, 4), r2: u(30, 80), s2: u(0.4, 1.4) }; let r; try { r = waterTableWell(v); } catch { continue; }
    // Walk inward with Darcy's law, Q = 2 pi r h K dh/dr.
    let h = r.h2; const q = 86.4 * v.Q; const n = 4000; const step = Math.log(v.r2 / 0.15) / n; for (let i = 0; i < n; i++) { const mid = h - (step * q) / (4 * Math.PI * r.K * h); h -= (step * q) / (2 * Math.PI * r.K * mid); } near(h, r.hw, 'walk to the well', 2e-3);
  }
  for (const bad of [{ H: 10, Q: 25, r1: 10, s1: 5, r2: 11, s2: 0.5 }]) { let threw = false; try { waterTableWell(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
