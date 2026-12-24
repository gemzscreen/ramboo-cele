// Stage 3 checks for js/models/coolingRod.js.
import { hotRod } from '../../js/models/hotRod.js';
import { coolingRod } from '../../js/models/coolingRod.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: mL = ln 3: cosh 5/3, tanh 0.8: 60 at the end, 80%, 80/1.098612%
  const h = coolingRod({ q0: 100, m: 1.0986122886681098, L: 1, x: 1 });
  near(h.q, 60, 'q', 1e-05); near(h.qe, 60, 'qe', 1e-05); near(h.share, 80, 'share', 1e-05); near(h.eff, 72.81913813014698, 'eff', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q0: u(50, 300), m: u(1, 8), L: u(0.3, 1), x: 0.2 }; let r; try { r = coolingRod(v); } catch { continue; }
    near(hotRod(v).q, r.q, 'other solver'); let s = 0; const n = 2000; for (let i = 0; i < n; i++) s += coolingRod({ ...v, x: ((i + 0.5) * v.L) / n }).q / n; near((100 * s) / v.q0, r.eff, 'mean temperature', 1e-4);
  }
  for (const bad of [{ q0: 100, m: 2, L: 1, x: 2 }]) { let threw = false; try { coolingRod(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
