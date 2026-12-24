// Stage 3 checks for js/models/sagPond.js.
import { sagPond } from '../../js/models/sagPond.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 x 5 m, 98.6960 mm (10 pi^2): 2 m3, 19.62 kN
  const h = sagPond({ a: 10, b: 5, d: 98.69604401089358 });
  near(h.V, 2, 'V', 1e-05); near(h.W, 19.62, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(4, 20), b: u(4, 15), d: u(20, 200) }; let r; try { r = sagPond(v); } catch { continue; }
    let s = 0; const n = 100; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += Math.sin((Math.PI * (i + 0.5)) / n) * Math.sin((Math.PI * (j + 0.5)) / n); near((s * v.a * v.b * v.d) / (1000 * n * n), r.V, 'small squares', 1e-3);
  }
  for (const bad of [{ a: 10, b: 0, d: 100 }]) { let threw = false; try { sagPond(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
