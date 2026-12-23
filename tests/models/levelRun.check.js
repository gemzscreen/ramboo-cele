// Stage 3 checks for js/models/levelRun.js.
import { levelRun } from '../../js/models/levelRun.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 + 1.85 - 0.92 = 50.93; + 2.10 - 1.35 = 51.68.
  const h = levelRun({ BM: 50, b1: 1.85, f1: 0.92, b2: 2.1, f2: 1.35 }); near(h.TP, 50.93, 'TP'); near(h.E, 51.68, 'E');
  for (let i = 0; i < runs; i++) { const v = { BM: u(10, 99), b1: u(0.3, 3.8), f1: u(0.3, 3.8), b2: u(0.3, 3.8), f2: u(0.3, 3.8) }; const r = levelRun(v); near(r.E - v.BM, v.b1 + v.b2 - v.f1 - v.f2, 'backsights less foresights'); near(levelRun({ BM: r.E, b1: v.f2, f1: v.b2, b2: v.f1, f2: v.b1 }).E, v.BM, 'run back'); }
  for (const bad of [{ BM: 50, b1: 0, f1: 0.92, b2: 2.1, f2: 1.35 }]) { let threw = false; try { levelRun(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
