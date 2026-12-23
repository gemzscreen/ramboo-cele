// Stage 3 checks for js/models/sandForSubgrade.js.
import { sandForSubgrade } from '../../js/models/sandForSubgrade.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80 and 5 percent, LL 50, PI 25: 45(0.25) + 0.01(65)(15) = 21; x = 45/75 = 60; 70 percent sand: 27.5; 0.01(12.5)(4) = 0.5
  const h = sandForSubgrade({ F1: 80, F2: 5, LL: 50, PI: 25, s: 70, Pm: 14 });
  near(h.GI, 21, 'GI', 1e-05); near(h.x, 60, 'x', 1e-05); near(h.F3, 27.5, 'F3', 1e-05); near(h.GIm, 0.5, 'GIm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { F1: u(50, 95), F2: u(1, 12), LL: u(40, 60), PI: u(15, 30), s: u(50, 80), Pm: u(11, 18) }; let r; try { r = sandForSubgrade(v); } catch { continue; }
    near(sandForSubgrade({ ...v, s: r.x }).F3, 35, 'mixture at that share of sand'); near((v.F1 - r.F3) / (v.F1 - v.F2), v.s / 100, 'lever rule');
  }
  for (const bad of [{ F1: 30, F2: 5, LL: 50, PI: 25, s: 70, Pm: 14 }]) { let threw = false; try { sandForSubgrade(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
