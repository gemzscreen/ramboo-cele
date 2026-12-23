// Stage 3 checks for js/models/areaUnder.js.
import { areaUnder } from '../../js/models/areaUnder.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0 to pi, 2 strips: exact 4 pi + 4 + pi^2/8 = 17.800071; trapezoids (pi/2)[(4 + 4.785398)/2 + 6.392699] = 16.941671; Simpson (pi/6)[4 + 25.570796 + 4.785398] = 17.988861
  const h = areaUnder({ a: 0, b: Math.PI, n: 2 });
  near(h.exact, 17.800071, 'exact', 1e-6); near(h.trap, 16.941671, 'trap', 1e-6); near(h.simpson, 17.988861, 'simpson', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0, 4), b: u(5, 12), n: 2 * Math.round(u(1, 12)) }; let r; try { r = areaUnder(v); } catch { continue; }
    near((2 * r.mid + r.trap) / 3, areaUnder({ ...v, n: 2 * v.n }).simpson, 'midpoint and trapezoids make Simpson'); near(areaUnder({ ...v, n: 400 }).simpson, r.exact, 'fine strips', 1e-6);
  }
  for (const bad of [{ a: 0, b: 3, n: 3 }]) { let threw = false; try { areaUnder(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
