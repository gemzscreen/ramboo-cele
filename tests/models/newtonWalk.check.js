// Stage 3 checks for js/models/newtonWalk.js.
import { newtonWalk } from '../../js/models/newtonWalk.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: x^3 - 2x - 5 from 2: f -1, slope 10, 2.1; f(2.1) 0.061, slope 11.23, 2.0945681; root 2.0945515
  const h = newtonWalk({ a: 2, b: 5, x0: 2 });
  near(h.x1, 2.1, 'x1', 1e-7); near(h.root, 2.0945515, 'root', 1e-7);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(-1, 5), b: u(-4, 8), x0: u(2.6, 4) }; let r; try { r = newtonWalk(v); } catch { continue; }
    near(r.root ** 3 - v.a * r.root - v.b + 1, 1, 'root', 1e-6); if (r.n !== null && Math.abs(r.xs[r.xs.length - 1] - r.root) > 1e-6) failures.push('did not reach the largest root from the right');
  }
  for (const bad of [{ a: NaN, b: 5, x0: 2 }]) { let threw = false; try { newtonWalk(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
