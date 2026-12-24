// Stage 3 checks for js/models/bestPipe.js.
import { bestPipe } from '../../js/models/bestPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: a = 5000, b = 0.064: (0.000064)^(1/6) = 0.2 m; 1000 + 200 = 1200
  const h = bestPipe({ a: 5000, b: 0.064 });
  near(h.D, 200, 'D', 1e-05); near(h.K, 1200, 'K', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(500, 5000), b: u(0.02, 2) }; let r; try { r = bestPipe(v); } catch { continue; }
    const f = (d) => v.a * d + v.b / d ** 5; const d = r.D / 1000; if (f(d) > f(1.02 * d) || f(d) > f(0.98 * d)) failures.push('not the least'); near(v.a * d, (5 * v.b) / d ** 5, 'five to one');
  }
  for (const bad of [{ a: 0, b: 0.064 }]) { let threw = false; try { bestPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
