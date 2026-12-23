// Stage 3 checks for js/models/abrasionLoss.js.
import { abrasionLoss } from '../../js/models/abrasionLoss.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5000, 4700, 3500: 30; 6; 0.2
  const h = abrasionLoss({ M: 5000, a: 4700, b: 3500 });
  near(h.loss, 30, 'loss', 1e-05); near(h.first, 6, 'first', 1e-05); near(h.ratio, 0.2, 'ratio', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(4900, 5100), a: u(4300, 4800), b: u(2500, 4200) }; let r; try { r = abrasionLoss(v); } catch { continue; }
    near(v.M * (1 - r.loss / 100), v.b, 'what stays');
  }
  for (const bad of [{ M: 5000, a: 4700, b: 4800 }]) { let threw = false; try { abrasionLoss(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
