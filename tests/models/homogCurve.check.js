// Stage 3 checks for js/models/homogCurve.js.
import { homogCurve } from '../../js/models/homogCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: ln x = 1: u = root of 6; y = 2.7182818(2.4494897)
  const h = homogCurve({ a: 1, b: 2, x: 2.718281828459045 });
  near(h.u, 2.449489742783178, 'u', 1e-05); near(h.y, 6.6584035, 'y', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0.5, 10), b: u(0.5, 6), x: u(1.1, 5) }; let r; try { r = homogCurve(v); } catch { continue; }
    used++;
    { const h = 1e-4; const f = (x) => homogCurve({ ...v, x }).y; near((f(v.x + h) - f(v.x - h)) / (2 * h), r.y / v.x + (v.a * v.x) / r.y, 'the equation', 1e-5); }
    near(homogCurve({ ...v, x: 1 }).y, v.b, 'start');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ a: 1, b: 2, x: 0.5 }]) { let threw = false; try { homogCurve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
