// Stage 3 checks for js/models/swellClay.js.
import { swellClay } from '../../js/models/swellClay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2.70, 24 and 30%: 0.648, 0.81; 0.162/1.648 = 9.830097%; 3.51(9.81)/1.81 = 19.02381
  const h = swellClay({ Gs: 2.7, w1: 24, w2: 30 });
  near(h.e1, 0.648, 'e1', 1e-05); near(h.dV, 9.830097087378642, 'dV', 1e-05); near(h.g2, 19.023812154696135, 'g2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Gs: u(2.6, 2.8), w1: u(12, 40), w2: u(41, 60) }; let r; try { r = swellClay(v); } catch { continue; }
    const m1 = r.g1 / (1 + v.w1 / 100); const m2 = r.g2 / (1 + v.w2 / 100); near(m1 / m2, 1 + r.dV / 100, 'same solids');
  }
  for (const bad of [{ Gs: 2.7, w1: 34, w2: 30 }]) { let threw = false; try { swellClay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
