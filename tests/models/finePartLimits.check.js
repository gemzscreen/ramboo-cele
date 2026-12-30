// Stage 3 checks for js/models/finePartLimits.js.
import { finePartLimits } from '../../js/models/finePartLimits.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 24%, 25%, 48 and 20: 32%; 12/28 = 0.428571; 15%
  const h = finePartLimits({ w: 24, C: 25, LL: 48, PL: 20 });
  near(h.f, 32, 'f', 1e-05); near(h.LI, 0.42857142857142855, 'LI', 1e-05); near(h.w0, 15, 'w0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w: u(15, 40), C: u(5, 45), LL: u(40, 80), PL: u(15, 30) }; let r; try { r = finePartLimits(v); } catch { continue; }
    const dry = 100 - v.C; near((r.f * dry) / 100, v.w, 'all water is in the fine part'); near(finePartLimits({ ...v, w: r.w0 }).LI, 0, 'index at the plastic limit');
  }
  for (const bad of [{ w: 24, C: 25, LL: 20, PL: 48 }]) { let threw = false; try { finePartLimits(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
