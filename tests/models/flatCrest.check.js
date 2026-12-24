// Stage 3 checks for js/models/flatCrest.js.
import { flatCrest } from '../../js/models/flatCrest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: up 3%, down 2%, 200 m, 0.5%: K = 40; 100 to 140 m, 40 m
  const h = flatCrest({ g1: 3, g2: 2, s: 0.5, L: 200 });
  near(h.K, 40, 'K', 1e-05); near(h.x1, 100, 'x1', 1e-05); near(h.x2, 140, 'x2', 1e-05); near(h.F, 40, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { g1: u(1, 6), g2: u(1, 6), s: u(0.2, 0.8), L: u(80, 500) }; let r; try { r = flatCrest(v); } catch { continue; }
    let n = 0; const m = 40000; for (let i = 0; i < m; i++) if (Math.abs(v.g1 - ((v.g1 + v.g2) * (i + 0.5)) / m) < v.s) n++; near((n * v.L) / m, r.F, 'counted along the curve', 2e-3);
  }
  for (const bad of [{ g1: 0.3, g2: 2, s: 0.5, L: 200 }]) { let threw = false; try { flatCrest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
