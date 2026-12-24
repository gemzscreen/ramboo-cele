// Stage 3 checks for js/models/pairedTest.js.
import { pairedTest } from '../../js/models/pairedTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.2, 2, 16: 0.5; 2.4
  const h = pairedTest({ d: 1.2, s: 2, n: 16 });
  near(h.se, 0.5, 'se', 1e-05); near(h.t, 2.4, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(0.3, 3), s: u(0.5, 4), n: 5 + Math.floor(u(0, 20)) }; let r; try { r = pairedTest(v); } catch { continue; }
    near(pairedTest({ ...v, n: 4 * v.n }).t, 2 * r.t, 'four times the pairs');
  }
  for (const bad of [{ d: 1.2, s: 0, n: 16 }]) { let threw = false; try { pairedTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
