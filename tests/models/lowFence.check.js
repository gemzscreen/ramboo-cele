// Stage 3 checks for js/models/lowFence.js.
import { lowFence } from '../../js/models/lowFence.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 28 and 32: spread 4: 22 and 38
  const h = lowFence({ a: 28, b: 32 });
  near(h.lo, 22, 'lo', 1e-05); near(h.hi, 38, 'hi', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(24, 30), b: u(31, 36) }; let r; try { r = lowFence(v); } catch { continue; }
    near((r.lo + r.hi) / 2, (v.a + v.b) / 2, 'even on both sides'); near(r.hi - r.lo, 4 * r.d, 'four spreads');
  }
  for (const bad of [{ a: 32, b: 28 }]) { let threw = false; try { lowFence(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
