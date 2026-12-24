// Stage 3 checks for js/models/errorSum.js.
import { errorSum } from '../../js/models/errorSum.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.5, 3 and 2: 2 + 3 + 6 = 11; sqrt(4 + 9 + 36) = 7
  const h = errorSum({ eL: 0.5, eb: 3, eh: 2 });
  near(h.e, 11, 'e', 1e-05); near(h.rs, 7, 'rs', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { eL: u(0.1, 1), eb: u(0.5, 3), eh: u(0.5, 3) }; let r; try { r = errorSum(v); } catch { continue; }
    const s = 1e-5; const f = (L, b, h) => L ** 4 / (b * h ** 3); near((f(1 + (s * v.eL) / 100, 1 - (s * v.eb) / 100, 1 - (s * v.eh) / 100) - 1) / s * 100, r.e, 'tiny steps', 1e-4);
  }
  for (const bad of [{ eL: 0.5, eb: 0, eh: 2 }]) { let threw = false; try { errorSum(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
