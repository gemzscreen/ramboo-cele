// Stage 3 checks for js/models/dampedSway.js.
import { dampedSway } from '../../js/models/dampedSway.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: a 2, b 26: roots -1 ± 5i; 2 pi/5 = 1.25663706
  const h = dampedSway({ a: 2, b: 26 });
  near(h.wd, 5, 'wd', 1e-05); near(h.T, 1.25663706, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0.2, 4), b: u(10, 80) }; let r; try { r = dampedSway(v); } catch { continue; }
    const f = (t) => Math.exp((-v.a * t) / 2) * Math.sin(r.wd * t); const h = 1e-4; const t = 0.3; near((f(t + h) - 2 * f(t) + f(t - h)) / h ** 2 + (v.a * (f(t + h) - f(t - h))) / (2 * h) + v.b * f(t), 0, 'solves the equation', 1e-3);
  }
  for (const bad of [{ a: 20, b: 26 }]) { let threw = false; try { dampedSway(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
