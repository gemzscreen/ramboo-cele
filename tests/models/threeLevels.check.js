// Stage 3 checks for js/models/threeLevels.js.
import { threeLevels } from '../../js/models/threeLevels.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60, 30, 30 m, all 200 mm: one pipe feeds two like it, so h1 = 4 h2 and h1 + h2 = 30: HJ = 36; Q = 1000 sqrt(24 pi^2 (9.81)(0.00032)/160) = 68.1717
  const h = threeLevels({ zA: 60, zB: 30, zC: 30, DA: 200, DB: 200, DC: 200 });
  near(h.HJ, 36, 'HJ', 1e-5); near(h.QA, 68.1717, 'QA', 1e-5); near(h.QB, -34.08585, 'QB', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { zA: u(30, 60), zB: u(10, 60), zC: u(5, 50), DA: u(150, 400), DB: u(150, 400), DC: u(150, 400) }; let r; try { r = threeLevels(v); } catch { continue; }
    near(r.QA + r.QB + r.QC + 1000, 1000, 'what comes in goes out', 1e-6); const loss = (Q, D) => { const V = Q / 1000 / ((Math.PI * (D / 1000) ** 2) / 4); return (0.02 * 1000 * V * Math.abs(V)) / ((D / 1000) * 19.62); }; near(100 + loss(r.QA, v.DA), 100 + v.zA - r.HJ, 'A', 1e-6); near(100 + loss(r.QC, v.DC), 100 + v.zC - r.HJ, 'C', 1e-6);
  }
  for (const bad of [{ zA: 60, zB: 30, zC: 30, DA: 0, DB: 200, DC: 200 }]) { let threw = false; try { threeLevels(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
