// Stage 3 checks for js/models/parametricSlope.js.
import { parametricSlope } from '../../js/models/parametricSlope.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: a 1, b 1, c 3, t 2: 9/4 = 2.25; 1.5 + 3/8 = 1.875; 1.875/4 = 0.46875
  const h = parametricSlope({ a: 1, b: 1, c: 3, T: 2 });
  near(h.p, 2.25, 'p', 1e-05); near(h.q, 0.46875, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0.5, 4), b: u(0.5, 4), c: u(1, 12), T: u(0.5, 3) }; let r; try { r = parametricSlope(v); } catch { continue; }
    const X = (t) => v.a * t * t; const Y = (t) => v.b * t ** 3 - v.c * t; const S = (t) => (Y(t + 1e-5) - Y(t - 1e-5)) / (X(t + 1e-5) - X(t - 1e-5)); near(S(v.T), r.p, 'slope', 1e-5); near((S(v.T + 1e-2) - S(v.T - 1e-2)) / (X(v.T + 1e-2) - X(v.T - 1e-2)), r.q, 'second derivative', 5e-3);
  }
  for (const bad of [{ a: 0, b: 1, c: 3, T: 2 }]) { let threw = false; try { parametricSlope(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
