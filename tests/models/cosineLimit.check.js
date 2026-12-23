// Stage 3 checks for js/models/cosineLimit.js.
import { cosineLimit } from '../../js/models/cosineLimit.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: a 6, b 5: 36/10 = 3.6
  const h = cosineLimit({ a: 6, b: 5 });
  near(h.L, 3.6, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 9), b: u(1, 9) }; let r; try { r = cosineLimit(v); } catch { continue; }
    const x = 1e-3; near((2 * Math.sin((v.a * x) / 2) ** 2) / (v.b * x * x), r.L, 'value close to zero', 1e-4);
  }
  for (const bad of [{ a: 6, b: 0 }]) { let threw = false; try { cosineLimit(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
