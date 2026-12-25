// Stage 3 checks for js/models/twoStepTank.js.
import { twoStepTank } from '../../js/models/twoStepTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: -0.1; 0.8; -0.0894427; 0.8 - 0.2683282 + 0.1
  const h = twoStepTank({ k: 0.1, H: 1, D: 2 });
  near(h.h1, 0.8, 'h1', 1e-05); near(h.h2, 0.6316718427, 'h2', 1e-05); near(h.exact, 0.64, 'exact', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { k: u(0.02, 0.15), H: u(1, 6), D: u(0.5, 5) }; let r; try { r = twoStepTank(v); } catch { continue; }
    used++;
    near(r.h2, r.exact, 'close to the exact depth', 0.12);
    { const s = { ...v, D: v.D / 50 }; const q = twoStepTank(s); near(q.h2, q.exact, 'small steps', 1e-4); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ k: 1, H: 1, D: 5 }]) { let threw = false; try { twoStepTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
