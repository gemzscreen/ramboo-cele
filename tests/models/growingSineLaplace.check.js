// Stage 3 checks for js/models/growingSineLaplace.js.
import { growingSineLaplace } from '../../js/models/growingSineLaplace.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 t sin t at s = 2: 2(5)(1)(2)/25 = 0.8
  const h = growingSineLaplace({ A: 5, b: 1, s: 2 });
  near(h.D, 5, 'D', 1e-05); near(h.F, 0.8, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(1, 20), b: u(1, 6), s: u(1, 6) }; let r; try { r = growingSineLaplace(v); } catch { continue; }
    const T = 45 / v.s; const n = 6000; const h = T / n; let sum = 0; for (let i = 0; i <= n; i++) { const t = i * h; sum += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * Math.exp(-v.s * t) * v.A * t * Math.sin(v.b * t); } near((sum * h) / 3, r.F, 'integral of the definition', 1e-5);
  }
  for (const bad of [{ A: 5, b: 1, s: 0 }]) { let threw = false; try { growingSineLaplace(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
